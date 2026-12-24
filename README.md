# Baleines.eu · Mysticètes V7

[Baleines.eu](https://baleines.eu/) est une association à but non lucratif.

- **Explorer** permet de faire pivoter et de télécharger les 16 modèles 3D.
- **Globe** présente les zones de répartition.
- **Comparer** affiche les espèces ensemble ou par deux.
- **[Chant](https://pmalhaire.github.io/baleines-sounds/#chant)** permet de jouer huit extraits sonores en touchant les baleines qui nagent, les formes d’onde dans la fenêtre **Aide** ou les touches 1 à 8 (AZERTY et pavé numérique compris). Une seconde pression arrête le son. Plusieurs extraits peuvent jouer simultanément.

## Développement

Depuis la racine du dépôt, lancer `python3 -m http.server` et ouvrir
[localhost:8000](http://localhost:8000/). Le site est statique.
L’Atlas et le sampleur partagent la navigation dans `index.html`.
`chant.js` charge les sons à la première ouverture de Chant.
La scène WebGL de `index.js` utilise les modèles V7 et le cachalot. Sans WebGL, `pod-cpu.js` utilise les poses de nage de l’Atlas et représente la huitième touche par une baleine à bosse.
L’ancienne adresse `chant.html` redirige vers cet onglet.

## Mesure des vues

Le compteur local distingue Atlas et Chant. Il compte le chargement initial
puis chaque passage de l’une de ces deux sections à l’autre. Les valeurs sont
propres au navigateur et disparaissent avec les données du site.
Cloudflare Web Analytics utilise la balise de `index.html`.

## Licences

Voir [LICENSE.txt](LICENSE.txt) pour les modèles, le contenu de l’Atlas,
les enregistrements et les composants logiciels.
