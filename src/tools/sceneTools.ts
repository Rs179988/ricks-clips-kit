import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { DEFAULT_ROOM_BOUNDS, studioStore } from '../store/studioState.js';
import type { ActorNode, ProceduralPropNode, ShotNode } from '../types.js';

const Vec3Schema = z.tuple([z.number(), z.number(), z.number()]);

const RoomBoundsSchema = z.object({
  minX: z.number(),
  maxX: z.number(),
  minY: z.number(),
  maxY: z.number(),
  minZ: z.number(),
  maxZ: z.number(),
});

function jsonText(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerSceneTools(server: McpServer): void {
  server.tool(
    'studio_init_project',
    'Initialize a new AI Video Studio project (9:16 Shorts or 16:9 Long-Form) and reset the active timeline.',
    {
      projectId: z.string().min(1),
      title: z.string().min(1),
      aspect: z.enum(['9:16', '16:9']).default('9:16'),
      fps: z.number().int().min(24).max(60).default(30),
    },
    async ({ projectId, title, aspect, fps }) => {
      const p = studioStore.reset(projectId, title, aspect);
      p.fps = fps;
      studioStore.touch();
      return jsonText({ ok: true, project: p });
    },
  );

  server.tool(
    'studio_add_shot',
    'Create a new shot/scene block on the studio timeline with enclosed room bounds and act mood.',
    {
      id: z.string().min(1),
      label: z.string().min(1),
      startFrame: z.number().int().min(0),
      endFrame: z.number().int().min(1),
      locationSetId: z.string().min(1),
      mood: z.enum(['hook', 'struggle', 'climax']).default('struggle'),
      roomBounds: RoomBoundsSchema.optional(),
    },
    async ({ id, label, startFrame, endFrame, locationSetId, mood, roomBounds }) => {
      const project = studioStore.get();
      if (endFrame <= startFrame) {
        return jsonText({ ok: false, error: 'endFrame must be greater than startFrame' });
      }
      studioStore.pushSnapshot();
      const shot: ShotNode = {
        id,
        label,
        startFrame,
        endFrame,
        locationSetId,
        mood,
        roomBounds: roomBounds ?? { ...DEFAULT_ROOM_BOUNDS },
        cameraKeyframes: [],
        actors: [],
        props: [],
      };
      const idx = project.shots.findIndex((s) => s.id === id);
      if (idx >= 0) project.shots[idx] = shot;
      else project.shots.push(shot);
      project.shots.sort((a, b) => a.startFrame - b.startFrame);
      studioStore.touch();
      return jsonText({ ok: true, shot });
    },
  );

  server.tool(
    'studio_upsert_actor',
    'Add or update a procedural 3D DynamicActor node inside a shot (position, rotation, pose, emotion, wardrobe palette).',
    {
      shotId: z.string().min(1),
      actor: z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        position: Vec3Schema,
        rotationY: z.number().default(0),
        pose: z.string().default('idle'),
        emotion: z.string().default('happy'),
        palette: z.object({
          skin: z.string().default('#e5a97c'),
          shirt: z.string().default('#2563eb'),
          pants: z.string().default('#1e293b'),
          shoes: z.string().default('#0f172a'),
          hair: z.string().optional(),
          tie: z.string().optional(),
        }),
        headGear: z.string().optional(),
        glasses: z.string().optional(),
        mustache: z.boolean().optional(),
      }),
    },
    async ({ shotId, actor }) => {
      const shot = studioStore.get().shots.find((s) => s.id === shotId);
      if (!shot) return jsonText({ ok: false, error: `Shot not found: ${shotId}` });
      studioStore.pushSnapshot();
      const node: ActorNode = actor;
      const idx = shot.actors.findIndex((a) => a.id === node.id);
      if (idx >= 0) shot.actors[idx] = node;
      else shot.actors.push(node);
      studioStore.touch();
      return jsonText({ ok: true, shotId, actor: node });
    },
  );

  server.tool(
    'studio_add_procedural_prop',
    'Add a procedural 3D mesh/prop (box, cylinder, stamp_badge, legal_paper, cash_stack, custom_mesh) into a shot.',
    {
      shotId: z.string().min(1),
      prop: z.object({
        id: z.string().min(1),
        kind: z.enum(['box', 'cylinder', 'stamp_badge', 'legal_paper', 'cash_stack', 'custom_mesh']),
        position: Vec3Schema,
        rotation: Vec3Schema.optional(),
        scale: z.number().positive().optional(),
        color: z.string().optional(),
        label: z.string().optional(),
        params: z.record(z.union([z.string(), z.number(), z.boolean()])).optional(),
      }),
    },
    async ({ shotId, prop }) => {
      const shot = studioStore.get().shots.find((s) => s.id === shotId);
      if (!shot) return jsonText({ ok: false, error: `Shot not found: ${shotId}` });
      studioStore.pushSnapshot();
      const node: ProceduralPropNode = prop;
      const idx = shot.props.findIndex((p) => p.id === node.id);
      if (idx >= 0) shot.props[idx] = node;
      else shot.props.push(node);
      studioStore.touch();
      return jsonText({ ok: true, shotId, prop: node });
    },
  );

  server.tool(
    'studio_export_scene_tsx',
    'Generate a clean React Three Fiber / Three.js camera + actor + prop TSX snippet compatible with ricks-clips-kit v6.0.',
    {
      shotId: z.string().optional(),
    },
    async ({ shotId }) => {
      const project = studioStore.get();
      const shots = shotId ? project.shots.filter((s) => s.id === shotId) : project.shots;
      if (shots.length === 0) {
        return jsonText({ ok: false, error: 'No matching shots to export' });
      }
      const camLines: string[] = [];
      const shotBlocks: string[] = [];
      for (const s of shots) {
        for (const k of s.cameraKeyframes) {
          camLines.push(
            `  { frame: ${k.frame}, pos: [${k.pos.join(', ')}], lookAt: [${k.lookAt.join(', ')}], fov: ${k.fov}, pace: '${k.pace}'${k.cut ? ', cut: true' : ''}${k.roll ? `, roll: ${k.roll}` : ''} },`,
          );
        }
        const actorJsx = s.actors
          .map(
            (a) =>
              `      <DynamicActor position={[${a.position.join(', ')}]} rotationY={${a.rotationY}} pose="${a.pose}" emotion="${a.emotion}" frame={f} palette={${JSON.stringify(a.palette)}}${a.headGear ? ` headGear="${a.headGear}"` : ''}${a.glasses ? ` glasses="${a.glasses}"` : ''}${a.mustache ? ' mustache' : ''} />`,
          )
          .join('\n');
        const propJsx = s.props
          .map((p) => {
            if (p.kind === 'stamp_badge') {
              return `      <StampBadge3D position={[${p.position.join(', ')}]} line1=${JSON.stringify(p.label ?? 'STAMP')} scale={${p.scale ?? 0.8}} />`;
            }
            if (p.kind === 'box') {
              return `      <mesh position={[${p.position.join(', ')}]} castShadow receiveShadow><boxGeometry args={[${p.scale ?? 1}, ${p.scale ?? 1}, ${p.scale ?? 1}]} /><meshStandardMaterial color="${p.color ?? '#94a3b8'}" roughness={0.65} /></mesh>`;
            }
            return `      {/* Procedural ${p.kind}: ${p.id} at [${p.position.join(', ')}] */}`;
          })
          .join('\n');
        shotBlocks.push(
          `    {/* Shot: ${s.id} (${s.startFrame}-${s.endFrame}) | ${s.locationSetId} | camera=${s.cameraIntent ?? 'custom'} */}\n    {f >= ${s.startFrame} && f < ${s.endFrame} && (\n      <group>\n${actorJsx}\n${propJsx}\n      </group>\n    )}`,
        );
      }

      const tsx = `// Generated by ai-video-studio-mcp for project "${project.projectId}"
export const GENERATED_CAMERA_KEYFRAMES = [
${camLines.join('\n')}
];

export const GENERATED_SHOT_GROUPS = (f: number) => (
  <group>
${shotBlocks.join('\n')}
  </group>
);
`;
      return { content: [{ type: 'text' as const, text: tsx }] };
    },
  );
}
