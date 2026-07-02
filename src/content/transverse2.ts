/** Cross-cutting modules 2/2: observation, forecasting, climate change. */
import type { ModuleContent } from './types';

export const observation: ModuleContent = {
  id: 'observation',
  group: 'transverse',
  title: { fr: 'Observation', en: 'Observation' },
  tagline: {
    fr: 'Satellites, Dvorak, radars, avions et dropsondes : mesurer un système hostile de 1000 km.',
    en: 'Satellites, Dvorak, radars, aircraft and dropsondes: measuring a hostile 1000-km system.',
  },
  synthesis: [
    {
      kind: 'list',
      items: [
        {
          fr: 'IR géostationnaire (10,8 μm) : température des sommets nuageux en continu — base de la technique de Dvorak et du suivi 24 h/24.',
          en: 'Geostationary IR (10.8 μm): continuous cloud-top temperatures — the basis of the Dvorak technique and 24/7 monitoring.',
        },
        {
          fr: 'Micro-ondes (37/85–91 GHz, défilement) : voient à travers les cirrus → structure du mur, double mur (ERC), centre réel sous le canopy.',
          en: 'Microwave (37/85–91 GHz, polar-orbiting): see through cirrus → eyewall structure, double wall (ERC), true centre beneath the canopy.',
        },
        {
          fr: 'Diffusiomètres (ASCAT, ~12,5–25 km) : vent de surface par rétrodiffusion capillaire — rayons de vent 34/50 kt ; saturent au-delà de ~40 m/s et souffrent sous forte pluie.',
          en: 'Scatterometers (ASCAT, ~12.5–25 km): surface winds from capillary backscatter — 34/50-kt wind radii; saturate above ~40 m/s and degrade in heavy rain.',
        },
        {
          fr: 'Radars côtiers Doppler : vent radial et réflectivité 3D dans les 250 derniers km — timing d’atterrissage, bandes, méso-vortex.',
          en: 'Coastal Doppler radars: radial wind and 3D reflectivity within the last 250 km — landfall timing, bands, mesovortices.',
        },
        {
          fr: 'Avions chasseurs (P-3, C-130J, Atlantique seulement en routine) : vents de niveau de vol, SFMR (vent de surface), dropsondes (profils p, T, q, V à ~5 m de résolution verticale) — l’étalon-or de l’intensité.',
          en: 'Hurricane hunters (P-3, C-130J, routine in the Atlantic only): flight-level winds, SFMR surface winds, dropsondes (p, T, q, V profiles at ~5 m vertical resolution) — the gold standard for intensity.',
        },
        {
          fr: 'Bouées dérivantes/ancrées et flotteurs Argo profilants : SST, pression, état de mer, contenu thermique océanique (OHC) sous le cyclone.',
          en: 'Drifting/moored buoys and Argo profiling floats: SST, pressure, sea state, and upper-ocean heat content (OHC) beneath the storm.',
        },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'Technique de Dvorak (1975, versions ADT/AiDT automatisées) : une classification de motifs IR (œil, CDO, bandes courbes, cisaillement) fournit un nombre T (1–8) converti en intensité par table empirique (T4 ≈ 65 kt, T6 ≈ 115 kt, T8 ≈ 170 kt). C’est encore la source primaire d’intensité pour ~85 % des océans, partout où les avions ne volent pas — dont tout l’hémisphère sud. Incertitude typique : ±10–15 kt (davantage aux hautes intensités et pendant les transitions structurelles type ERC).',
        en: 'Dvorak technique (1975, automated ADT/AiDT versions): a classification of IR patterns (eye, CDO, curved bands, shear) yields a T-number (1–8) converted to intensity via an empirical table (T4 ≈ 65 kt, T6 ≈ 115 kt, T8 ≈ 170 kt). It remains the primary intensity source for ~85 % of the oceans, wherever aircraft do not fly — including the entire Southern Hemisphere. Typical uncertainty: ±10–15 kt (larger at high intensities and during structural transitions like ERCs).',
      },
    },
    {
      kind: 'note',
      tone: 'caution',
      body: {
        fr: 'Conséquence pour la climatologie : les bases « best-track » mélangent des époques d’observation hétérogènes (pré-satellite < 1966, pré-micro-ondes < ~1987, avec/sans avions selon les bassins). Toute étude de tendance doit corriger ces inhomogénéités.',
        en: 'Consequence for climatology: best-track datasets blend heterogeneous observing eras (pre-satellite < 1966, pre-microwave < ~1987, with/without aircraft depending on basin). Any trend study must correct for these inhomogeneities.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Le SFMR (Stepped-Frequency Microwave Radiometer) mesure l’émissivité de l’écume entre 4,7 et 7,2 GHz : l’émissivité croît quasi linéairement avec le vent de surface au-delà de 25 m/s, ce qui en fait le seul capteur donnant Vmax de surface en continu sous l’avion, y compris sous pluie forte. Les dropsondes GPS échantillonnent le profil de couche limite : elles ont révélé le jet de basse couche (maximum de vent vers 500 m, vents supergradients) et fondé les facteurs de réduction opérationnels vent de vol → vent de surface (~0,9 à 700 hPa → surface sur l’eyewall). Nouvelles plateformes : drones (Saildrone, Altius), radio-occultation GNSS, et la constellation CYGNSS (réflectométrie GNSS, L-band, insensible à la pluie) pour les vents de surface.',
        en: 'The SFMR (Stepped-Frequency Microwave Radiometer) measures foam emissivity between 4.7 and 7.2 GHz: emissivity grows near-linearly with surface wind above 25 m/s, making it the only sensor providing continuous surface Vmax beneath the aircraft, even in heavy rain. GPS dropsondes sample the boundary-layer profile: they revealed the low-level jet (wind maximum near 500 m, supergradient winds) and grounded the operational flight-level → surface reduction factors (~0.9 from 700 hPa to the eyewall surface). Emerging platforms: uncrewed systems (Saildrone, Altius), GNSS radio-occultation, and the CYGNSS constellation (L-band GNSS reflectometry, rain-insensitive) for surface winds.',
      },
    },
  ],
  refs: [
    'Dvorak, V. F. (1975). Tropical cyclone intensity analysis and forecasting from satellite imagery. Mon. Wea. Rev., 103, 420–430.',
    'Velden, C., et al. (2006). The Dvorak tropical cyclone intensity estimation technique: A satellite-based method that has endured for over 30 years. Bull. Amer. Meteor. Soc., 87, 1195–1210.',
    'Hock, T. F., & Franklin, J. L. (1999). The NCAR GPS dropwindsonde. Bull. Amer. Meteor. Soc., 80, 407–420.',
  ],
};

export const forecast: ModuleContent = {
  id: 'forecast',
  group: 'transverse',
  title: { fr: 'Prévision', en: 'Forecasting' },
  tagline: {
    fr: 'Trajectoire : un succès mûr. Intensité : le problème dur. Modèles, assimilation, incertitude.',
    en: 'Track: a mature success. Intensity: the hard problem. Models, assimilation, uncertainty.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Dichotomie centrale : l’erreur de trajectoire à 72 h a été divisée par ~3 en 30 ans (≈ 130 km aujourd’hui au NHC) — la trajectoire est un problème de grande échelle, bien contraint par l’assimilation satellitaire et les ensembles globaux (IFS, GFS, ARPEGE). L’erreur d’intensité, elle, n’a que modestement décru : elle dépend de processus de méso-échelle (convection du cœur, couche limite, couplage océanique, ERC) sous-résolus et intrinsèquement moins prévisibles. La prévision opérationnelle combine modèles globaux, modèles cyclone dédiés (HAFS, ex-HWRF ; AROME-OI/Meso-NH pour la recherche et l’outre-mer français — Meso-NH étant le modèle de recherche méso-échelle communautaire CNRS/Météo-France utilisé pour les études de cas cycloniques à résolution kilométrique), guidance statistico-dynamique (SHIPS, LGEM) et consensus multi-modèles — le consensus battant presque toujours chaque membre.',
        en: 'The central dichotomy: 72-h track error has been cut ~3-fold in 30 years (≈ 130 km today at NHC) — track is a large-scale problem, well constrained by satellite assimilation and global ensembles (IFS, GFS, ARPEGE). Intensity error has fallen only modestly: it hinges on mesoscale processes (inner-core convection, boundary layer, ocean coupling, ERCs) that are under-resolved and intrinsically less predictable. Operational forecasting blends global models, dedicated cyclone models (HAFS, ex-HWRF; AROME-OI/Meso-NH for research and French overseas territories — Meso-NH being the CNRS/Météo-France community mesoscale research model used for kilometre-scale cyclone case studies), statistical-dynamical guidance (SHIPS, LGEM) and multi-model consensus — the consensus almost always beating each member.',
      },
    },
    {
      kind: 'list',
      items: [
        {
          fr: 'Assimilation : radiances satellitaires (surtout micro-ondes), vents dérivés (AMV), dropsondes ciblées, radar aéroporté (TDR) — l’initialisation du vortex (position, taille, intensité) reste un point dur.',
          en: 'Assimilation: satellite radiances (mainly microwave), atmospheric motion vectors, targeted dropsondes, airborne Doppler radar (TDR) — vortex initialisation (position, size, intensity) remains a pain point.',
        },
        {
          fr: 'Cône d’incertitude : contient la position du centre avec ~2/3 de probabilité (rayon = erreur historique sur 5 ans par échéance). Il ne dit RIEN de la taille du champ de vent ni des impacts hors du cône.',
          en: 'Uncertainty cone: contains the centre position with ~2/3 probability (radius = 5-yr historical error per lead time). It says NOTHING about wind-field size or impacts outside the cone.',
        },
        {
          fr: 'Prévisibilité intrinsèque : trajectoire ~10–14 j (dynamique synoptique) ; intensité ~1–3 j pour les transitions (RI, ERC) — limite chaotique de la convection.',
          en: 'Intrinsic predictability: track ~10–14 d (synoptic dynamics); intensity ~1–3 d for transitions (RI, ERC) — the chaotic limit of convection.',
        },
      ],
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'Front actif : modèles à résolution convective couplés océan-vagues (HAFS-MOM6, AROME couplé), assimilation « all-sky » des radiances micro-ondes dans le cœur, IA (prévision de trajectoire par réseaux graphiques — GraphCast, Pangu — désormais compétitive avec les modèles physiques pour la trajectoire ; l’intensité IA reste en retrait).',
        en: 'Active front: convection-permitting ocean-wave coupled models (HAFS-MOM6, coupled AROME), all-sky microwave radiance assimilation in the core, AI (graph-network track forecasting — GraphCast, Pangu — now competitive with physical models for track; AI intensity still lags).',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Pourquoi l’intensité est-elle si difficile ? (1) Sensibilité aux conditions initiales du cœur : l’état convectif interne n’est observé qu’épisodiquement (avions) ou indirectement (micro-ondes) ; deux états initiaux indiscernables divergent en 24 h autour d’un déclenchement d’IR. (2) Processus non résolus : microphysique (répartition chauffage convectif/stratiforme), flux air-mer à V > 50 m/s (CD incertain — cf. module Moteur), entraînement de couche limite. (3) Erreur d’environnement : un biais de 2 m/s sur le cisaillement change le régime. Les ensembles convectifs (lagged/multi-physique) fournissent des distributions d’intensité, mais leur dispersion reste sous-estimée (under-dispersive) pendant les transitions rapides. La verification NHC montre : gain net des consensus pondérés, valeur des prévisions probabilistes d’IR (seuils 30/55/65 kt), et un « plancher » d’erreur qui ne cède que lentement.',
        en: 'Why is intensity so hard? (1) Inner-core initial-condition sensitivity: the internal convective state is observed only episodically (aircraft) or indirectly (microwave); two indistinguishable initial states diverge within 24 h around an RI trigger. (2) Unresolved processes: microphysics (convective/stratiform heating partition), air–sea fluxes at V > 50 m/s (uncertain CD — see Engine module), boundary-layer entrainment. (3) Environmental error: a 2 m/s shear bias changes the regime. Convection-permitting ensembles (lagged/multi-physics) provide intensity distributions but remain under-dispersive during rapid transitions. NHC verification shows: net gains from weighted consensus, value of probabilistic RI products (30/55/65-kt thresholds), and an error “floor” that yields only slowly.',
      },
    },
  ],
  refs: [
    'DeMaria, M., Sampson, C. R., Knaff, J. A., & Musgrave, K. D. (2014). Is tropical cyclone intensity guidance improving? Bull. Amer. Meteor. Soc., 95, 387–398.',
    'Lac, C., et al. (2018). Overview of the Meso-NH model version 5.4 and its applications. Geosci. Model Dev., 11, 1929–1969.',
    'Cangialosi, J. P., et al. (2020). Recent progress in tropical cyclone intensity forecasting at the National Hurricane Center. Wea. Forecasting, 35, 1913–1922.',
  ],
};

export const climate: ModuleContent = {
  id: 'climate',
  group: 'transverse',
  title: { fr: 'Cyclones et changement climatique', en: 'Cyclones and climate change' },
  tagline: {
    fr: 'Ce qui est robuste, ce qui est probable, ce qui est débattu.',
    en: 'What is robust, what is likely, what is debated.',
  },
  synthesis: [
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'ROBUSTE (confiance élevée, IPCC AR6 / Knutson et al. 2020) : (1) hausse de la proportion de cyclones atteignant les catégories 4–5 (~+10 %/°C de réchauffement global en projection ; tendance déjà détectée sur 1979–2017, Kossin et al. 2020) ; (2) MPI croissante avec la SST et la structure thermique (~+5 % sur Vmax par °C, cf. module Moteur — la thermodynamique suit directement) ; (3) pluies cycloniques accrues (+7 %/°C par Clausius–Clapeyron sur l’eau précipitable, davantage près du cœur par renforcement de la convergence) ; (4) amplification des surcotes par l’élévation du niveau marin (+0,2 m acquis, +0,3–1 m d’ici 2100) — à tempête identique, l’inondation augmente.',
        en: 'ROBUST (high confidence, IPCC AR6 / Knutson et al. 2020): (1) increased proportion of cyclones reaching categories 4–5 (~+10 %/°C of global warming in projections; trend already detected over 1979–2017, Kossin et al. 2020); (2) rising MPI with SST and thermal structure (~+5 % on Vmax per °C, see Engine module — the thermodynamics follows directly); (3) enhanced cyclone rainfall (+7 %/°C from Clausius–Clapeyron on precipitable water, more near the core via stronger convergence); (4) storm-surge amplification by sea-level rise (+0.2 m locked in, +0.3–1 m by 2100) — same storm, worse flooding.',
      },
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'DÉBATTU / confiance faible à moyenne : (1) fréquence globale totale — la plupart des modèles projettent une baisse ou stabilité, certains une hausse ; le mécanisme de contrôle du nombre de cyclones n’est pas compris théoriquement (pas de théorie de la fréquence !) ; (2) ralentissement de la translation (Kossin 2018 : −10 % depuis 1949) — signal contesté car entaché d’inhomogénéités d’observation ; (3) migration en latitude du maximum d’intensité (~+50 km/décennie, robuste dans le Pacifique NO, moins ailleurs) ; (4) attribution d’événements individuels (fraction de pluie attribuable : oui ; « ce cyclone est dû au climat » : non-sens).',
        en: 'DEBATED / low-to-medium confidence: (1) total global frequency — most models project a decrease or stability, some an increase; the control of cyclone number lacks a theory (there is no theory of frequency!); (2) translation-speed slowdown (Kossin 2018: −10 % since 1949) — contested owing to observational inhomogeneities; (3) poleward migration of the latitude of maximum intensity (~+50 km/decade, robust in the NW Pacific, less elsewhere); (4) single-event attribution (attributable rainfall fraction: yes; “this cyclone was caused by climate change”: ill-posed).',
      },
    },
    {
      kind: 'text',
      body: {
        fr: 'Testez la thermodynamique vous-même : montez la SST de 29 à 31 °C dans le panneau — la MPI passe d’environ 80 à 90 m/s (l’efficacité ET le déséquilibre d’enthalpie augmentent, q* étant exponentiel en T via Clausius–Clapeyron). C’est le cœur physique de la projection « moins nombreux mais plus intenses ».',
        en: 'Test the thermodynamics yourself: raise SST from 29 to 31 °C in the panel — MPI climbs from ~80 to ~90 m/s (both efficiency AND enthalpy disequilibrium rise, q* being exponential in T via Clausius–Clapeyron). This is the physical core of the “fewer but stronger” projection.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Pourquoi la proportion d’intenses augmente-t-elle alors que la fréquence pourrait baisser ? La MPI monte (plafond plus haut) tandis que la genèse dépend de facteurs (subsidence de grande échelle, humidité relative moyenne — qui DIMINUE en climat plus chaud par élargissement des zones de subsidence, stabilité accrue de la haute troposphère) qui deviennent moins favorables en moyenne. Résultat net : moins de systèmes franchissent le seuil de genèse, mais ceux qui le font disposent d’un réservoir plus profond. Attention à la MPI régionale : elle dépend de la SST relative à la moyenne tropicale (via la température de la troposphère libre, arrimée aux ondes équatoriales), pas de la SST absolue — un bassin qui se réchauffe moins vite que la moyenne tropicale peut voir sa MPI stagner (Vecchi & Soden 2007).',
        en: 'Why does the intense fraction rise while frequency may fall? MPI rises (higher ceiling) while genesis depends on factors (large-scale subsidence, mean relative humidity — which DECREASES in a warmer climate as subsidence zones widen, increased upper-tropospheric stability) that become on average less favourable. Net result: fewer systems pass the genesis gate, but those that do tap a deeper reservoir. Beware regional MPI: it depends on SST relative to the tropical mean (via free-tropospheric temperature, pinned by equatorial waves), not absolute SST — a basin warming slower than the tropical mean can see flat MPI (Vecchi & Soden 2007).',
      },
    },
  ],
  refs: [
    'Knutson, T., et al. (2020). Tropical cyclones and climate change assessment. Part II: Projected response to anthropogenic warming. Bull. Amer. Meteor. Soc., 101, E303–E322.',
    'Kossin, J. P., Knapp, K. R., Olander, T. L., & Velden, C. S. (2020). Global increase in major tropical cyclone exceedance probability over the past four decades. PNAS, 117, 11975–11980.',
    'Emanuel, K. (2005). Increasing destructiveness of tropical cyclones over the past 30 years. Nature, 436, 686–688.',
    'Vecchi, G. A., & Soden, B. J. (2007). Effect of remote sea surface temperature change on tropical cyclone potential intensity. Nature, 450, 1066–1070.',
  ],
};
