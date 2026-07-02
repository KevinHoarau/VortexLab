/** Main-path modules 2/3: dynamics & balances, convection, rapid intensification. */
import type { ModuleContent } from './types';

export const dynamics: ModuleContent = {
  id: 'dynamics',
  group: 'main',
  title: { fr: 'Structure et équilibres dynamiques', en: 'Structure and dynamical balances' },
  tagline: {
    fr: 'Vent de gradient, vent thermique, circulation secondaire, tour de PV et rayon de déformation.',
    en: 'Gradient wind, thermal wind, secondary circulation, PV tower and deformation radius.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Au-dessus de la couche limite, le vent tangentiel est en équilibre du vent de gradient : la force de pression centripète équilibre la somme des accélérations centrifuge et de Coriolis. Près du cœur (nombre de Rossby Ro = V/fr ≫ 1, typiquement 20–100), le terme centrifuge domine — régime cyclostrophique ; à grand rayon (Ro ≲ 1), on retrouve le régime géostrophique.',
        en: 'Above the boundary layer the tangential wind is in gradient-wind balance: the inward pressure-gradient force balances centrifugal plus Coriolis accelerations. Near the core (Rossby number Ro = V/fr ≫ 1, typically 20–100) the centrifugal term dominates — cyclostrophic regime; at large radius (Ro ≲ 1) balance is geostrophic.',
      },
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{\\rho}\\frac{\\partial p}{\\partial r}\\;=\\;\\frac{v^{2}}{r}\\;+\\;f\\,v',
      vars: [
        { sym: 'v', def: { fr: 'vent tangentiel (m/s), profil de Holland (1980) dans la scène 3D', en: 'tangential wind (m/s), Holland (1980) profile in the 3D scene' } },
        { sym: 'f', def: { fr: 'paramètre de Coriolis 2Ω sin φ', en: 'Coriolis parameter 2Ω sin φ' } },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'L’équilibre du vent thermique relie la structure thermique à la décroissance verticale du vent : un cœur chaud (∂T′/∂r < 0) impose ∂v/∂z < 0. Le cyclone s’affaiblit avec l’altitude et se renverse en anticyclone dans l’outflow — c’est ce que montre la coupe (champ T′ vs champ v). La circulation secondaire transverse (inflow de couche limite → ascendance du mur → outflow divergent) est la réponse de Sawyer–Eliassen au chauffage latent et à la friction : elle maintient l’équilibre malgré les forçages.',
        en: 'Thermal-wind balance ties thermal structure to the vertical decay of the wind: a warm core (∂T′/∂r < 0) imposes ∂v/∂z < 0. The cyclone weakens with height and reverses into an outflow anticyclone — compare the T′ and v fields in the cross-section. The transverse secondary circulation (boundary-layer inflow → eyewall ascent → divergent outflow) is the Sawyer–Eliassen response to latent heating and friction: it maintains balance against the forcings.',
      },
    },
    {
      kind: 'equation',
      latex:
        '\\left(f+\\frac{2v}{r}\\right)\\frac{\\partial v}{\\partial z}\\;=\\;-\\frac{g}{T}\\,\\frac{\\partial T^{\\prime}}{\\partial r}',
    },
    {
      kind: 'text',
      body: {
        fr: 'Vue en vorticité potentielle : le cyclone est une « tour de PV » (jusqu’à 50–100 PVU dans le cœur, contre ~0,5 PVU ambiant). Le confinement du chauffage est gouverné par le rayon de déformation local L_R = NH/√[(ζ+f)(2v/r+f)] : la forte vorticité du cœur réduit L_R de ~1000 km (tropiques calmes) à quelques dizaines de km — la chaleur reste piégée, le warm core s’auto-renforce. Activez l’écorché pour la coupe et les profils radiaux synchronisés.',
        en: 'Potential-vorticity view: the cyclone is a “PV tower” (up to 50–100 PVU in the core vs. ~0.5 PVU ambient). Heating confinement is governed by the local deformation radius L_R = NH/√[(ζ+f)(2v/r+f)]: the strong core vorticity shrinks L_R from ~1000 km (quiescent tropics) to a few tens of km — heat stays trapped and the warm core self-reinforces. Enable the cutaway for the section and synchronised radial profiles.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Le profil de Holland (1980) utilisé dans la scène s’obtient en postulant une pression radiale p(r) = pc + Δp·exp[−(Rm/r)^B] et en l’insérant dans l’équilibre du vent de gradient. Le paramètre B (0,9–2,2 ici, croissant avec l’intensité) contrôle la « pointicité » du profil : B élevé = vent concentré près du RMW, chute rapide au-delà. À la limite cyclostrophique, Vmax² = B·Δp/(ρe) — c’est l’inversion utilisée pour déduire Δp de Vmax dans les diagnostics.',
        en: 'The Holland (1980) profile used in the scene follows from postulating a radial pressure p(r) = pc + Δp·exp[−(Rm/r)^B] and inserting it into gradient-wind balance. The B parameter (0.9–2.2 here, increasing with intensity) controls profile peakedness: high B = wind concentrated near the RMW with a fast outer drop. In the cyclostrophic limit, Vmax² = B·Δp/(ρe) — the inversion used to derive Δp from Vmax in the diagnostics.',
      },
    },
    {
      kind: 'equation',
      latex: 'v(r)=\\sqrt{\\frac{B\\,\\Delta p}{\\rho}\\left(\\frac{R_m}{r}\\right)^{B}e^{-(R_m/r)^{B}}+\\left(\\frac{rf}{2}\\right)^{2}}\\;-\\;\\frac{r\\,|f|}{2}',
      vars: [
        { sym: 'R_m', def: { fr: 'rayon du vent maximal (24–110 km selon la phase)', en: 'radius of maximum wind (24–110 km along the lifecycle)' } },
        { sym: 'B', def: { fr: 'paramètre de forme de Holland', en: 'Holland shape parameter' } },
        { sym: '\\Delta p', def: { fr: 'déficit de pression central', en: 'central pressure deficit' } },
      ],
    },
    {
      kind: 'text',
      body: {
        fr: 'L’équation de Sawyer–Eliassen, elliptique dans un vortex inertiellement stable, donne la fonction de courant transverse ψ(r,z) forcée par le chauffage Q et la friction F. Deux conséquences pédagogiques : (1) l’efficacité du chauffage à produire du vent croît avec la stabilité inertielle I² = (ζ+f)(2v/r+f) — un chauffage au cœur d’un vortex déjà fort est bien plus efficace qu’en périphérie ; (2) la réponse s’étend sur L_R, d’où le confinement. Limite de validité : l’équilibre suppose un ajustement rapide devant l’échelle de forçage ; il se dégrade dans la couche limite (vents supergradients, ∂v/∂t non négligeable pendant l’IR) et près du centre en intensification rapide.',
        en: 'The Sawyer–Eliassen equation, elliptic in an inertially stable vortex, yields the transverse streamfunction ψ(r,z) forced by heating Q and friction F. Two pedagogical consequences: (1) heating-to-wind efficiency grows with inertial stability I² = (ζ+f)(2v/r+f) — heating in an already-strong core is far more effective than at the periphery; (2) the response extends over L_R, hence the confinement. Validity: balance assumes fast adjustment relative to the forcing timescale; it degrades in the boundary layer (supergradient winds, non-negligible ∂v/∂t during RI) and near the centre during rapid intensification.',
      },
    },
    {
      kind: 'note',
      tone: 'caution',
      body: {
        fr: 'La circulation secondaire de la scène 3D est une esquisse cinématique (inflow ∝ 0,28·Vmax dans le 1,2 km inférieur, w ≈ 8 m/s au mur, outflow au-dessus de 11 km) calée sur les composites d’observations — pas une solution de Sawyer–Eliassen. La continuité de masse n’y est respectée que qualitativement.',
        en: 'The 3D scene’s secondary circulation is a kinematic sketch (inflow ∝ 0.28·Vmax in the lowest 1.2 km, w ≈ 8 m/s at the wall, outflow above 11 km) tuned to observational composites — not a Sawyer–Eliassen solution. Mass continuity holds only qualitatively.',
      },
    },
  ],
  refs: [
    'Holland, G. J. (1980). An analytic model of the wind and pressure profiles in hurricanes. Mon. Wea. Rev., 108, 1212–1218.',
    'Willoughby, H. E. (1990). Gradient balance in tropical cyclones. J. Atmos. Sci., 47, 265–274.',
    'Shapiro, L. J., & Willoughby, H. E. (1982). The response of balanced hurricanes to local sources of heat and momentum. J. Atmos. Sci., 39, 378–394.',
    'Hausman, S. A., Ooyama, K. V., & Schubert, W. H. (2006). Potential vorticity structure of simulated hurricanes. J. Atmos. Sci., 63, 87–108.',
  ],
};

export const convection: ModuleContent = {
  id: 'convection',
  group: 'main',
  title: { fr: 'Convection', en: 'Convection' },
  tagline: {
    fr: 'Mur de l’œil, bandes spiralées, hot towers, subsidence de l’œil et warm core.',
    en: 'Eyewall, spiral bands, hot towers, eye subsidence and the warm core.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'La convection cyclonique n’est pas une convection libre désorganisée : elle est asservie à la dynamique du vortex. Dans le mur de l’œil, l’ascendance (w ~ 5–10 m/s dans les tours actives, ~2 m/s en moyenne azimutale) suit les surfaces de moment angulaire inclinées vers l’extérieur ; la libération de chaleur latente (~10⁴ W/m² intégrée à la colonne) y est convertie en énergie mécanique avec l’efficacité maximale car la stabilité inertielle y est forte (cf. module Dynamique). Les bandes spiralées externes, avec un angle de croisement de 15–25°, mêlent convection et ondes de vorticité (vortex-Rossby).',
        en: 'Cyclone convection is not disorganised free convection: it is slaved to the vortex dynamics. In the eyewall, ascent (w ~ 5–10 m/s in active towers, ~2 m/s azimuthal mean) follows outward-sloping angular-momentum surfaces; latent-heat release (~10⁴ W/m² column-integrated) is converted to mechanical energy at maximal efficiency because inertial stability is high there (see Dynamics). Outer spiral bands, with 15–25° crossing angles, mix convection with vortex-Rossby waves.',
      },
    },
    {
      kind: 'text',
      body: {
        fr: 'L’instabilité conditionnelle fournit le carburant local : la CAPE tropicale ambiante (~1000–2500 J/kg) est consommée et régénérée par les flux de surface — dans le mur, l’ascension est proche de la neutralité humide (CAPE ≈ 0 le long des surfaces M saturées), signature d’un quasi-équilibre convectif. L’œil, lui, est le négatif de la convection : la subsidence forcée (w ≈ −0,1 à −1 m/s réels ; exagérés à −1,5 dans la scène pour la lisibilité) comprime et réchauffe adiabatiquement l’air (~+10 K à mi-niveau), créant le cœur chaud qui, par hydrostatique, abaisse la pression centrale.',
        en: 'Conditional instability supplies the local fuel: ambient tropical CAPE (~1000–2500 J/kg) is consumed and regenerated by surface fluxes — in the eyewall, ascent is near moist neutrality (CAPE ≈ 0 along saturated M surfaces), the signature of convective quasi-equilibrium. The eye is convection’s negative: forced subsidence (true w ≈ −0.1 to −1 m/s; exaggerated to −1.5 in the scene for legibility) adiabatically compresses and warms the air (~+10 K at mid-levels), building the warm core that hydrostatically lowers central pressure.',
      },
    },
    {
      kind: 'equation',
      latex: '\\mathrm{CAPE}=\\int_{z_{LFC}}^{z_{EL}} g\\,\\frac{T_{v,p}-T_{v,e}}{T_{v,e}}\\,dz,\\qquad \\frac{\\partial T_{eye}}{\\partial t}\\Big|_{subs}\\!\\!=\\;w\\,\\left(\\Gamma_d-\\Gamma_{env}\\right)>0\\;\\;(w<0)',
      vars: [
        { sym: 'T_{v,p},\\,T_{v,e}', def: { fr: 'températures virtuelles de la parcelle et de l’environnement', en: 'parcel and environment virtual temperatures' } },
        { sym: '\\Gamma_d,\\,\\Gamma_{env}', def: { fr: 'gradients adiabatique sec (9,8 K/km) et environnemental (~6,5 K/km)', en: 'dry-adiabatic (9.8 K/km) and environmental (~6.5 K/km) lapse rates' } },
      ],
    },
    {
      kind: 'note',
      tone: 'consensus',
      body: {
        fr: 'Chaîne causale établie : flux océaniques → θe de couche limite élevée → ascension quasi neutre du mur → chauffage latent en tour → subsidence compensatoire dans l’œil → warm core → Δp → vents. Basculez le champ de coupe sur θe ou w pour la suivre.',
        en: 'Established causal chain: ocean fluxes → high boundary-layer θe → near-neutral eyewall ascent → latent heating aloft → compensating eye subsidence → warm core → Δp → winds. Switch the section field to θe or w to trace it.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Les « hot towers » (Riehl & Malkus 1958) sont les tours cumuliformes quasi non diluées qui réalisent l’essentiel du transport vertical de masse et d’énergie ; en phase d’intensification, les tours enracinées dans la zone de forte vorticité produisent des anomalies de PV diabatiques qui, en s’axisymétrisant, renforcent le vortex (chemin « bottom-up »). La couche limite joue un double rôle : réservoir de θe (rechargé par WISHE) et convergence frictionnelle qui ancre le mur près du RMW — le maximum de convergence d’Ekman se situe là où le rotationnel du stress est maximal. Le déficit de saturation de moyenne troposphère est le frein principal : un downdraft d’air à θe basse (~330 K contre ~355 K en couche limite) peut stériliser l’alimentation pendant plusieurs heures.',
        en: 'Hot towers (Riehl & Malkus 1958) are the nearly undilute cumulonimbus towers achieving most of the vertical mass/energy transport; during intensification, towers rooted in high-vorticity air generate diabatic PV anomalies that axisymmetrise and spin up the vortex (the “bottom-up” route). The boundary layer plays a dual role: θe reservoir (recharged by WISHE) and frictional convergence anchoring the eyewall near the RMW — peak Ekman pumping sits where the stress curl is largest. The mid-tropospheric saturation deficit is the main brake: a low-θe downdraft (~330 K vs. ~355 K boundary-layer air) can sterilise the inflow for hours.',
      },
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'La part relative des tours convectives extrêmes vs. du chauffage stratiforme dans l’intensification, et la prévisibilité de l’organisation convective à l’échelle de quelques heures, restent débattues (Montgomery & Smith 2014).',
        en: 'The relative role of extreme convective towers vs. stratiform heating in intensification, and the few-hour predictability of convective organisation, remain debated (Montgomery & Smith 2014).',
      },
    },
  ],
  refs: [
    'Riehl, H., & Malkus, J. S. (1958). On the heat balance in the equatorial trough zone. Geophysica, 6, 503–538.',
    'Hendricks, E. A., Montgomery, M. T., & Davis, C. A. (2004). The role of “vortical” hot towers in the formation of tropical cyclone Diana (1984). J. Atmos. Sci., 61, 1209–1232.',
    'Houze, R. A. (2010). Clouds in tropical cyclones. Mon. Wea. Rev., 138, 293–344.',
  ],
};

export const ri: ModuleContent = {
  id: 'ri',
  group: 'main',
  title: { fr: 'Intensification rapide (RI)', en: 'Rapid intensification (RI)' },
  tagline: {
    fr: '≥ 30 kt en 24 h : le régime le plus dangereux et le moins prévisible.',
    en: '≥ 30 kt in 24 h: the most dangerous, least predictable regime.',
  },
  synthesis: [
    {
      kind: 'text',
      body: {
        fr: 'Définition opérationnelle (NHC) : gain d’intensité ≥ 30 kt (15,4 m/s) en 24 h — le 95ᵉ centile historique des taux de variation. La quasi-totalité des cyclones de catégorie 4–5 sont passés par au moins un épisode de RI. Dans cette application, la RI n’est pas scriptée : elle émerge quand l’environnement rend le taux logistique élevé (SST ≥ 29 °C, cisaillement < 5 m/s, moyenne troposphère humide). Le badge « RI » s’allume quand dV/dt franchit le seuil — testez les sliders pendant la phase d’intensification.',
        en: 'Operational definition (NHC): intensity gain ≥ 30 kt (15.4 m/s) in 24 h — the historical 95th percentile of intensity changes. Nearly all category 4–5 cyclones undergo at least one RI episode. In this app RI is not scripted: it emerges when the environment makes the logistic rate high (SST ≥ 29 °C, shear < 5 m/s, moist mid-levels). The “RI” badge lights up when dV/dt crosses the threshold — try the sliders during the intensification phase.',
      },
    },
    {
      kind: 'list',
      items: [
        { fr: 'Conditions favorables : OHC élevé (> 60 kJ/cm²), cisaillement faible, alignement vertical du vortex, outflow efficace.', en: 'Favourable conditions: high OHC (> 60 kJ/cm²), low shear, vertically aligned vortex, efficient outflow.' },
        { fr: 'Mécanismes internes : hot towers vorticales concentrant la PV, contraction du RMW, rétroaction WISHE accélérée.', en: 'Internal mechanisms: vortical hot towers concentrating PV, RMW contraction, accelerated WISHE feedback.' },
        { fr: 'L’alignement (réduction du tilt) précède souvent le déclenchement — le vortex doit être « vertical » pour que le chauffage se projette sur le mode profond.', en: 'Alignment (tilt reduction) often precedes onset — the vortex must be “vertical” for heating to project onto the deep mode.' },
      ],
    },
    {
      kind: 'note',
      tone: 'research',
      body: {
        fr: 'Sujet de recherche actif. La prévision de la RI reste l’échec le plus coûteux de la prévision cyclonique : les erreurs d’intensité à 24 h n’ont que faiblement diminué en 30 ans, alors que les erreurs de trajectoire ont été divisées par ~3. Le déclenchement précis (rôle des asymétries internes, de la stochasticité convective) n’est que partiellement compris.',
        en: 'Active research topic. RI prediction remains the costliest failure of cyclone forecasting: 24-h intensity errors have decreased only modestly in 30 years while track errors dropped ~3-fold. Precise onset (role of inner-core asymmetries, convective stochasticity) is only partially understood.',
      },
    },
  ],
  deepDive: [
    {
      kind: 'text',
      body: {
        fr: 'Cadre théorique : le taux d’intensification maximal croît avec l’intensité elle-même tant que V ≪ Vpot (rétroaction WISHE), d’où une dynamique de type logistique dV/dt = k·V·(1 − V²/V²pot) (Emanuel 2012). La RI correspond au régime où k est maximal ET où aucun frein (cisaillement, sillage froid, air sec) n’est actif. La ventilation par le cisaillement se quantifie par l’indice de Tang & Emanuel (2010) : Λ = u_shear·Δs_mid / (V_pot·Δs_surf) ; en dessous d’un Λ critique, l’équilibre intense existe ; au-dessus, seule la dissipation. Prévisibilité : les études d’ensemble suggèrent une limite intrinsèque de l’ordre de ±12 h sur le déclenchement, liée à la nature chaotique de la convection interne — une borne de prévisibilité pratique plus qu’une impossibilité théorique.',
        en: 'Theoretical frame: the maximum intensification rate grows with intensity itself while V ≪ Vpot (WISHE feedback), giving logistic-type dynamics dV/dt = k·V·(1 − V²/V²pot) (Emanuel 2012). RI is the regime where k is maximal AND no brake (shear, cold wake, dry air) is active. Shear ventilation is quantified by Tang & Emanuel’s (2010) index: Λ = u_shear·Δs_mid / (V_pot·Δs_surf); below a critical Λ an intense equilibrium exists; above it, only decay. Predictability: ensemble studies suggest an intrinsic ±12 h limit on onset timing tied to chaotic inner-core convection — a practical predictability bound more than a theoretical impossibility.',
      },
    },
    {
      kind: 'equation',
      latex: '\\frac{dV}{dt}\\;\\approx\\;\\frac{C_k}{h}\\,\\frac{T_s-T_0}{T_0}\\,\\frac{k_s^{*}-k_b}{2\\,V_{pot}}\\;V\\left(1-\\frac{V^{2}}{V_{pot}^{2}}\\right)',
      vars: [
        { sym: 'h', def: { fr: 'épaisseur de la couche limite (~1 km)', en: 'boundary-layer depth (~1 km)' } },
      ],
    },
  ],
  refs: [
    'Kaplan, J., & DeMaria, M. (2003). Large-scale characteristics of rapidly intensifying tropical cyclones in the North Atlantic basin. Wea. Forecasting, 18, 1093–1108.',
    'Tang, B., & Emanuel, K. (2010). Midlevel ventilation’s constraint on tropical cyclone intensity. J. Atmos. Sci., 67, 1817–1830.',
    'Emanuel, K. (2012). Self-stratification of tropical cyclone outflow. Part II: Implications for storm intensification. J. Atmos. Sci., 69, 988–996.',
    'Judt, F., & Chen, S. S. (2016). Predictability and dynamics of tropical cyclone rapid intensification… J. Atmos. Sci., 73, 4395–4420.',
  ],
};
