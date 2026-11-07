# Site images

Drop photos into this folder using **exactly** these filenames. Each slot shows a
pale-taupe placeholder until its file exists — no code changes needed. Rebuild
(or restart `npm run dev`) after adding a file.

| Filename            | Used in               | Ratio | Recommended size    |
| ------------------- | --------------------- | ----- | ------------------- |
| `team.jpg`          | About — whole team    | 16:10 | 1600 × 1000 px      |
| `aravindh.jpg`      | Team — founder        | 3:4   | 900 × 1200 px       |
| `lokesh.jpg`        | Team — founder        | 3:4   | 900 × 1200 px       |
| `vettri-selvam.jpg` | Team — founder        | 3:4   | 900 × 1200 px       |

Tips

- JPG, sRGB, ~80% quality; aim for under 400 KB each.
- Photos are shown in full colour inside a 2px ink frame.
- Images are cropped to fill their frame (`object-cover`) — keep faces
  roughly centred with some headroom.
- Founder photos and `team.jpg` only appear once `showPeople` is `true` in `src/lib/team.ts`.
- Case study screenshots go in `work/` (see `src/lib/work.ts`).
