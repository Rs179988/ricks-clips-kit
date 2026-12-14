#!/usr/bin/env python3
"""ENGINE tool: build & normalize the bundled sound-effect library (public/sfx/*.wav) at 48 kHz.
usage:
  python3 sfx_synth.py [out_dir=public/sfx] [--list]
  python3 sfx_synth.py --level <file1.mp3|wav> [...]

Every clip >= 0.42 s is normalized to -16.0 LUFS integrated (matching levelled voiceover, peak <= -1.5 dBFS).
Ultra-short transients (< 0.42 s, below ITU-R BS.1770 400 ms gating) are normalized to -1.5 dBFS peak with crisp punchy body."""
import os
import re
import subprocess
import sys
import tempfile
import wave
import numpy as np
from scipy import signal

SR = 48000
TARGET_LUFS = -16.0
TARGET_PEAK_DB = -1.5
TARGET_PEAK = 10 ** (TARGET_PEAK_DB / 20.0)  # ~0.8414
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=0.1, curve=4.0):
    e = np.ones(n)
    na = max(1, min(n, int(a * SR)))
    e[:na] = np.linspace(0, 1, na) ** 2
    nr = max(0, n - na)
    if nr > 0:
        x = np.linspace(0, 1, nr)
        e[na:] = np.exp(-curve * x) * (1 - x) ** 0.5
    return e


def edge(x, fi=0.002, fo=0.015):
    x = x.copy()
    a = min(len(x), max(1, int(fi * SR)))
    b = min(len(x), max(1, int(fo * SR)))
    x[:a] *= np.linspace(0, 1, a)
    x[-b:] *= np.linspace(1, 0, b) ** 2
    return x


def bp(x, lo, hi, order=2):
    hi = min(hi, SR / 2 - 200)
    lo = max(20, min(lo, hi - 20))
    return signal.sosfilt(signal.butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, min(f, SR / 2 - 200), 'lowpass', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, max(20, f), 'highpass', fs=SR, output='sos'), x)


def noise(d):
    return rng.standard_normal(int(SR * d))


def soft_limit(x, ceil=TARGET_PEAK, drive=1.0):
    """Smooth waveshaper + ceiling limiter so transient spikes never starve body loudness."""
    y = np.tanh(x * drive) / np.tanh(drive) if drive > 1.0 else x.copy()
    pk = np.abs(y).max()
    if pk > ceil:
        y *= ceil / pk
    return y


def sweep_filter(x, f0, f1, q=1.2, steps=64):
    n = len(x)
    out = np.zeros(n)
    blk = max(1, n // steps + 1)
    fs = np.geomspace(f0, f1, steps)
    for i, fc in enumerate(fs):
        a, b = i * blk, min(n, (i + 1) * blk + blk)
        if a >= n:
            break
        lo, hi = max(25, fc / (1 + 1 / q)), min(fc * (1 + 1 / q), SR / 2 - 200)
        y = bp(x[max(0, a - blk):b], lo, hi)[(a - max(0, a - blk)):]
        w = np.ones(len(y))
        k = min(blk, len(y))
        if b < n:
            w[-k:] = np.linspace(1, 0, k)
        if i > 0:
            w[:k] *= np.linspace(0, 1, k)
        out[a:a + len(y)] += y * w
    return out


def tone(f, d, partials=((1, 1),), decay=6.0, a=0.003):
    t = t_(d)
    x = sum(g * np.sin(2 * np.pi * f * m * t) * np.exp(-decay * m ** 0.5 * t) for m, g in partials)
    return x * np.minimum(1, t / a)


def bell(f, d=1.2, decay=4.0):
    P = ((1, 1.0), (2.0, 0.35), (2.76, 0.25), (4.07, 0.12), (5.4, 0.06))
    t = t_(d)
    x = sum(g * np.sin(2 * np.pi * f * m * t + m) * np.exp(-decay * m * t) for m, g in P)
    return x * np.minimum(1, t / 0.002)


def glide(f0, f1, d, shape=2.0):
    t = t_(d)
    u = (t / max(1e-6, d)) ** (1 / shape)
    f = f0 * (f1 / f0) ** u
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def pad(x, d):
    y = np.zeros(int(SR * d))
    y[:min(len(x), len(y))] = x[:len(y)]
    return y


def mix(*parts):
    n = max(int(off * SR) + len(p) for off, p in parts)
    y = np.zeros(n)
    for off, p in parts:
        o = int(off * SR)
        y[o:o + len(p)] += p
    return y


# ---------------- the bundled library (25 core + 8 punch/meme) ----------------
def whoosh(d=0.55, f0=300, f1=2400, peak=0.45):
    x = sweep_filter(noise(d), f0, f1, q=1.5)
    t = t_(d)
    e = np.where(t < peak * d, (t / (peak * d)) ** 2, np.exp(-5 * (t - peak * d) / d))
    return lp(x * e, 7000)


def S():
    s = {}
    s['whoosh'] = whoosh()
    s['whoosh_soft'] = whoosh(0.8, 200, 1400, 0.5)
    s['swish'] = whoosh(0.28, 900, 3500, 0.35)

    r = sweep_filter(noise(1.3), 250, 3200, 2.0) * np.linspace(0, 1, int(SR * 1.3)) ** 2.0
    s['riser'] = lp(r + 0.3 * glide(180, 560, 1.3, 1.0) * np.linspace(0, 1, int(SR * 1.3)) ** 1.8, 5500)

    p = glide(950, 240, 0.09, 0.55) * env(int(SR * 0.09), 0.002, 0.09, 2.2)
    s['pop'] = np.tanh(lp(pad(p, 0.14), 5500) * 1.6)
    s['pop_soft'] = np.tanh(lp(pad(glide(620, 210, 0.11, 0.6) * env(int(SR * 0.11), 0.003, 0.11, 2.2), 0.16), 3400) * 1.4)

    c = bp(noise(0.035), 1800, 5500) * env(int(SR * 0.035), 0.0005, 0.035, 6) + 0.45 * tone(2400, 0.035, decay=95)
    s['click'] = pad(c, 0.06)

    tk = bp(noise(0.055), 2400, 6500) * env(int(SR * 0.055), 0.0005, 0.055, 7) + 0.55 * tone(3200, 0.055, decay=110)
    s['tick'] = pad(tk, 0.09)

    s['ding'] = bell(1320, 1.3, 2.8)
    s['chime_up'] = mix((0, bell(880, 0.9, 3.6)), (0.11, bell(1320, 1.1, 3.2)))
    s['chime_down'] = mix((0, bell(990, 0.9, 3.6)), (0.13, bell(660, 1.1, 3.2)))

    th = glide(130, 42, 0.42, 0.5) * env(int(SR * 0.42), 0.002, 0.42, 4.2) + 0.35 * lp(noise(0.42), 550) * env(int(SR * 0.42), 0.001, 0.12, 9)
    s['thud'] = np.tanh(lp(th, 1400) * 1.5)

    im = glide(95, 36, 0.68, 0.55) * env(int(SR * 0.68), 0.002, 0.68, 3.6) + 0.55 * lp(noise(0.68), 1100) * env(int(SR * 0.68), 0.001, 0.25, 7.5)
    s['impact'] = np.tanh(lp(im, 2400) * 1.7)

    coin = lambda f: (bell(f, 0.48, 7.5) + 0.5 * pad(bell(f * 1.5, 0.38, 10), 0.48)) * 0.85
    s['coin'] = coin(2100)
    s['coins'] = mix((0, coin(2100)), (0.07, coin(2350) * 0.85), (0.15, coin(1950) * 0.75), (0.21, coin(2500) * 0.6))
    s['cash'] = mix(
        (0, bp(noise(0.09), 800, 3200) * env(int(SR * 0.09), 0.001, 0.09, 5.5) * 0.7),
        (0.06, bell(1760, 1.0, 4.0)),
        (0.08, bell(2217, 0.9, 4.5) * 0.75),
    )

    sh = bp(noise(0.12), 1200, 6500) * env(int(SR * 0.12), 0.0005, 0.12, 8)
    s['shutter'] = mix((0, sh), (0.07, sh * 0.65))

    pr = np.concatenate([bp(noise(0.06), 1500, 7500) * env(int(SR * 0.06), 0.003, 0.06, 3.5) * g for g in (0.7, 1.0, 0.55, 0.85)])
    s['paper'] = lp(pr, 7500)

    t = t_(0.55)
    f = 220 * (1 + 0.5 * np.exp(-5 * t) * np.sin(2 * np.pi * 14 * t)) * (1 + 0.6 * t)
    s['boing'] = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 0.55, 2.6)

    t = t_(0.48)
    bz = signal.sawtooth(2 * np.pi * 140 * t) + signal.sawtooth(2 * np.pi * 147 * t)
    s['buzz_wrong'] = lp(bz, 1100) * env(len(t), 0.008, 0.48, 1.5) * 0.7

    s['shop_bell'] = mix((0, bell(2637, 1.0, 4.2)), (0.12, bell(2637, 0.9, 4.6) * 0.65), (0.22, bell(2960, 0.8, 5.2) * 0.45))

    t = t_(0.52)
    hn = signal.sawtooth(2 * np.pi * 392 * t) + 0.85 * signal.sawtooth(2 * np.pi * 494 * t)
    s['car_horn'] = lp(hn, 2000) * np.minimum(1, t / 0.015) * np.minimum(1, (0.52 - t) / 0.05) * 0.65

    ty = mix(*[(0.075 * i + rng.uniform(0, 0.018), bp(noise(0.035), 1500, 5500) * env(int(SR * 0.035), 0.0005, 0.035, 7) * rng.uniform(0.65, 1.0)) for i in range(6)])
    s['type'] = pad(ty, 0.46)

    st = lp(noise(0.22), 850) * env(int(SR * 0.22), 0.001, 0.22, 10) + 0.7 * glide(170, 68, 0.22, 0.5) * env(int(SR * 0.22), 0.001, 0.22, 8)
    s['stamp'] = np.tanh(st * 1.5)
    s['slide'] = lp(bp(noise(0.35), 350, 2800) * np.sin(np.pi * t_(0.35) / 0.35) ** 1.3, 3400)

    # -------- NEW 8 MULTI-LAYERED FOLEY & MEME/REACTION PACK --------
    # 1. vine_boom: 808 sub drop + warm saturated punch + room boom (0.95 s)
    tv = t_(0.95)
    sub = glide(105, 34, 0.95, 0.42) * env(len(tv), 0.002, 0.95, 2.2)
    punch = glide(220, 62, 0.16, 0.5) * env(int(SR * 0.16), 0.001, 0.16, 5.5)
    snap = bp(noise(0.06), 700, 2800) * env(int(SR * 0.06), 0.0005, 0.06, 8)
    room = lp(noise(0.95), 420) * env(len(tv), 0.015, 0.95, 3.0)
    vb = mix((0, np.tanh(sub * 2.1)), (0, punch * 0.75), (0, snap * 0.45), (0.01, room * 0.45))
    s['vine_boom'] = lp(vb, 2800)

    # 2. record_scratch: turntable chirp reversal + vinyl needle grit (0.62 s)
    def scratch_seg(f0, f1, d):
        ts = t_(d)
        fr = np.interp(ts / d, [0, 0.5, 1.0], [f0, f1, f0 * 0.65])
        ph = 2 * np.pi * np.cumsum(fr) / SR
        w = (0.7 * signal.sawtooth(ph) + 0.3 * np.sin(2.1 * ph)) * env(len(ts), 0.004, d, 1.6)
        return bp(w, 260, 4800) + 0.18 * bp(noise(d), 2200, 8000) * env(len(ts), 0.002, d, 2.5)

    rs = mix(
        (0.0, scratch_seg(1250, 360, 0.16)),
        (0.14, scratch_seg(420, 1750, 0.15)),
        (0.28, scratch_seg(1600, 240, 0.30)),
    )
    s['record_scratch'] = np.tanh(rs * 1.4)

    # 3. stamp_slam: heavy desk/rubber thump + crisp ink pad slap + wood body decay (0.50 s)
    slam_thump = glide(190, 44, 0.45, 0.45) * env(int(SR * 0.45), 0.001, 0.45, 4.5)
    slam_slap = bp(noise(0.09), 900, 5200) * env(int(SR * 0.09), 0.0004, 0.09, 7.5)
    slam_wood = (tone(240, 0.42, ((1, 1.0), (1.72, 0.45), (2.6, 0.22)), decay=9.0))
    s['stamp_slam'] = pad(np.tanh(mix((0, slam_thump * 1.2), (0, slam_slap * 0.9), (0.005, slam_wood * 0.6)) * 1.6), 0.50)

    # 4. paper_snap: crisp taut paper flick + double flutter (< 0.3 s transient -> -1.5 dBFS peak)
    ps1 = bp(noise(0.05), 1600, 9500) * env(int(SR * 0.05), 0.0004, 0.05, 8.5)
    ps2 = bp(noise(0.09), 1200, 7500) * env(int(SR * 0.09), 0.001, 0.09, 6.0)
    s['paper_snap'] = pad(np.tanh(mix((0, ps1 * 1.3), (0.042, ps2 * 0.95), (0.095, ps1 * 0.5)) * 1.5), 0.24)

    # 5. weigh_beep: digital scale double piezo beep with harmonic body (0.52 s)
    def piezo(d):
        t_p = t_(d)
        sq = np.sin(2 * np.pi * 2120 * t_p) + 0.32 * np.sin(2 * np.pi * 4240 * t_p) + 0.14 * np.sin(2 * np.pi * 6360 * t_p)
        click_a = bp(noise(0.012), 2000, 6000) * env(int(SR * 0.012), 0.0003, 0.012, 12)
        return mix((0, sq * np.minimum(1, t_p / 0.004) * np.minimum(1, (d - t_p) / 0.012) * 0.7), (0, click_a * 0.35))

    s['weigh_beep'] = pad(mix((0, piezo(0.11)), (0.14, piezo(0.28))), 0.52)

    # 6. dramatic_hit: sub drop + metallic cinema slam + dark tail (1.05 s)
    dh_sub = glide(115, 38, 0.95, 0.48) * env(int(SR * 0.95), 0.002, 0.95, 2.6)
    dh_metal = bell(540, 1.0, 2.4) * 0.45 + bell(810, 1.0, 3.0) * 0.25
    dh_cymbal = hp(noise(1.05), 2200) * env(int(SR * 1.05), 0.003, 1.05, 3.2) * 0.42
    dh_punch = bp(noise(0.12), 350, 2400) * env(int(SR * 0.12), 0.0008, 0.12, 7.0)
    s['dramatic_hit'] = np.tanh(mix((0, dh_sub * 1.25), (0, dh_punch * 1.0), (0.004, dh_metal), (0.006, dh_cymbal)) * 1.45)

    # 7. cash_register: mechanical drawer clack + coin rattle + twin bright bells (0.85 s)
    cr_mech = mix(
        (0, bp(noise(0.055), 900, 4800) * env(int(SR * 0.055), 0.0005, 0.055, 7.5)),
        (0.04, bp(noise(0.065), 1400, 6200) * env(int(SR * 0.065), 0.001, 0.065, 6.5) * 0.8),
        (0.08, tone(420, 0.09, ((1, 1), (2.4, 0.5)), decay=18) * 0.5),
    )
    cr_bells = mix((0.11, bell(1865, 0.72, 4.0)), (0.14, bell(2489, 0.70, 4.2) * 0.85))
    s['cash_register'] = pad(np.tanh(mix((0, cr_mech), (0, cr_bells * 0.9)) * 1.35), 0.85)

    # 8. crowd_gasp: rising shocked choir/breath intake (0.75 s)
    dg = 0.75
    tg = t_(dg)
    eg = np.where(tg < 0.22, (tg / 0.22) ** 1.4, np.exp(-3.4 * (tg - 0.22) / (dg - 0.22)))
    n_g = noise(dg)
    breath = (bp(n_g, 420, 950) * 0.8 + bp(n_g, 1100, 2100) * 0.7 + bp(n_g, 2400, 4200) * 0.45) * eg
    choir = sum(glide(f0, f0 * 1.38, dg, 0.8) * g for f0, g in ((210, 0.4), (264, 0.35), (315, 0.3), (420, 0.22))) * eg
    s['crowd_gasp'] = np.tanh((breath * 0.9 + choir * 0.55) * 1.6)

    return s


def measure_ffmpeg(wav_path):
    res = subprocess.run(
        ['ffmpeg', '-nostats', '-i', wav_path, '-af', 'ebur128,volumedetect', '-f', 'null', '-'],
        capture_output=True, text=True, check=False,
    )
    txt = res.stderr or ''
    m_i = re.findall(r'I:\s*([-\d.]+)\s*LUFS', txt)
    m_pk = re.search(r'max_volume:\s*([-\d.]+)\s*dB', txt)
    i_lufs = float(m_i[-1]) if m_i else -70.0
    pk_db = float(m_pk.group(1)) if m_pk else -99.0
    return i_lufs, pk_db


def write_wav(path, x):
    y = (np.clip(x, -1.0, 1.0) * 32767.0).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(y.tobytes())


def read_audio(path):
    raw = subprocess.check_output(
        ['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    )
    return np.frombuffer(raw, '<i2').astype(float) / 32768.0


def level(x):
    """Normalize clip: -16.0 LUFS for >= 0.42 s (gated), or -1.5 dBFS peak for ultra-short transients."""
    x = edge(np.asarray(x, float))
    x -= x.mean()
    dur = len(x) / SR

    # Start by normalizing peak to -1.5 dBFS
    pk = np.abs(x).max()
    if pk > 0:
        x *= TARGET_PEAK / pk

    if dur < 0.42:
        # Short transients fall under BS.1770 400ms gating: add gentle transient punch and lock -1.5 dBFS peak
        x = soft_limit(x, ceil=TARGET_PEAK, drive=1.55)
        pk = np.abs(x).max()
        if pk > 0:
            x *= TARGET_PEAK / pk
        return x

    # Iterative ffmpeg ebur128 gain + smooth peak limiting so long/dynamic hits also hit -16 LUFS cleanly
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tf:
        tmp = tf.name
    try:
        cur = x.copy()
        for _ in range(5):
            write_wav(tmp, cur)
            i_lufs, _ = measure_ffmpeg(tmp)
            if i_lufs <= -65.0:
                # Below BS.1770 gating threshold -> fall back to -1.5 dBFS peak normalization
                pk = np.abs(cur).max()
                if pk > 0:
                    cur *= TARGET_PEAK / pk
                break
            diff = TARGET_LUFS - i_lufs
            if abs(diff) <= 0.35:
                break
            gain = 10 ** (diff / 20.0)
            cur = cur * gain
            if np.abs(cur).max() > TARGET_PEAK:
                # Transparent soft clip around -1.5 dBFS so integrated loudness can reach -16 LUFS
                cur = TARGET_PEAK * np.tanh(cur / TARGET_PEAK)
                # Keep exact ceiling <= -1.5 dBFS
                pk = np.abs(cur).max()
                if pk > TARGET_PEAK:
                    cur *= TARGET_PEAK / pk
        return cur
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--level' in a:
        for p in a[a.index('--level') + 1:]:
            out_wav = os.path.splitext(p)[0] + '.wav'
            write_wav(out_wav, level(read_audio(p)))
            i_lufs, pk_db = measure_ffmpeg(out_wav)
            print(f'levelled {out_wav}: I={i_lufs:.1f} LUFS, peak={pk_db:.1f} dBFS')
        sys.exit(0)
    out = next((x for x in a if not x.startswith('--')), 'public/sfx')
    os.makedirs(out, exist_ok=True)
    lib = S()
    for k, x in lib.items():
        p = os.path.join(out, k + '.wav')
        write_wav(p, level(x))
        if '--list' in a:
            i_lufs, pk_db = measure_ffmpeg(p)
            print(f'{k:16s} {len(x) / SR:5.2f}s  I={i_lufs:6.1f} LUFS  peak={pk_db:5.1f} dBFS')
    print(f'{len(lib)} sfx -> {out} @ {SR} Hz')
