# Quiet Roads

A peaceful, landscape-first motorcycle countryside exploration game built with Vite and Three.js.

## Current playable foundation

- Winding countryside road with shoulders, road markings, rolling hills, roadside trees, grass and timber fences.
- Touring motorcycle model with rider, wheels, brake discs, mirrors, lights and a sprung visual chassis.
- Free-ride handling with progressive acceleration, coasting drag, braking, steering response, lean and wheel rotation.
- Switchable chase and rider-perspective cameras.
- Touch controls for mobile, plus keyboard controls for desktop.
- Responsive full-screen layout designed primarily for landscape play. Portrait remains supported, but landscape gives the intended wider view.

This is an early playable foundation, not a finished commercial-scale open world. Real-device testing and further physics, world detail, sound and optimization work remain.

## Controls

- **RIDE** — hold to accelerate.
- **BRAKE** — hold to slow down.
- **‹ / ›** — steer left and right.
- **CHASE / RIDER** — switch camera.
- Desktop: WASD or arrow keys; **C** switches camera.

## Development

Node.js 20+:

```bash
npm install
npm run dev
npm run build
```

## Cloudflare

The repository includes `wrangler.jsonc` for Cloudflare Workers Static Assets. Deploy after connecting the repository and authorizing a dedicated Cloudflare build token:

```bash
npm run build
npx wrangler deploy
```

GitHub Actions runs a production build check on pushes and pull requests to `main`.
