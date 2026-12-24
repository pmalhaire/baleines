# Mysticètes V7

Les 16 modèles GLB sont extraits sans réencodage de Mysticètes_V7.html.
Ils restent en mètres, avec la tête vers -X, 13 articulations et l'animation Nage.
L'atlas charge les modèles à la demande ; la scène sonore réutilise cinq des modèles,
en conservant les huit boutons, les sons et le cachalot d'origine.

Les modèles et l'atlas Mysticètes sont © baleines.eu, sous licence
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
La licence du site antérieur et celle de ses sons ne sont pas modifiées.

## Validation

Blender 5.3.1, EL4CTEO/blender-skills v2.1.2 (04fbfe6), `rig_check` et `loop_check` à 24 i/s : 16/16 pour le rig et 16/16 pour la boucle. Aucun sommet sans poids, aucun poids non normalisé, maximum quatre influences. Le seul avertissement commun est la racine anatomique décentrée par rapport à l’origine du modèle, volontaire (elle reste au centre de la déformation). Aucun réencodage des GLB.

Reproduire : `blender -b --python tools/blender/check_mysticetes_v7.py -- /chemin/blender-skills`.
