**Objectif :** Développe une application web pédagogique avancée en 3D sur la physique des cyclones tropicaux, destinée à un public de niveau master/doctorat en sciences de l'atmosphère. Rigueur physique quantitative attendue : équations, ordres de grandeur réels, hypothèses et limites de validité explicitées. L'application n'est pas de la vulgarisation grand public — elle assume un lecteur maîtrisant le calcul vectoriel, la thermodynamique et la mécanique des fluides géophysiques.

**Stack technique :**
- React + TypeScript, Vite
- Rendu 3D : Three.js via React Three Fiber + drei
- État : Zustand
- Styling : Tailwind CSS
- Rendu mathématique : KaTeX (équations affichées proprement)
- i18n FR/EN dès l'architecture
- Application 100% client, déployable en statique

**Fil narratif principal — le cycle de vie comme colonne vertébrale :**

Une timeline maîtresse structure l'expérience : **genèse → intensification (dont RI) → maturité → déclin (atterrissage / transition extratropicale)**. La structure 3D du système sert de socle visuel permanent, se déformant selon la phase et les paramètres environnementaux.

**Modules physiques (parcours principal) :**

1. **Cyclogénèse** — Critères de Gray revisités : SST ≥ 26,5 °C et couche chaude océanique (OHC) suffisante, faible cisaillement vertical (< ~10 m/s sur 850–200 hPa), humidité de moyenne troposphère, vorticité de basse couche, |latitude| ≳ 5° (Coriolis), perturbation préexistante (onde d'est, MJO, ZCIT). Distinguer conditions nécessaires vs. déclencheurs.

2. **Moteur thermodynamique (module central, à traiter avec profondeur)** — Cyclone comme machine de Carnot idéalisée (Emanuel) entre source chaude océanique (~300 K) et puits froid à la tropopause (~200 K). Efficacité de Carnot, WISHE comme boucle de rétroaction positive (flux de chaleur sensible + latente ∝ vitesse du vent). Dérivation de l'**intensité potentielle maximale (MPI)** : V²max ≈ (Ck/CD)·(Ts−T0)/T0·(k*_s − k_b). Afficher l'équation, discuter le rapport Ck/CD, les hypothèses (équilibre, saturation du eyewall).

3. **Structure et équilibres dynamiques** — Champ de vent en **équilibre du vent de gradient** (balance pression / Coriolis / centrifuge), **équilibre du vent thermique** reliant le cœur chaud (warm core) à la décroissance du vent avec l'altitude, circulation secondaire (couche limite d'entrée → ascendance dans l'eyewall → outflow divergent). Vorticité potentielle en tour, principe du **rayon de déformation** et confinement de la chaleur. Coupe verticale interactive avec profils radiaux de vent tangentiel/radial.

4. **Convection** — Organisation dans l'eyewall et les bandes, hot towers, dégagement de chaleur latente, subsidence dans l'œil (réchauffement adiabatique → warm core). Instabilité conditionnelle, CAPE, rôle de la couche limite.

5. **Intensification rapide (RI)** — Définition opérationnelle (≥ 30 kt / 24 h), conditions favorables, rôle des hot towers et de l'alignement vertical, limites de prédictibilité. Sujet de recherche actif — le signaler comme tel.

6. **Cycle de remplacement du mur de l'œil (ERC)** — Formation d'un eyewall concentrique externe, étranglement et disparition du mur interne, contraction, fluctuation d'intensité. Lien avec la dynamique de vorticité potentielle. Animation temporelle du double mur.

7. **Cisaillement vertical** — Inclinaison/désalignement des centres basse/haute troposphère, ventilation d'air sec, asymétrie convective (maximum de précipitation downshear-left), dégradation de la structure. Slider de cisaillement couplé à la déformation 3D.

8. **Déclin** — Atterrissage (coupure du flux d'humidité, friction accrue), transition extratropicale (asymétrisation, front, expansion du champ de vent), dissipation.

**Modules transverses (approfondissables) :**

- **Environnement grande échelle** — Trajectoire : courant directeur (steering flow), effet bêta (dérive NW dans l'HN). Modulateurs : ENSO, MJO, ondes tropicales. Variabilité par bassin (Atlantique, Pacifique NW, **Sud-Ouest océan Indien** — inclure ses spécificités : saison nov.–avril, MJO, dipôle de l'océan Indien).
- **Interaction océan** — Cold wake (mélange, upwelling), rôle de l'OHC et de la profondeur de la thermocline dans l'auto-limitation de l'intensité.
- **Impacts** — Onde de tempête (surcote, mécanisme et facteurs : bathymétrie, angle d'approche), vents, pluies/inondations, houle. Vulnérabilité insulaire.
- **Observation** — Satellites (IR, micro-ondes, diffusiomètres), technique de Dvorak, radars, avions chasseurs et dropsondes, bouées.
- **Prévision** — Modèles numériques (mention de la modélisation méso-échelle type Meso-NH), assimilation, cônes d'incertitude, dichotomie prévision de trajectoire (mûre) vs. intensité (difficile).
- **Cyclones et changement climatique** — Hausse de la proportion de cyclones majeurs (cat 4–5), MPI croissante, amplification des surcotes par élévation du niveau marin, possible ralentissement de translation, migration en latitude. Distinguer ce qui est robuste de ce qui est débattu.

**Exigences de visualisation 3D :**
- Modèle central manipulable (OrbitControls : rotation/zoom/pan)
- Champs de vent en lignes de courant / particules animées (circulation primaire cyclonique + secondaire)
- Mode « écorché » : plans de coupe révélant l'intérieur, profils radiaux/verticaux synchronisés
- Code couleur physique cohérent (θe, vent tangentiel, humidité, vorticité) + légendes
- Annotations 3D activables pointant les structures (eyewall, outflow, warm core…)
- Sliders paramétriques (SST, cisaillement, latitude, Ck/CD) recalculant en temps réel la structure/MPI qualitative
- Timeline maîtresse pilotant les phases du cycle de vie

**UX / pédagogie avancée :**
- Deux niveaux de lecture par module : synthèse visuelle + panneau « approfondissement » (dérivations, hypothèses, références)
- Équations en KaTeX avec variables définies
- Références bibliographiques clés (Emanuel, Gray, Willoughby, Montgomery…) en fin de module
- Distinction explicite entre consensus établi et fronts de recherche ouverts

**Contraintes de qualité :**
- Code modulaire (un composant React par module physique)
- Physique qualitativement ET quantitativement rigoureuse ; représentations fidèles aux mécanismes, ordres de grandeur réels ; pas de simulation numérique lourde mais des paramétrisations cohérentes
- Performance : instancing, budget de particules maîtrisé, LOD si nécessaire
- Commentaires justifiant les choix de représentation physique

**Livrables :**
- Projet complet, structuré, fonctionnel
- README (installation, lancement, sources scientifiques)
- **Ordre de développement imposé** : commencer par (a) le socle 3D du système mature + timeline, puis (b) le moteur thermodynamique et les équilibres dynamiques (cœur conceptuel), puis étendre aux autres modules. Chaque module doit être fonctionnel de bout en bout avant de passer au suivant.
