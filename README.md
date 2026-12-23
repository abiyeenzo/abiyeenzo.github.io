# abiyeenzo.github.io

Site personnel d'Abiye Enzo, en français et en anglais : https://abiyeenzo.github.io

Pages statiques générées par un script Node, sans framework. La scène 3D (Three.js) est chargée après le texte ; sans GPU, en économie de données ou sans WebGL, des images déjà rendues la remplacent.

```
npm ci
npm run dev       # construit puis sert http://127.0.0.1:4173
npm run check     # liens, ancres, métadonnées, JSON-LD
npm run links     # liens externes
npm run visuals   # refait les images de la pile et les vignettes de partage (Chromium requis)
```

Tous les textes et projets sont dans `src/content.mjs`. Un client sans `url` est un site hors ligne : l'ajouter une fois que `npm run links` le confirme.

Chaque push sur `main` construit, contrôle et publie le site.

Code sous licence MIT. Textes, logo et images : tous droits réservés.
