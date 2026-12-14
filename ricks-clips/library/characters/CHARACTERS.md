# Character bank — Legacy IDs + Per-Story Custom Cast (`registerStoryCast`)

All characters now render using the **Dastavez-Noir 3D Matte-Vinyl / Clay-Terracotta chassis** (`MeshStandardMaterial`, warm skin tones, sculpted capsule arms/legs/shoes, tailored 3D clothing, **zero** flat white-ball faces, **zero** stick limbs, **zero** `#241726` ink outlines). Engine rig: `code/src/engine/chars/rig.tsx` + `charparts.ts`.

## Custom Per-Story Cast (MANDATORY for New Stories)
Instead of copying generic presets or `02_mritak`'s cast, create `src/videos/<story>/cast.ts`:
```ts
import {registerStoryCast} from '../../engine/chars/charparts';
registerStoryCast({
  protagonist: {skin: '#b9825a', hair: '#1e1612', hairStyle: 'short', outfit: 'kurta', primaryColor: '#e6b85c', glasses: true, mustache: true},
  opposing_lawyer: {skin: '#c48f68', hair: '#2a2220', hairStyle: 'parted', outfit: 'advocate', primaryColor: '#1f222a', accentColor: '#f5f2ea'},
});
```
Supported `hairStyle`: `'short' | 'parted' | 'bun' | 'turban' | 'bald' | 'cap' | 'helmet'`.
Supported `outfit`: `'kurta' | 'suit' | 'uniform' | 'advocate' | 'saree' | 'casual' | 'apron'`.

## Built-in Legacy IDs (auto-upgraded to 3D Matte-Vinyl)

| # | id | role | age | costume | shape |
|---|---|---|---|---|---|
| 1 | `goldman` | Store owner / inventor hero | adult man | fedora, round glasses, navy suit, apron, red tie | proud dumpling-shaped ball head |
| 2 | `woman` | Shopper | adult woman | teal cloche hat, orange dress with cream dots | round egg head, pert hat |
| 3 | `man` | Strong worker | adult man | grey flat cap, cream shirt, blue overalls, big arms, mustache | square ball head, wide |
| 4 | `grandma` | Grandma | elderly woman | white bun, glasses, purple dress with lace | soft pear, a bit smaller |
| 5 | `youngman` | Young man | young man | straw boater, slick hair, mustard vest, navy trousers | ball head, rakish hat |
| 6 | `youngwoman` | Young woman | young woman | wavy blond hair, teal dress with light dots | round egg |
| 7 | `shopper` | Tired shopper | adult woman | orange cloche, blue dress with dots | round |
| 8 | `shopper2` | Gentleman shopper | adult man | grey fedora, brick-red suit, mustache | squarish |
| 9 | `kid` | Kid | child | teal cap, mustard shirt, blue shorts | round, big head, small body |
| 10 | `magee` | Old inventor | elderly man | tan fedora, grey hair, brown suit, glasses, mustache | ball head, slight forward lean |
| 11 | `preacher` | Stern preacher | adult man | black fedora, black suit, white collar | narrow, stiff |
| 12 | `rancher` | Rancher | adult man | wide tan hat, brown vest, blue trousers, mustache | wide square jaw |
| 13 | `cop` | Policeman | adult man | navy police cap, navy uniform, gold buttons, mustache | square jaw, upright |
| 14 | `nurse` | Nurse | adult woman | white cloche with teal band, white dress, teal trim | round egg |
| 15 | `teacher` | Teacher | adult woman | hair bun, glasses, mustard dress | soft round |
| 16 | `banker` | Banker | adult man | black fedora, grey suit, red tie, mustache | squarish, leans back |
| 17 | `oldman` | Old man | elderly man | brown flat cap, white hair, glasses, brown vest | soft, leans forward, a bit smaller |
| 18 | `paperboy` | Paperboy | child | red cap, cream shirt, grey shorts | round, big head |
| 19 | `mechanic` | Mechanic | adult man | blue cap, blue overalls over cream shirt, big arms | wide square jaw |
| 20 | `baker` | Baker | adult woman | wavy hair, pink dress with dots, apron | round |

## Make your own (Preferred Per-Story Pattern)
Define custom characters directly in `src/videos/<story>/cast.ts` using `registerStoryCast({ id: CustomCastSpec })` (no need to touch `LOOKS` or edit engine files). Supported `hairStyle`: `short | parted | bun | turban | bald | cap | helmet`; `outfit`: `kurta | suit | uniform | advocate | saree | casual | apron`.

Expressions (`Expr` in charparts.ts): neutral, happy, fake, sad, smirk, worried, surprised, closed, wink, angry, smug, tired, proud, rage, grin, shock — plus talking mouth shapes.