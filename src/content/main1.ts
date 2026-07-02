/** Main-path modules 1/3: lifecycle overview, cyclogenesis, thermodynamic engine. */
import type { ModuleContent } from './types';

export const lifecycle: ModuleContent = {
  id: 'lifecycle',
  group: 'main',
  title: { fr: 'Vue d’ensemble — cycle de vie', en: 'Overview — life cycle' },
  tagline: {
    fr: 'La timeline maîtresse pilote la structure 3D : genèse → intensification → maturité → déclin.',
    en: 'The master timeline drives the 3D structure: genesis → intensification → mature → decay.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Le système représenté est un cyclone tropical idéalisé, axisymétrique au premier ordre, dont l’état est entièrement paramétré par la position sur la timeline et par cinq paramètres environnementaux (SST, cisaillement 850–200 hPa, latitude, Ck/CD, humidité de moyenne troposphère). Chaque module du parcours éclaire un mécanisme précis ; la scène 3D est le support commun.',
        en: 'The rendered system is an idealised, first-order axisymmetric tropical cyclone whose state is fully parameterised by the timeline position and five environmental parameters (SST, 850–200 hPa shear, latitude, Ck/CD, mid-level humidity). Each module of the path highlights one mechanism; the 3D scene is the shared canvas.',
      },
    },
    {
      kind: 'list',
      items: [
        {
          fr: 'Genèse (0–50 h) : une perturbation préexistante s’organise si les critères de Gray sont réunis.',
          en: 'Genesis (0–50 h): a pre-existing disturbance organises if Gray’s criteria are met.',
        },
        {
          fr: 'Intensification (50–145 h) : croissance quasi logistique vers l’intensité potentielle effective ; l’IR émerge si l’environnement est très favorable.',
          en: 'Intensification (50–145 h): quasi-logistic growth toward the effective potential intensity; RI emerges in highly favourable environments.',
        },
        {
          fr: 'Maturité (145–207 h) : quasi-équilibre proche de la MPI pénalisée ; fluctuations internes (ERC).',
          en: 'Mature (145–207 h): quasi-steady state near the penalised MPI; internal fluctuations (ERC).',
        },
        {
          fr: 'Déclin (207–288 h) : atterrissage (décroissance exponentielle) ou transition extratropicale (asymétrisation, expansion).',
          en: 'Decay (207–288 h): landfall (exponential decay) or extratropical transition (asymmetry, wind-field expansion).',
        },
      ],
    },
    {
      kind: 'note',
      tone: 'caution',
      body: {
        fr: 'Aucune équation pronostique n’est intégrée : la structure 3D compose des profils diagnostiques publiés (Holland 1980, équilibre du vent thermique, circulation secondaire cinématique). Les ordres de grandeur sont réalistes, la dynamique transitoire est schématique.',
        en: 'No prognostic equation is integrated: the 3D structure composes published diagnostic profiles (Holland 1980, thermal-wind balance, kinematic secondary circulation). Magnitudes are realistic; transient dynamics are schematic.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'La courbe d’intensité suit une relaxation logistique vers V_pot = MPI × f_shear × f_RH × f_lat, dans l’esprit des prédicteurs SHIPS (DeMaria) et du modèle FAST d’Emanuel. Le taux de croissance logistique croît avec la favorabilité de l’environnement — l’intensification rapide n’est pas imposée, elle émerge du couplage. Le déclin côtier suit la forme de Kaplan & DeMaria (1995) : V(t) = Vb + (RV₀ − Vb)e^{−αt}, avec un temps de e-pliage d’environ 12 h.',
        en: 'The intensity curve follows a logistic relaxation toward V_pot = MPI × f_shear × f_RH × f_lat, in the spirit of SHIPS predictors (DeMaria) and Emanuel’s FAST model. The logistic growth rate increases with environmental favourability — rapid intensification is not prescribed; it emerges from the coupling. Post-landfall decay follows Kaplan & DeMaria (1995): V(t) = Vb + (RV₀ − Vb)e^{−αt}, e-folding ≈ 12 h.',
      },
    },
    {
      kind: 'equation',
      latex: 'V(t)=\\frac{V_{pot}}{1+\\left(\\frac{V_{pot}}{V_0}-1\\right)e^{-kt}},\\qquad k = k(\\text{SST},\\,\\text{shear},\\,RH)',
      vars: [
        { sym: 'V_{pot}', def: { fr: 'intensité potentielle effective (MPI pénalisée)', en: 'effective potential intensity (penalised MPI)' } },
        { sym: 'k', def: { fr: 'taux logistique, croissant avec la favorabilité', en: 'logistic rate, increasing with favourability' } },
      ],
    },
  ],
  refs: [
    'Emanuel, K. (2018). 100 years of progress in tropical cyclone research. Meteor. Monogr., 59, AMS.',
    'Kaplan, J., & DeMaria, M. (1995). A simple empirical model for predicting the decay of tropical cyclone winds after landfall. J. Appl. Meteor., 34, 2499–2512.',
    'DeMaria, M., & Kaplan, J. (1994). A Statistical Hurricane Intensity Prediction Scheme (SHIPS). Wea. Forecasting, 9, 209–220.',
  ],
};

export const genesis: ModuleContent = {
  id: 'genesis',
  group: 'main',
  title: { fr: 'Cyclogénèse', en: 'Cyclogenesis' },
  tagline: {
    fr: 'Critères de Gray revisités : conditions nécessaires vs. déclencheurs.',
    en: 'Gray’s criteria revisited: necessary conditions vs. triggers.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'La cyclogénèse tropicale exige la coïncidence de six ingrédients (Gray 1968, 1979). Quatre sont thermodynamiques/dynamiques de grande échelle — conditions nécessaires mais non suffisantes ; ils définissent un potentiel. Les déclencheurs sont les perturbations préexistantes qui convertissent ce potentiel : ondes d’est africaines, pulsations de la MJO, cisaillements de la ZCIT. La majorité des perturbations candidates (~90 % dans l’Atlantique) ne deviennent jamais des cyclones : le taux d’échec est la norme.',
        en: 'Tropical cyclogenesis requires six coincident ingredients (Gray 1968, 1979). Four are large-scale thermodynamic/dynamic necessary — but not sufficient — conditions; they define a potential. Triggers are the pre-existing disturbances that convert it: African easterly waves, MJO pulses, ITCZ breakdowns. Most candidate disturbances (~90 % in the Atlantic) never become cyclones: failure is the norm.',
      },
    },
    {
      kind: 'list',
      items: [
        { fr: 'SST ≥ 26,5 °C ET contenu thermique océanique (OHC) suffisant sur ~50 m — le réservoir d’enthalpie.', en: 'SST ≥ 26.5 °C AND sufficient upper-ocean heat content (OHC) over ~50 m — the enthalpy reservoir.' },
        { fr: 'Cisaillement vertical 850–200 hPa < ~10 m/s — sinon ventilation du cœur naissant.', en: '850–200 hPa vertical shear < ~10 m/s — otherwise the nascent core is ventilated.' },
        { fr: 'Humidité de moyenne troposphère élevée — l’air sec avorte les tours convectives (downdrafts de basse θe).', en: 'High mid-tropospheric humidity — dry air aborts convective towers (low-θe downdrafts).' },
        { fr: 'Vorticité relative de basse couche préexistante — germe de la concentration du moment angulaire.', en: 'Pre-existing low-level relative vorticity — the seed for angular-momentum concentration.' },
        { fr: '|latitude| ≳ 5° : f non négligeable pour organiser la convergence en rotation.', en: '|latitude| ≳ 5°: non-negligible f to organise convergence into rotation.' },
        { fr: 'Perturbation initiale (onde d’est, MJO, ZCIT) — le déclencheur.', en: 'Initial disturbance (easterly wave, MJO, ITCZ) — the trigger.' },
      ],
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'Le chemin exact perturbation → vortex auto-entretenu (rôle des vortex convectifs de méso-échelle, « pouch » protégé de l’onde, transition bottom-up vs. top-down) reste un front de recherche actif (Montgomery & Smith 2014 ; hypothèse du marsupial, Dunkerton et al. 2009).',
        en: 'The precise path from disturbance to self-sustaining vortex (role of mesoscale convective vortices, the protected wave “pouch”, bottom-up vs. top-down pathways) remains an active research front (Montgomery & Smith 2014; marsupial paradigm, Dunkerton et al. 2009).',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Le seuil de 26,5 °C n’est pas une constante physique universelle : il encode, dans le climat actuel, la condition d’instabilité conditionnelle profonde vis-à-vis du profil tropical moyen (lui-même arrimé à la SST tropicale moyenne). Dans un climat plus chaud, le seuil se déplace. C’est pourquoi les indices de genèse modernes (GPI d’Emanuel & Nolan) remplacent la SST par l’intensité potentielle et l’entropie relative :',
        en: 'The 26.5 °C threshold is not a universal physical constant: it encodes, in the current climate, deep conditional instability relative to the mean tropical sounding (itself tied to mean tropical SST). In a warmer climate the threshold shifts. Modern genesis indices (Emanuel & Nolan’s GPI) therefore replace SST by potential intensity and a relative-entropy deficit:',
      },
    },
    {
      kind: 'equation',
      latex: '\\mathrm{GPI}=\\left|10^{5}\\eta\\right|^{3/2}\\left(\\frac{RH}{50}\\right)^{3}\\left(\\frac{V_{pot}}{70}\\right)^{3}\\left(1+0.1\\,V_{shear}\\right)^{-2}',
      vars: [
        { sym: '\\eta', def: { fr: 'vorticité absolue à 850 hPa (s⁻¹)', en: 'absolute vorticity at 850 hPa (s⁻¹)' } },
        { sym: 'RH', def: { fr: 'humidité relative à 600 hPa (%)', en: 'relative humidity at 600 hPa (%)' } },
        { sym: 'V_{pot}', def: { fr: 'intensité potentielle (m/s)', en: 'potential intensity (m/s)' } },
        { sym: 'V_{shear}', def: { fr: 'cisaillement 850–200 hPa (m/s)', en: '850–200 hPa shear (m/s)' } },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'Dynamiquement, la genèse est une compétition de temps caractéristiques : le chauffage convectif doit projeter son influence sur un vortex de basse couche plus vite que l’advection d’air sec et le cisaillement ne détruisent la colonne saturée. Le critère |lat| ≳ 5° vient du rayon de déformation de Rossby L_R = NH/f : pour f → 0, L_R diverge et le chauffage se disperse en ondes de gravité au lieu de s’accumuler localement (voir module Dynamique). Des genèses quasi équatoriales (< 3°, p. ex. Vamei 2001) existent mais requièrent une vorticité de fond exceptionnelle.',
        en: 'Dynamically, genesis is a race of timescales: convective heating must project onto a low-level vortex faster than dry-air advection and shear destroy the saturated column. The |lat| ≳ 5° criterion stems from the Rossby deformation radius L_R = NH/f: as f → 0, L_R diverges and heating is radiated away as gravity waves instead of accumulating locally (see Dynamics module). Near-equatorial geneses (< 3°, e.g. Vamei 2001) exist but require exceptional background vorticity.',
      },
    },
  ],
  refs: [
    'Gray, W. M. (1968). Global view of the origin of tropical disturbances and storms. Mon. Wea. Rev., 96, 669–700.',
    'Emanuel, K., & Nolan, D. S. (2004). Tropical cyclone activity and the global climate system. 26th Conf. Hurr. Trop. Meteor., AMS.',
    'Dunkerton, T. J., Montgomery, M. T., & Wang, Z. (2009). Tropical cyclogenesis in a tropical wave critical layer. Atmos. Chem. Phys., 9, 5587–5646.',
    'Montgomery, M. T., & Smith, R. K. (2014). Paradigms for tropical cyclone intensification. Aust. Meteor. Oceanogr. J., 64, 37–66.',
  ],
};

export const thermo: ModuleContent = {
  id: 'thermo',
  group: 'main',
  title: { fr: 'Moteur thermodynamique', en: 'Thermodynamic engine' },
  tagline: {
    fr: 'Machine de Carnot d’Emanuel, WISHE, et intensité potentielle maximale (MPI).',
    en: 'Emanuel’s Carnot machine, WISHE, and maximum potential intensity (MPI).',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Le cyclone mature est une machine thermique entre une source chaude — l’océan à Ts ≈ 300 K — et un puits froid — la basse stratosphère à T₀ ≈ 200 K. Le cycle idéalisé (Emanuel 1986) comporte quatre branches : (1) expansion isotherme dans la couche limite d’inflow, où l’air gagne de l’enthalpie (flux latent + sensible) à Ts quasi constante tout en perdant de la pression ; (2) détente adiabatique saturée dans le mur de l’œil le long des surfaces de moment angulaire ; (3) rejet isotherme (radiatif) de chaleur près de T₀ dans l’outflow ; (4) compression adiabatique en subsidence lointaine. Le travail extrait est dissipé par friction dans la couche limite — d’où l’équilibre production/dissipation qui fixe l’intensité.',
        en: 'The mature cyclone is a heat engine between a warm source — the ocean at Ts ≈ 300 K — and a cold sink — the lower stratosphere at T₀ ≈ 200 K. The idealised cycle (Emanuel 1986) has four legs: (1) isothermal expansion in the inflow boundary layer, where air gains enthalpy (latent + sensible fluxes) at near-constant Ts while losing pressure; (2) saturated adiabatic expansion up the eyewall along angular-momentum surfaces; (3) isothermal (radiative) heat rejection near T₀ in the outflow; (4) adiabatic compression in distant subsidence. The extracted work is dissipated by boundary-layer friction — the production/dissipation balance sets the intensity.',
      },
    },
    {
      kind: 'equation',
      latex: 'V_{max}^{2}\\;\\approx\\;\\frac{C_k}{C_D}\\,\\frac{T_s-T_0}{T_0}\\,\\left(k_s^{*}-k_b\\right)',
      vars: [
        { sym: 'C_k,\\;C_D', def: { fr: 'coefficients d’échange d’enthalpie et de quantité de mouvement', en: 'enthalpy and momentum exchange coefficients' } },
        { sym: 'T_s,\\;T_0', def: { fr: 'température de surface de la mer et température de l’outflow (K)', en: 'sea-surface and outflow temperatures (K)' } },
        { sym: 'k_s^{*}', def: { fr: 'enthalpie saturante à la surface océanique, cpT + Lv q*(Ts, ps)', en: 'saturation enthalpy at the ocean surface, cpT + Lv q*(Ts, ps)' } },
        { sym: 'k_b', def: { fr: 'enthalpie de l’air de couche limite ambiant (HR ≈ 80 %)', en: 'ambient boundary-layer air enthalpy (RH ≈ 80 %)' } },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'WISHE (Wind-Induced Surface Heat Exchange) est la rétroaction positive qui alimente le cycle : les flux de surface croissent avec le vent (F ≈ ρ Ck |V| Δk), le vent croît avec le chauffage du cœur — boucle fermée. Le cyclone n’a pas besoin de CAPE ambiante : il crée son propre déséquilibre en abaissant la pression de surface (q* augmente quand p diminue à T fixée).',
        en: 'WISHE (Wind-Induced Surface Heat Exchange) is the positive feedback that feeds the cycle: surface fluxes grow with wind speed (F ≈ ρ Ck |V| Δk), and the wind grows with core heating — a closed loop. The cyclone needs no ambient CAPE: it generates its own disequilibrium by lowering surface pressure (q* rises as p falls at fixed T).',
      },
    },
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'Avec Ts = 302 K, T₀ = 200 K, Ck/CD = 0,9 et HR = 80 %, la formule donne Vmax ≈ 85–95 m/s — l’ordre de grandeur des cyclones les plus intenses observés (Patricia 2015 : 96 m/s). La théorie MPI est le cadre consensuel de l’intensité limite.',
        en: 'With Ts = 302 K, T₀ = 200 K, Ck/CD = 0.9 and RH = 80 %, the formula yields Vmax ≈ 85–95 m/s — the magnitude of the most intense observed cyclones (Patricia 2015: 96 m/s). MPI theory is the consensus framework for the intensity ceiling.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Esquisse de dérivation. À l’état stationnaire, la production d’énergie mécanique par le cycle égale la dissipation frictionnelle, concentrée dans la couche limite au rayon du vent maximal. Production ≈ ε · (flux d’enthalpie) = [(Ts−T₀)/Ts] · ρ Ck V (k*s − kb) ; dissipation = ρ CD V³. L’égalité donne V² = (Ck/CD) [(Ts−T₀)/Ts] Δk. Bister & Emanuel (1998) montrent que le chauffage dissipatif (la friction restitue son travail en chaleur à Ts, recyclée par le cycle) remplace Ts par T₀ au dénominateur — gain ≈ Ts/T₀ ≈ 1,5 sur V².',
        en: 'Derivation sketch. At steady state, mechanical-energy production by the cycle equals frictional dissipation, concentrated in the boundary layer at the radius of maximum wind. Production ≈ ε · (enthalpy flux) = [(Ts−T₀)/Ts] · ρ Ck V (k*s − kb); dissipation = ρ CD V³. Equating gives V² = (Ck/CD) [(Ts−T₀)/Ts] Δk. Bister & Emanuel (1998) show that dissipative heating (friction returns its work as heat at Ts, recycled by the engine) replaces Ts by T₀ in the denominator — a ≈ Ts/T₀ ≈ 1.5 gain on V².',
      },
    },
    {
      kind: 'equation',
      latex: '\\underbrace{\\rho\\,C_D\\,V^{3}}_{\\text{dissipation}}\\;=\\;\\underbrace{\\frac{T_s-T_0}{T_0}\\,\\rho\\,C_k\\,V\\,(k_s^{*}-k_b)}_{\\text{production (+ chauffage dissipatif)}}',
    },
    {
      kind: 'text',
      body: {
        fr: 'Hypothèses et limites de validité : (i) équilibre stationnaire, axisymétrique, du vent de gradient et hydrostatique ; (ii) neutralité humide oblique — l’ascension du mur suit exactement les surfaces de moment angulaire M, saturées (θe conservée) ; (iii) dissipation confinée à la couche de surface, outflow à température unique T₀ ; (iv) océan non réactif — le refroidissement de sillage (cold wake) peut retrancher 10–20 m/s en pratique (module Océan) ; (v) fermeture sur l’environnement : kb évalué à la pression ambiante — l’évaluer à la pression du mur ajoute une rétroaction pression-humidité (~+10–20 %). Le rapport Ck/CD est la plus grande incertitude quantitative : les mesures (CBLAST ; Emanuel 1995) l’encadrent entre ~0,5 et 1,2 aux vents forts, CD saturant (voire décroissant) au-delà de 30 m/s — embruns et écume modifient la surface. La MPI n’est ni un prédicteur d’intensité réelle (la plupart des cyclones restent sous 60 % de leur MPI), ni une borne stricte : des dépassements transitoires (« superintensité ») sont simulés et observés, attribués à la CAPE de l’œil et aux vents supergradients de couche limite (Persing & Montgomery 2003, Bryan & Rotunno 2009).',
        en: 'Hypotheses and validity limits: (i) steady, axisymmetric, gradient-wind and hydrostatic balance; (ii) slantwise moist neutrality — eyewall ascent follows saturated angular-momentum (M) surfaces exactly (θe conserved); (iii) dissipation confined to the surface layer, single outflow temperature T₀; (iv) non-interactive ocean — the cold wake can shave 10–20 m/s in practice (Ocean module); (v) environmental closure: kb taken at ambient pressure — evaluating it at eyewall pressure adds a pressure–humidity feedback (~+10–20 %). The Ck/CD ratio is the largest quantitative uncertainty: field data (CBLAST; Emanuel 1995) bracket it between ~0.5 and 1.2 at high winds, with CD levelling off (or decreasing) beyond 30 m/s — spray and foam alter the interface. MPI is neither a predictor of actual intensity (most cyclones stay below 60 % of it) nor a strict bound: transient exceedance (“superintensity”) is simulated and observed, attributed to eye CAPE and supergradient boundary-layer winds (Persing & Montgomery 2003, Bryan & Rotunno 2009).',
      },
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'Le comportement de CD et Ck au-delà de 50 m/s (rôle des embruns, de l’écume, de l’état de mer) et l’ampleur réelle de la superintensité restent des fronts de recherche ouverts.',
        en: 'The behaviour of CD and Ck beyond 50 m/s (spray, foam, sea state) and the true magnitude of superintensity remain open research fronts.',
      },
    },
  ],
  refs: [
    'Emanuel, K. A. (1986). An air–sea interaction theory for tropical cyclones. Part I: Steady-state maintenance. J. Atmos. Sci., 43, 585–605.',
    'Emanuel, K. A. (1995). Sensitivity of tropical cyclones to surface exchange coefficients… J. Atmos. Sci., 52, 3969–3976.',
    'Bister, M., & Emanuel, K. A. (1998). Dissipative heating and hurricane intensity. Meteor. Atmos. Phys., 65, 233–240.',
    'Bryan, G. H., & Rotunno, R. (2009). The maximum intensity of tropical cyclones in axisymmetric numerical model simulations. Mon. Wea. Rev., 137, 1770–1789.',
  ],
};
