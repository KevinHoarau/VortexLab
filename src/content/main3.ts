/** Main-path modules 3/3: eyewall replacement cycle, vertical shear, decay. */
import type { ModuleContent } from './types';

export const erc: ModuleContent = {
  id: 'erc',
  group: 'main',
  title: { fr: 'Cycle de remplacement du mur (ERC)', en: 'Eyewall replacement cycle (ERC)' },
  tagline: {
    fr: 'Mur concentrique externe, étranglement du mur interne, contraction — fluctuations d’intensité internes.',
    en: 'Concentric outer eyewall, inner-wall strangulation, contraction — internally driven intensity fluctuations.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Dans les cyclones intenses (majoritairement cat. ≥ 3), un second mur concentrique se forme vers 2–3 fois le rayon du premier (ici 2,6·RMW). En interceptant l’inflow de couche limite et son enthalpie, il « affame » le mur interne, qui s’effondre en quelques heures à un jour ; le mur externe se contracte ensuite et le cyclone ré-intensifie souvent — avec un RMW élargi, donc un champ de vents forts plus étendu (conséquence majeure pour les impacts). L’intensité chute typiquement de 10–20 kt au creux du cycle. Pilotez le cycle avec le slider du panneau : le double mur, la « moat » (douve subsidente) et le saut de RMW sont animés dans la scène et visibles sur le profil radial en coupe.',
        en: 'In intense cyclones (mostly cat. ≥ 3), a second concentric eyewall forms at 2–3 times the inner radius (here 2.6·RMW). By intercepting the boundary-layer inflow and its enthalpy it starves the inner wall, which collapses within hours to a day; the outer wall then contracts and the cyclone often re-intensifies — with a larger RMW, hence a broader damaging-wind field (a major impact consequence). Intensity typically dips 10–20 kt at the cycle minimum. Drive the cycle with the panel slider: the double wall, the subsident moat and the RMW jump are animated in the scene and visible in the cutaway radial profile.',
      },
    },
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'Phénoménologie bien documentée depuis Willoughby et al. (1982) ; l’imagerie micro-onde (37/85 GHz) rend le double anneau directement observable et l’ERC est intégré aux prévisions opérationnelles (modèle empirique M-PERC).',
        en: 'Phenomenology well documented since Willoughby et al. (1982); microwave imagery (37/85 GHz) makes the double ring directly observable and ERC is folded into operational forecasting (empirical M-PERC model).',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Lecture en vorticité potentielle : le mur interne est un anneau de PV élevée. Un anneau annulaire de PV est barotropiquement instable (instabilité de type Rayleigh sur ∂q/∂r changeant de signe) ; les ondes de vortex-Rossby qu’il supporte transportent la PV vers l’extérieur et peuvent organiser l’accumulation d’axisymétrisation au rayon du futur mur externe. La formation du mur secondaire mêle ainsi : accumulation de moment angulaire dans les bandes externes, rétroaction couche limite (convergence frictionnelle là où la vorticité s’accroît — mécanisme de Kepert), et blocage de l’alimentation en θe. La « moat » entre les deux murs est une zone de subsidence forcée et de déformation différentielle intense qui inhibe la convection (filamentation).',
        en: 'Potential-vorticity reading: the inner wall is an elevated-PV ring. An annular PV ring is barotropically unstable (Rayleigh-type instability where ∂q/∂r changes sign); the vortex-Rossby waves it supports flux PV outward and can organise axisymmetrisation at the radius of the future outer wall. Secondary-wall formation thus combines: angular-momentum accumulation in outer bands, boundary-layer feedback (frictional convergence where vorticity increases — Kepert mechanism), and interception of the θe supply. The moat between the walls is a zone of forced subsidence and intense differential strain that inhibits convection (filamentation).',
      },
    },
    {
      kind: 'text',
      body: {
        fr: 'Pendant la contraction, la conservation du moment angulaire absolu M = rv + fr²/2 explique la ré-intensification : les parcelles convergentes gagnent du vent tangentiel à mesure que r diminue, jusqu’à ce que la friction et le nouveau mur fixent l’équilibre. Dans l’application, l’intensité suit un creux sinusoïdal de 16 % au milieu du cycle et le RMW final vaut ~1,1 fois l’ancien rayon externe contracté — ordres de grandeur des composites observés.',
        en: 'During contraction, conservation of absolute angular momentum M = rv + fr²/2 explains re-intensification: converging parcels gain tangential wind as r decreases, until friction and the new wall set the equilibrium. In the app, intensity follows a 16 % sinusoidal dip at mid-cycle and the final RMW is ~1.1 times the contracted outer radius — magnitudes from observed composites.',
      },
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'Le déclencheur précis de la formation du mur secondaire (seuil de largeur de bande de pluie ? réservoir de PV externe ? forçage par le rayonnement ?) et la prévision déterministe du timing restent ouverts.',
        en: 'The precise trigger of secondary-wall formation (rainband-width threshold? outer PV reservoir? radiative forcing?) and deterministic timing prediction remain open.',
      },
    },
  ],
  refs: [
    'Willoughby, H. E., Clos, J. A., & Shoreibah, M. G. (1982). Concentric eye walls, secondary wind maxima, and the evolution of the hurricane vortex. J. Atmos. Sci., 39, 395–411.',
    'Schubert, W. H., et al. (1999). Polygonal eyewalls, asymmetric eye contraction, and potential vorticity mixing in hurricanes. J. Atmos. Sci., 56, 1197–1223.',
    'Kepert, J. D. (2013). How does the boundary layer contribute to eyewall replacement cycles? J. Atmos. Sci., 70, 2808–2830.',
    'Kossin, J. P., & Sitkowski, M. (2009). An objective model for identifying secondary eyewall formation in hurricanes. Mon. Wea. Rev., 137, 876–892.',
  ],
};

export const shear: ModuleContent = {
  id: 'shear',
  group: 'main',
  title: { fr: 'Cisaillement vertical', en: 'Vertical wind shear' },
  tagline: {
    fr: 'Inclinaison, ventilation, asymétrie downshear-left : l’adversaire n° 1 du vortex.',
    en: 'Tilt, ventilation, downshear-left asymmetry: the vortex’s enemy number one.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Le cisaillement du vent horizontal entre 850 et 200 hPa agit par trois canaux. (1) Inclinaison : il déplace le centre d’altitude par rapport au centre de surface ; le vortex résiste par sa raideur inertielle — l’inclinaison visible dans la scène décroît quand Vmax augmente (tilt ∝ shear/(1+V/18) dans notre paramétrisation). (2) Ventilation : l’air sec et à basse θe de l’environnement pénètre le cœur à mi-niveau, diluant l’anomalie chaude ; c’est le mécanisme quantifié par l’indice de Tang–Emanuel. (3) Asymétrisation : le forçage en nombre d’onde 1 concentre l’ascendance dans le quadrant downshear-left (HN ; downshear-right dans l’HS) — la scène module w d’un facteur (1 + a·cos(φ−φ_DSL)). Poussez le slider au-delà de ~15 m/s pour voir la structure se dégrader.',
        en: 'Horizontal wind shear between 850 and 200 hPa acts through three channels. (1) Tilt: it displaces the upper-level centre from the surface centre; the vortex resists via inertial stiffness — the tilt in the scene shrinks as Vmax grows (tilt ∝ shear/(1+V/18) in our parameterisation). (2) Ventilation: dry, low-θe environmental air intrudes at mid-levels, diluting the warm anomaly; this is what the Tang–Emanuel index quantifies. (3) Asymmetry: wavenumber-1 forcing concentrates ascent in the downshear-left quadrant (NH; downshear-right in the SH) — the scene modulates w by (1 + a·cos(φ−φ_DSL)). Push the slider past ~15 m/s and watch the structure degrade.',
      },
    },
    {
      kind: 'equation',
      latex: '\\vec{V}_{shear}=\\vec{V}_{200}-\\vec{V}_{850},\\qquad \\Lambda\\;=\\;\\frac{u_{shear}\\,\\Delta s_{mid}}{V_{pot}\\,\\Delta s_{surf}}',
      vars: [
        { sym: '\\Lambda', def: { fr: 'indice de ventilation (Tang & Emanuel 2010) ; Λ > Λc ⇒ pas d’équilibre intense', en: 'ventilation index (Tang & Emanuel 2010); Λ > Λc ⇒ no intense equilibrium' } },
        { sym: '\\Delta s_{mid}', def: { fr: 'déficit d’entropie humide à mi-troposphère', en: 'mid-tropospheric moist-entropy deficit' } },
      ],
    },
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'Seuils opérationnels : < 5 m/s très favorable ; 5–10 m/s neutre ; > 10 m/s défavorable à la genèse et à l’intensification. Ce sont des seuils statistiques, pas des constantes physiques : un vortex intense tolère mieux un cisaillement donné.',
        en: 'Operational thresholds: < 5 m/s highly favourable; 5–10 m/s neutral; > 10 m/s hostile to genesis and intensification. These are statistical, not physical constants: an intense vortex tolerates a given shear better.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Dynamique de l’inclinaison : un vortex incliné peut se réaligner par précession — le mode de tilt se comporte comme une onde de vortex-Rossby quasi-mode qui précesse cycloniquement et peut être amortie (réalignement) si le vortex est fort et le cisaillement modéré. Le paramètre pertinent est le rapport du temps de précession au temps d’advection différentielle. Réalignement précédant souvent l’intensification rapide : cf. module RI. La position downshear-left du maximum de pluie (HN) s’explique par l’équilibre entre l’advection azimutale de l’ascendance forcée downshear et le temps de développement convectif : le soulèvement mécanique naît downshear (le flux relatif monte la surface isentrope inclinée), la convection mûrit en dérivant cycloniquement d’un quadrant.',
        en: 'Tilt dynamics: a tilted vortex can realign through precession — the tilt mode behaves as a quasi-mode vortex-Rossby wave precessing cyclonically, damped (realignment) when the vortex is strong and shear moderate. The governing parameter is the ratio of precession time to differential-advection time. Realignment often precedes rapid intensification: see the RI module. The downshear-left rain maximum (NH) reflects the balance between azimuthal advection of the downshear-forced ascent and the convective development time: mechanical lifting is born downshear (storm-relative flow ascends the tilted isentropes), and convection matures while drifting one quadrant cyclonically.',
      },
    },
    {
      kind: 'note',
      tone: 'caution',
      body: {
        fr: 'La scène rend l’inclinaison comme une rotation rigide du cône du mur — visuellement fidèle au désalignement bas/haut, mais le vrai vortex s’incline différentiellement (le tilt croît avec l’altitude, ce que suit bien le champ de particules, advecté par le vent analytique dont le centre dérive avec z).',
        en: 'The scene renders tilt as a rigid lean of the eyewall cone — a faithful visual for low/high misalignment, though the real vortex tilts differentially (tilt grows with height, which the particle field does follow since its analytic wind centre drifts with z).',
      },
    },
  ],
  refs: [
    'Jones, S. C. (1995). The evolution of vortices in vertical shear. I: Initially barotropic vortices. Q. J. R. Meteorol. Soc., 121, 821–851.',
    'Tang, B., & Emanuel, K. (2010). Midlevel ventilation’s constraint on tropical cyclone intensity. J. Atmos. Sci., 67, 1817–1830.',
    'Reasor, P. D., Montgomery, M. T., & Grasso, L. D. (2004). A new look at the problem of tropical cyclones in vertical shear flow. J. Atmos. Sci., 61, 3–22.',
    'Corbosiero, K. L., & Molinari, J. (2002). The effects of vertical wind shear on the distribution of convection in tropical cyclones. Mon. Wea. Rev., 130, 2110–2123.',
  ],
};

export const decline: ModuleContent = {
  id: 'decline',
  group: 'main',
  title: { fr: 'Déclin', en: 'Decay' },
  tagline: {
    fr: 'Atterrissage, transition extratropicale, dissipation : trois fins pour un moteur thermique.',
    en: 'Landfall, extratropical transition, dissipation: three endings for a heat engine.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Atterrissage : couper la source d’enthalpie (flux latents ÷ ~10 sur terre) arrête le moteur de Carnot ; la friction accrue (z₀ passe de ~10⁻⁴ m sur mer à 0,1–1 m sur terre) détruit le vent de couche limite en heures. La décroissance suit une loi exponentielle V(t) = Vb + (RV₀−Vb)e^(−αt) avec e-pliage ~12 h (Kaplan & DeMaria) — mais les pluies restent dévastatrices longtemps après (le contenu en eau précipitable ne dépend pas du vent). Transition extratropicale (ET) : en migrant vers les moyennes latitudes, le cyclone rencontre baroclinicité et cisaillement ; le cœur chaud est remplacé par une structure frontale à cœur froid, le champ de vent s’étend et s’asymétrise (rayon de vent de force tempête ×2–3), le forçage devient baroclin (conversion d’énergie potentielle disponible). ~50 % des cyclones de l’Atlantique Nord subissent une ET. Basculez le mode de déclin dans le panneau et observez la déformation de la structure 3D en fin de timeline.',
        en: 'Landfall: cutting the enthalpy source (latent fluxes ÷ ~10 over land) stalls the Carnot engine; enhanced friction (z₀ jumps from ~10⁻⁴ m over sea to 0.1–1 m over land) destroys the boundary-layer wind within hours. Decay follows V(t) = Vb + (RV₀−Vb)e^(−αt) with ~12 h e-folding (Kaplan & DeMaria) — but rainfall stays devastating long after (precipitable water does not scale with wind). Extratropical transition (ET): moving poleward, the cyclone meets baroclinicity and shear; the warm core is replaced by a cold-core frontal structure, the wind field expands and asymmetrises (gale radius ×2–3), and the energetics turn baroclinic (available-potential-energy conversion). ~50 % of North Atlantic cyclones undergo ET. Switch the decay mode in the panel and watch the 3D structure deform at the end of the timeline.',
      },
    },
    {
      kind: 'list',
      items: [
        { fr: 'Atterrissage : Vmax ÷ 2 en ~12 h ; danger résiduel = pluies/inondations et tornades de bandes.', en: 'Landfall: Vmax ÷ 2 in ~12 h; residual danger = rain/floods and rainband tornadoes.' },
        { fr: 'ET : ré-intensification baroclinique possible (bombes extratropicales) — danger pour les latitudes moyennes maritimes.', en: 'ET: baroclinic re-intensification possible (extratropical bombs) — a maritime mid-latitude hazard.' },
        { fr: 'Dissipation en mer : passage sur SST froides ou cisaillement fort → spirale descendante WISHE inversée.', en: 'Open-ocean dissipation: cold SSTs or strong shear → the WISHE loop runs in reverse.' },
      ],
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'L’ET se diagnostique dans l’espace des phases de Hart (2003) : (B, −V_T^L, −V_T^U) — asymétrie thermique B, et vents thermiques bas/haut mesurant le caractère chaud/froid du cœur. Le cyclone tropical vit en (B≈0, cœur chaud profond) ; l’ET est le chemin vers (B>10, cœur froid). Dans notre paramétrisation, le mode ET augmente linéairement l’asymétrie (jusqu’à 0,95), gonfle le RMW (×2,6) et éteint le warm core — la trajectoire de Hart est qualitativement respectée. Sur terre, la théorie de couche limite prévoit aussi un phénomène contre-intuitif : les rafales peuvent augmenter transitoirement (mélange de quantité de mouvement depuis un jet de basse couche renforcé par la nouvelle rugosité) alors que le vent moyen s’effondre.',
        en: 'ET is diagnosed in Hart’s (2003) phase space: (B, −V_T^L, −V_T^U) — thermal asymmetry B and lower/upper thermal winds measuring warm- vs. cold-core character. A tropical cyclone lives at (B≈0, deep warm core); ET is the path toward (B>10, cold core). In our parameterisation, ET mode ramps asymmetry (to 0.95), inflates the RMW (×2.6) and kills the warm core — qualitatively tracing the Hart trajectory. Over land, boundary-layer theory also predicts a counter-intuitive effect: gusts can transiently increase (momentum mixing from a low-level jet enhanced by the new roughness) even as mean winds collapse.',
      },
    },
  ],
  refs: [
    'Kaplan, J., & DeMaria, M. (1995). A simple empirical model for predicting the decay of tropical cyclone winds after landfall. J. Appl. Meteor., 34, 2499–2512.',
    'Hart, R. E. (2003). A cyclone phase space derived from thermal wind and thermal asymmetry. Mon. Wea. Rev., 131, 585–616.',
    'Jones, S. C., et al. (2003). The extratropical transition of tropical cyclones. Wea. Forecasting, 18, 1052–1092.',
  ],
};
