/** Cross-cutting modules 1/2: large-scale environment, ocean interaction, impacts. */
import type { ModuleContent } from './types';

export const environment: ModuleContent = {
  id: 'environment',
  group: 'transverse',
  title: { fr: 'Environnement de grande échelle', en: 'Large-scale environment' },
  tagline: {
    fr: 'Steering flow, effet bêta, ENSO/MJO, et spécificités des bassins — dont le Sud-Ouest de l’océan Indien.',
    en: 'Steering flow, beta drift, ENSO/MJO, and basin specificities — including the South-West Indian Ocean.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Trajectoire : au premier ordre, le cyclone est advecté par le courant directeur — le vent moyen pondéré sur la couche 850–300 hPa (~5–8 m/s typiques). S’y ajoute la dérive bêta : l’advection de vorticité planétaire par la circulation du vortex crée deux gyres (« beta gyres ») qui propulsent le système vers le pôle et l’ouest à ~1–3 m/s — vers le NO dans l’hémisphère nord, vers le SO dans l’hémisphère sud. C’est pourquoi les trajectoires paraboliques (ouest puis recourbure vers le pôle et l’est) sont l’archétype de tous les bassins.',
        en: 'Track: to first order the cyclone is advected by the steering flow — the 850–300 hPa mass-weighted mean wind (typically 5–8 m/s). Added to it is beta drift: advection of planetary vorticity by the vortex circulation creates two “beta gyres” that propel the system poleward and westward at ~1–3 m/s — NW in the Northern Hemisphere, SW in the Southern Hemisphere. Hence the archetypal parabolic tracks (westward, then poleward-eastward recurvature) in every basin.',
      },
    },
    {
      kind: 'equation',
      latex: '\\vec{c}\\;\\approx\\;\\vec{V}_{850-300}\\;+\\;\\vec{c}_{\\beta},\\qquad |\\vec{c}_{\\beta}|\\sim 1\\text{–}3\\ \\mathrm{m/s},\\qquad \\beta=\\frac{2\\Omega\\cos\\varphi}{a}',
      vars: [
        { sym: '\\vec{c}', def: { fr: 'vitesse de déplacement du centre', en: 'centre translation velocity' } },
        { sym: '\\vec{c}_{\\beta}', def: { fr: 'dérive bêta, orientée pôle-ouest', en: 'beta drift, directed poleward-westward' } },
      ],
    },
    {
      kind: 'list',
      items: [
        { fr: 'ENSO : El Niño cisaille l’Atlantique (activité ↓) et décale le Pacifique ; La Niña fait l’inverse.', en: 'ENSO: El Niño shears the Atlantic (activity ↓) and shifts the Pacific; La Niña does the opposite.' },
        { fr: 'MJO : la phase convective active (~30–60 jours) module la genèse d’un facteur 2–4 à l’échelle du bassin.', en: 'MJO: the active convective phase (~30–60 days) modulates genesis by a factor 2–4 basin-wide.' },
        { fr: 'Ondes tropicales : ~85 % des cyclones majeurs atlantiques naissent d’ondes d’est africaines.', en: 'Tropical waves: ~85 % of Atlantic major hurricanes originate from African easterly waves.' },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'Sud-Ouest de l’océan Indien (bassin de La Réunion, responsabilité CMRS Météo-France) : saison novembre–avril (pic janvier–mars), ~9–10 systèmes baptisés/an. Genèse modulée par la MJO et le dipôle de l’océan Indien (IOD+ : genèse décalée à l’ouest) ; trajectoires typiques E→O puis recourbure SO/S vers Madagascar, les Mascareignes ou le canal du Mozambique. Rotation horaire (HS) : la scène 3D le respecte quand la latitude est négative — c’est le réglage par défaut (15° S).',
        en: 'South-West Indian Ocean (La Réunion basin, RSMC Météo-France responsibility): November–April season (January–March peak), ~9–10 named systems/yr. Genesis modulated by the MJO and the Indian Ocean Dipole (IOD+: genesis shifted west); typical E→W tracks recurving SW/S toward Madagascar, the Mascarenes or the Mozambique Channel. Clockwise rotation (SH): the 3D scene honours it when latitude is negative — the default setting (15° S).',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'La dérive bêta se dérive de l’équation barotrope de vorticité : ∂ζ/∂t + J(ψ, ζ+βy) = 0. Le vortex advecte βy ; il en résulte un dipôle de vorticité (gyres) d’échelle ~500–1000 km dont le flux mutuel au centre est orienté pôle-ouest, avec |c_β| ∝ β^(1/2)·V·R (dépendance à la taille : les gros systèmes dérivent plus). Les interactions plus fines — flux d’environnement asymétriques, interaction avec les thalwegs d’altitude (« trough interaction », qui peut au choix ventiler ou fournir un forçage d’outflow favorable) — dominent les erreurs de trajectoire modernes au-delà de 72 h.',
        en: 'Beta drift follows from the barotropic vorticity equation: ∂ζ/∂t + J(ψ, ζ+βy) = 0. The vortex advects βy; the result is a vorticity dipole (gyres) of ~500–1000 km scale whose mutual flow at the centre points poleward-westward, with |c_β| ∝ β^(1/2)·V·R (size dependence: larger systems drift faster). Finer interactions — asymmetric environmental flow, upper-trough interaction (which can either ventilate or supply favourable outflow forcing) — dominate modern track errors beyond 72 h.',
      },
    },
  ],
  refs: [
    'Holland, G. J. (1983). Tropical cyclone motion: environmental interaction plus a beta effect. J. Atmos. Sci., 40, 328–342.',
    'Chan, J. C. L. (2005). The physics of tropical cyclone motion. Annu. Rev. Fluid Mech., 37, 99–128.',
    'Camargo, S. J., et al. (2009). Diagnosis of the MJO modulation of tropical cyclogenesis using an empirical index. J. Atmos. Sci., 66, 3061–3074.',
    'Leroux, M.-D., et al. (2018). Recent advances in research and forecasting of tropical cyclone track, intensity and structure at landfall in the South-West Indian Ocean. Trop. Cyclone Res. Rev., 7, 85–105.',
  ],
};

export const ocean: ModuleContent = {
  id: 'ocean',
  group: 'transverse',
  title: { fr: 'Interaction océanique', en: 'Ocean interaction' },
  tagline: {
    fr: 'Cold wake, OHC et thermocline : l’océan, réservoir ET frein du cyclone.',
    en: 'Cold wake, OHC and the thermocline: the ocean as both fuel tank and brake.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Le cyclone puise ~10¹² W dans l’océan, mais son propre vent brasse la couche mélangée : le cisaillement du courant induit (nombre de Richardson < 0,25) entraîne l’eau froide de la thermocline vers la surface. Résultat : un sillage froid (« cold wake ») de −1 à −6 °C, décalé à droite de la trajectoire dans l’HN (à gauche dans l’HS) par la résonance inertielle entre le vent tournant et les courants. Ce refroidissement sous le cœur (−1 à −2 °C typiques) réduit le déséquilibre d’enthalpie k*s − kb : c’est LA rétroaction négative qui maintient la plupart des cyclones sous leur MPI. La profondeur de la couche chaude — mesurée par l’OHC (chaleur intégrée au-dessus de l’isotherme 26 °C) — décide de l’ampleur du frein : au-dessus des tourbillons chauds (OHC > 90 kJ/cm²), le refroidissement s’effondre et l’IR devient probable (Opal 1995, Katrina/Rita 2005 au-dessus du Loop Current).',
        en: 'A cyclone draws ~10¹² W from the ocean, but its own wind stirs the mixed layer: shear of the wind-driven current (Richardson number < 0.25) entrains cold thermocline water to the surface. The result is a cold wake of −1 to −6 °C, shifted right of track in the NH (left in the SH) by inertial resonance between the rotating wind and the currents. This under-core cooling (−1 to −2 °C typical) cuts the enthalpy disequilibrium k*s − kb: it is THE negative feedback keeping most cyclones below their MPI. The warm-layer depth — measured by OHC (heat integrated above the 26 °C isotherm) — sets the brake’s strength: over warm eddies (OHC > 90 kJ/cm²) cooling collapses and RI becomes likely (Opal 1995, Katrina/Rita 2005 over the Loop Current).',
      },
    },
    {
      kind: 'equation',
      latex: '\\mathrm{OHC}=\\rho_{w}c_{p,w}\\int_{z_{26}}^{0}\\left[T(z)-26\\,^{\\circ}\\mathrm{C}\\right]dz\\qquad(\\mathrm{kJ\\,cm^{-2}})',
      vars: [
        { sym: 'z_{26}', def: { fr: 'profondeur de l’isotherme 26 °C', en: 'depth of the 26 °C isotherm' } },
        { sym: '\\rho_w c_{p,w}', def: { fr: '≈ 4,1 MJ m⁻³ K⁻¹ pour l’eau de mer', en: '≈ 4.1 MJ m⁻³ K⁻¹ for seawater' } },
      ],
    },
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'Auto-limitation robuste : les cyclones lents sur thermocline peu profonde peuvent perdre 20–30 kt d’intensité potentielle par leur propre sillage. La vitesse de translation est un paramètre clé : un système rapide « fuit » son refroidissement.',
        en: 'Robust self-limitation: slow-moving cyclones over a shallow thermocline can lose 20–30 kt of potential intensity to their own wake. Translation speed is key: a fast mover outruns its cooling.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Bilan du refroidissement : ~85 % du cold wake provient de l’entraînement mécanique (approfondissement de la couche mélangée h selon un critère de Richardson global Ri_b = g′h/ΔU² ; l’énergie cinétique injectée u*³ sert à soulever l’eau froide), ~15 % seulement du flux d’enthalpie vers l’atmosphère. Le décalage du sillage vient de la rotation des vents : à droite de la trajectoire (HN), le vecteur vent tourne anticycloniquement dans le temps, en phase avec l’oscillation inertielle des courants (période 2π/f ≈ 40 h à 17°) → résonance et cisaillement maximal. Couplage prédictif : les modèles opérationnels (HWRF/HAFS, ARPEGE couplé) intègrent un océan 1D–3D ; la paramétrisation la plus simple (Schade & Emanuel 1999) réduit la MPI par un facteur fonction de h, ΔT thermocline et vitesse de translation.',
        en: 'Cooling budget: ~85 % of the cold wake comes from mechanical entrainment (mixed-layer deepening h under a bulk Richardson criterion Ri_b = g′h/ΔU²; injected kinetic energy u*³ lifts cold water), only ~15 % from the enthalpy flux to the atmosphere. The wake offset stems from wind rotation: right of track (NH) the wind vector rotates anticyclonically in time, in phase with the inertial oscillation of currents (period 2π/f ≈ 40 h at 17°) → resonance and maximal shear. Predictive coupling: operational models (HWRF/HAFS, coupled ARPEGE) embed 1D–3D oceans; the simplest parameterisation (Schade & Emanuel 1999) reduces MPI by a factor depending on h, thermocline ΔT and translation speed.',
      },
    },
  ],
  refs: [
    'Price, J. F. (1981). Upper ocean response to a hurricane. J. Phys. Oceanogr., 11, 153–175.',
    'Schade, L. R., & Emanuel, K. A. (1999). The ocean’s effect on the intensity of tropical cyclones. J. Atmos. Sci., 56, 642–651.',
    'Shay, L. K., Goni, G. J., & Black, P. G. (2000). Effects of a warm oceanic feature on Hurricane Opal. Mon. Wea. Rev., 128, 1366–1383.',
  ],
};

export const impacts: ModuleContent = {
  id: 'impacts',
  group: 'transverse',
  title: { fr: 'Impacts', en: 'Impacts' },
  tagline: {
    fr: 'Surcote, vents, pluies, houle — et la vulnérabilité particulière des îles.',
    en: 'Storm surge, winds, rainfall, swell — and the specific vulnerability of islands.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Onde de tempête : élévation du niveau de la mer = surcote atmosphérique (baromètre inverse : +1 cm/hPa de chute, soit ~0,7 m pour un cyclone intense) + surcote de vent (dominante : le stress τ = ρa CD V² empile l’eau contre la côte, ∝ V²/h — explosive sur plateau continental peu profond) + déferlement des vagues (wave setup, 0,5–1,5 m) + marée. Facteurs aggravants : bathymétrie douce, baie concave, angle d’approche perpendiculaire, grande taille du champ de vent (d’où l’importance de l’ERC et de la taille, pas seulement de la catégorie). Vents : dégâts ∝ V² (pression dynamique) à V³ (puissance dissipée) ; rafales ×1,3–1,5 sur terre. Pluies : un système lent peut déverser > 1 000 mm (Harvey 2017 : 1 539 mm) ; dans les reliefs insulaires, forçage orographique — Réunion détient les records mondiaux de pluie de 12 h à 15 jours (Hyacinthe 1980 : 6 083 mm en 15 j). Houle cyclonique : se propage à des milliers de km, précède le système de 2–3 jours.',
        en: 'Storm surge: sea-level rise = atmospheric surge (inverse barometer: +1 cm/hPa of pressure drop, ~0.7 m for an intense cyclone) + wind surge (dominant: stress τ = ρa CD V² piles water against the coast, ∝ V²/h — explosive over shallow shelves) + wave setup (0.5–1.5 m) + tide. Aggravating factors: gentle bathymetry, concave bays, shore-normal approach, large wind field (hence ERC and size matter, not just category). Winds: damage scales as V² (dynamic pressure) to V³ (dissipated power); gusts ×1.3–1.5 over land. Rainfall: a slow system can dump > 1,000 mm (Harvey 2017: 1,539 mm); over island orography, forced ascent — Réunion holds the world rainfall records from 12 h to 15 days (Hyacinthe 1980: 6,083 mm in 15 days). Cyclone swell: propagates thousands of km, arriving 2–3 days ahead of the system.',
      },
    },
    {
      kind: 'equation',
      latex: '\\eta_{surge}\\;\\sim\\;\\underbrace{\\frac{\\Delta p}{\\rho_w g}}_{\\text{baromètre inverse}}\\;+\\;\\underbrace{\\int \\frac{\\tau_{wind}}{\\rho_w g\\,h(x)}\\,dx}_{\\text{empilement par le vent}}\\;+\\;\\eta_{waves}+\\eta_{tide}',
      vars: [
        { sym: 'h(x)', def: { fr: 'profondeur locale — le terme de vent diverge quand h → 0', en: 'local depth — the wind term blows up as h → 0' } },
        { sym: '\\tau_{wind}', def: { fr: 'stress de surface ρa CD V²', en: 'surface stress ρa CD V²' } },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'Vulnérabilité insulaire : exposition totale du territoire (pas d’arrière-pays), infrastructures critiques littorales, isolement logistique post-impact, et cumul des aléas (vent + surcote + crues éclair + glissements de terrain sur les pentes volcaniques). Pour les petites îles, un seul passage peut affecter 100 % du PIB (Dominique/Maria 2017 : dégâts ≈ 225 % du PIB).',
        en: 'Island vulnerability: total territorial exposure (no hinterland), coastal critical infrastructure, post-impact logistical isolation, and compounding hazards (wind + surge + flash floods + landslides on volcanic slopes). For small islands a single hit can affect 100 % of GDP (Dominica/Maria 2017: damage ≈ 225 % of GDP).',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'La surcote se modélise par les équations en eau peu profonde forcées par le stress de vent et la pression ; l’équilibre stationnaire trans-plateau donne ∂η/∂x ≈ τ/(ρw g h) : sur 100 km de plateau à h = 20 m avec V = 50 m/s, η ≈ 4–5 m — l’ordre de grandeur de Katrina (8,5 m, plateau très étendu) s’explique par h faible sur une grande distance. La dépendance en 1/h est le message central : la même tempête produit 1 m sur une côte à tombant abrupt (Réunion) et 6 m sur un plateau (golfe du Bengale, golfe du Mexique). Sur les côtes à récif frangeant, le wave setup domine souvent la surcote de vent.',
        en: 'Surge is modelled by shallow-water equations forced by wind stress and pressure; the steady cross-shelf balance gives ∂η/∂x ≈ τ/(ρw g h): over a 100-km shelf at h = 20 m with V = 50 m/s, η ≈ 4–5 m — Katrina’s 8.5 m (very wide shelf) follows from small h over a long fetch. The 1/h dependence is the central message: the same storm yields 1 m on a steep-drop coast (Réunion) and 6 m on a shelf (Bay of Bengal, Gulf of Mexico). On fringing-reef coasts, wave setup often dominates the wind surge.',
      },
    },
  ],
  refs: [
    'Resio, D. T., & Westerink, J. J. (2008). Modeling the physics of storm surges. Phys. Today, 61(9), 33–38.',
    'Emanuel, K. (2005). Increasing destructiveness of tropical cyclones over the past 30 years. Nature, 436, 686–688.',
    'Barthe, C., et al. (2021). Impact of tropical cyclones on Réunion Island (examples and climatology). — Météo-France / LACy documentation.',
  ],
};
