# Baleines — play whale songs on a WebGL sea

Try it live: https://baleines.eu/

![Baleines](screenshots/top.png)

Eight whales rest under a real-time simulated sea. Make them sing:

- **Click / tap** a whale, or its number pad
- **Keys `1`–`8`** (top row or numpad — works on AZERTY keyboards too, no Shift needed)
- **Move** the mouse to ripple the water
- **`F`** toggles fullscreen

Each singing whale lights up in its own color and sends a ripple through the water; the light
focused by the waves (caustics) dances on the whales and the sea floor.

## Running locally

Any static file server works, e.g.

```sh
python3 -m http.server
```

then open http://localhost:8000.

## How it works

- `index.js` — scene setup, water simulation, caustics and environment passes, interactions
- `shaders/` — GLSL for the water height-field simulation, the water surface, the caustics
  and the lit environment (whales + sea floor)
- Sounds are played with the Web Audio API (low latency, stereo placed by whale position)
- three.js r117 is served locally from `vendor/three-r117/` (MIT).
- [Mysticètes V7](mysticetes/) contains 16 textured animated GLBs (CC BY-NC-SA 4.0); five species are shared with the sound scene. The original sperm whale and all eight sounds are retained. The app is a sound instrument, not an identification guide for the calls.

Forked as a direct application from https://github.com/martinRenou/threejs-caustics

Implementation details: https://medium.com/@martinRenou/real-time-rendering-of-water-caustics-59cda1d74aa

## Mesure des vues

Chaque chargement de l’Atlas et de Chant incrémente un compteur local distinct,
y compris une actualisation. Les compteurs dépendent du navigateur, de l’origine
et du contexte de stockage. Ils restent locaux et disparaissent si les données
du site sont supprimées. La redirection /mysticetes/ ne compte pas deux fois.

Pour activer Cloudflare Web Analytics, ajouter pmalhaire.github.io (hôte de la
page dans le cadre de baleines.eu) dans Web Analytics, puis copier la valeur
publique token de data-cf-beacon dans cloudflareToken dans analytics.js.
Ne jamais utiliser de clé API. Laisser vide pour désactiver Cloudflare.
