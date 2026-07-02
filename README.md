# 🌀 VortexLab

**Application web pédagogique 3D sur la physique des cyclones tropicaux** — niveau master / doctorat en sciences de l'atmosphère. Bilingue FR/EN, 100 % côté client, déployable en statique.

*Advanced 3D pedagogical web app on tropical cyclone physics (graduate level). Bilingual FR/EN, fully client-side, static-deployable.*

## Installation & lancement

```bash
npm install
npm run dev        # serveur de développement (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # sert le build de production (http://localhost:4173)
```

Prérequis : Node.js ≥ 18. Aucun backend — le dossier `dist/` se déploie tel quel sur n'importe quel hébergement statique (`base: './'` est configuré).

## Ce que contient l'application

Une **timeline maîtresse** (genèse → intensification → maturité → déclin) pilote un cyclone tropical 3D idéalisé, dont la structure se déforme en continu selon la phase et cinq paramètres environnementaux ajustables en temps réel (SST, cisaillement 850–200 hPa, latitude signée, rapport Ck/CD, humidité de moyenne troposphère).

**Parcours principal** (8 modules) : cyclogénèse (critères de Gray), moteur thermodynamique (Carnot d'Emanuel, WISHE, MPI), structure et équilibres dynamiques (vent de gradient, vent thermique, circulation secondaire, tour de PV, rayon de déformation), convection (hot towers, CAPE, subsidence de l'œil), intensification rapide, cycle de remplacement du mur (ERC, animé), cisaillement vertical (inclinaison, ventilation, asymétrie downshear-left), déclin (atterrissage / transition extratropicale).

**Modules transverses** (6) : environnement de grande échelle (steering, effet β, ENSO/MJO, bassins — dont le Sud-Ouest de l'océan Indien), interaction océanique (cold wake, OHC), impacts (estimateur de surcote interactif), observation (Dvorak, SFMR, dropsondes), prévision (dichotomie trajectoire/intensité, Meso-NH), cyclones et changement climatique (robuste vs. débattu).

Chaque module offre **deux niveaux de lecture** (synthèse + approfondissement avec dérivations), des équations KaTeX avec variables définies, des badges explicites *consensus établi / front de recherche / limite de validité*, et des références bibliographiques.

**Visualisation 3D** : OrbitControls ; ~3 500 particules advectées par le champ de vent analytique 3D complet (circulations primaire + secondaire) ; mode écorché avec plan de coupe r–z (champs v, θe, w, T′ recalculés à la volée) et flèches de circulation secondaire ; annotations 3D activables ; code couleur physique partagé entre la 3D, la coupe et les légendes.

## Choix de représentation physique (et leurs limites)

Aucune équation pronostique n'est intégrée. La structure compose des **profils diagnostiques publiés**, avec des ordres de grandeur réalistes :

| Élément | Paramétrisation | Source |
|---|---|---|
| Vent tangentiel v(r) | Profil de Holland, B ∈ [0,9 ; 2,2] | Holland (1980) |
| Décroissance verticale v(z) | Cohérente vent thermique : cœur chaud ⇒ ∂v/∂z < 0, anticyclone d'outflow | Emanuel (1986) |
| Intensité potentielle | MPI d'Emanuel avec chauffage dissipatif (T₀ au dénominateur) | Emanuel (1995), Bister & Emanuel (1998) |
| Courbe d'intensité | Relaxation logistique vers la MPI pénalisée (cisaillement, HR, latitude) ; l'IR **émerge** du couplage | esprit SHIPS / FAST |
| Déclin côtier | Décroissance exponentielle, e-pliage ~12 h | Kaplan & DeMaria (1995) |
| Circulation secondaire | Esquisse cinématique (inflow ~0,28·Vmax, w ~8 m/s au mur, outflow > 11 km) calée sur composites — continuité de masse qualitative | — |
| ERC | Mur externe à 2,6·RMW, creux d'intensité ~16 %, contraction | composites Willoughby/Sitkowski |
| Thermodynamique | esat Bolton (1980), θe Bolton, enthalpie humide k = cpT + Lvq | Bolton (1980) |

Conventions d'honnêteté visuelle affichées dans l'interface : **exagération verticale ×9**, subsidence de l'œil exagérée pour la lisibilité, inclinaison rendue comme bascule rigide du cône. L'hémisphère sud (rotation horaire, downshear-right) est correctement traité — le préréglage par défaut est le bassin de La Réunion (15° S).

## Stack technique

React 18 + TypeScript (strict), Vite, Three.js via React Three Fiber + drei, Zustand, Tailwind CSS 4, KaTeX. i18n FR/EN par chaînes colocalisées typées (`{fr, en}`).

```
src/
├── physics/        # cœur physique pur (constants, thermo, mpi, windField, lifecycle, colormaps)
├── three/          # scène R3F (structure, particules, coupe, flèches, annotations, océan)
├── components/     # UI (timeline, paramètres, panneau module, widgets, KaTeX, charts SVG)
├── content/        # contenu scientifique bilingue des 15 modules (données typées)
├── state/          # store Zustand
└── i18n/           # infrastructure de traduction + chaînes UI
```

## Sources scientifiques principales

- Emanuel, K. A. (1986). *An air–sea interaction theory for tropical cyclones. Part I.* J. Atmos. Sci., 43, 585–605.
- Emanuel, K. A. (1995). *Sensitivity of tropical cyclones to surface exchange coefficients…* J. Atmos. Sci., 52, 3969–3976.
- Bister, M., & Emanuel, K. A. (1998). *Dissipative heating and hurricane intensity.* Meteor. Atmos. Phys., 65, 233–240.
- Gray, W. M. (1968). *Global view of the origin of tropical disturbances and storms.* Mon. Wea. Rev., 96, 669–700.
- Holland, G. J. (1980). *An analytic model of the wind and pressure profiles in hurricanes.* Mon. Wea. Rev., 108, 1212–1218.
- Willoughby, H. E., Clos, J. A., & Shoreibah, M. G. (1982). *Concentric eye walls…* J. Atmos. Sci., 39, 395–411.
- Montgomery, M. T., & Smith, R. K. (2014). *Paradigms for tropical cyclone intensification.* Aust. Meteor. Oceanogr. J., 64, 37–66.
- Tang, B., & Emanuel, K. (2010). *Midlevel ventilation's constraint on tropical cyclone intensity.* J. Atmos. Sci., 67, 1817–1830.
- Kaplan, J., & DeMaria, M. (1995). *A simple empirical model for predicting the decay of tropical cyclone winds after landfall.* J. Appl. Meteor., 34, 2499–2512.
- Knutson, T., et al. (2020). *Tropical cyclones and climate change assessment. Part II.* Bull. Amer. Meteor. Soc., 101, E303–E322.
- Bolton, D. (1980). *The computation of equivalent potential temperature.* Mon. Wea. Rev., 108, 1046–1053.

La bibliographie détaillée par thème figure en fin de chaque module dans l'application.
