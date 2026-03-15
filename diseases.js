/* ============================================================
   ECOS Maladies Systémiques Trainer — diseases.js
   Base de données : 17 maladies / sous-types
   Enrichie d'après les cours de la Faculté Badji Mokhtar Annaba
   ============================================================ */

const DISEASES = [

  /* ══════════════════════════════════════════════════
     1. LUPUS ÉRYTHÉMATEUX SYSTÉMIQUE
  ══════════════════════════════════════════════════ */
  {
    id: 1,
    name: "Lupus Érythémateux Systémique",
    abbr: "LES",
    category: "Connectivite",
    color: "#e74c7a",
    symptoms: [
      "éruption malaire en ailes de papillon (vespertilio)",
      "arthralgies / arthrites bilatérales symétriques non érosives",
      "photosensibilité",
      "protéinurie / glomérulonéphrite",
      "sérite (pleurésie, péricardite)",
      "leucopénie / lymphopénie",
      "thrombopénie auto-immune",
      "ulcères buccaux indolores",
      "alopécie",
      "rhumatisme de Jaccoud (déformations réductibles, non érosives)",
      "AAN ≥ 1/160 (sensibilité > 95 %)",
      "anticorps anti-ADN natif (dsDNA) — spécifiques + activité",
      "anticorps anti-Sm — spécificité quasi-absolue",
      "anticorps anti-SSA/SSB — risque BAV fœtal",
      "hypocomplémentémie C3/C4 — marqueur de poussée rénale",
    ],
    keyPattern: [
      "femme jeune (2e–3e décennie)",
      "rash malaire en papillon (vespertilio)",
      "arthrite non érosive",
      "photosensibilité",
      "atteinte rénale (protéinurie)",
      "anti-ADN natif + hypocomplémentémie",
    ],
    ecosClue: "Jeune femme + rash butterfly + arthrite + protéinurie + anti-ADN → LES. Piège : CRP NORMALE dans le lupus actif. CRP élevée = chercher une infection !",
    explanation: "Le LES est le prototype des connectivites (Hypersensibilité III, complexes immuns circulants). Anti-ADN natif : spécifique + corrélé à l'activité et à l'atteinte rénale. Hypocomplémentémie = poussée. Hydroxychloroquine = systématique chez tout lupique. VS très élevée mais CRP normale = lupus actif. CRP élevée = infection jusqu'à preuve du contraire.",
    wrongSymptoms: [
      "aphtes génitaux laissant des cicatrices",
      "sclérodactylie progressive",
      "fièvre récurrente périodique sans auto-anticorps",
      "adénopathies hilaires bilatérales",
    ]
  },

  /* ══════════════════════════════════════════════════
     2. SCLÉRODERMIE SYSTÉMIQUE
  ══════════════════════════════════════════════════ */
  {
    id: 2,
    name: "Sclérodermie Systémique",
    abbr: "ScS",
    category: "Connectivite",
    color: "#8b5cf6",
    symptoms: [
      "phénomène de Raynaud (signe le plus précoce, > 95 %)",
      "sclérodactylie (peau dure des doigts)",
      "trismus (limitation ouverture buccale) + nez effilé",
      "télangiectasies (visage, mains)",
      "calcinose sous-cutanée (doigts)",
      "ulcères digitaux ischémiques",
      "acro-ostéolyse (résorption phalanges distales)",
      "dysphagie / RGO (atteinte oesophagienne 80 %)",
      "estomac pastèque (gastrite antrale télangiectasique)",
      "pneumopathie infiltrante diffuse (PID)",
      "HTAP (éclat du B2, insuffisance droite)",
      "crise rénale sclérodermique (HTA maligne + IRA)",
      "anti-centromère : forme cutanée limitée + HTAP",
      "anti-Scl70 : forme diffuse + PID",
      "anti-ARN polymérase III : crise rénale + cancer synchrone",
    ],
    keyPattern: [
      "Raynaud (1er signe, des années avant la sclérose)",
      "sclérodactylie",
      "télangiectasies",
      "dysphagie / RGO",
      "PID (anti-Scl70) ou HTAP (anti-centromère)",
    ],
    ecosClue: "Raynaud + sclérodactylie + télangiectasies + dysphagie → ScS. Anti-centromère = forme limitée. Anti-Scl70 = forme diffuse + PID. Corticoïdes > 15 mg/j = risque de crise rénale. Crise rénale → IEC en urgence !",
    explanation: "La ScS débute par le phénomène de Raynaud. Forme limitée (lcSSc) : cutanée distale + anti-centromère + HTAP. Forme diffuse (dcSSc) : cutanée proximale + anti-Scl70 + PID et fibrose. Anti-ARN pol III = trio : ScS diffuse + crise rénale + cancer synchrone. Crise rénale = urgence : IEC même si IRA. Jamais de biopsie cutanée pour le diagnostic.",
    wrongSymptoms: [
      "rash malaire photosensible",
      "aphtes buccaux récidivants",
      "uvéite antérieure à hypopion",
      "fièvre périodique + sérite",
    ]
  },

  /* ══════════════════════════════════════════════════
     3. SYNDROME DE SJÖGREN
  ══════════════════════════════════════════════════ */
  {
    id: 3,
    name: "Syndrome de Sjögren",
    abbr: "SGS",
    category: "Connectivite",
    color: "#06b6d4",
    symptoms: [
      "xérostomie (bouche sèche, difficulté à mâcher)",
      "xérophtalmie (sensation de sable, brûlures oculaires)",
      "parotidite bilatérale chronique",
      "caries dentaires multiples et précoces",
      "test de Schirmer < 5 mm / 5 min",
      "arthralgies non érosives",
      "purpura vasculaire (cryoglobulinémie)",
      "neuropathie sensitive pure de Denny-Brown",
      "acidose tubulaire rénale distale",
      "anti-SSA (Ro) et anti-SSB (La)",
      "facteur rhumatoïde positif",
      "hypergammaglobulinémie polyclonale",
      "BGSA : Focus Score ≥ 1 (infiltrat lymphocytaire)",
    ],
    keyPattern: [
      "femme d'âge moyen",
      "xérostomie + xérophtalmie (syndrome sec)",
      "parotidite bilatérale chronique",
      "anti-SSA / anti-SSB",
      "BGSA positive (Focus Score ≥ 1)",
    ],
    ecosClue: "Femme + bouche sèche + yeux secs + parotidite + anti-SSA → Sjögren. Risque de LYMPHOME MALT ×40. Alarme : parotidite persistante + C4 bas + cryoglobuline. Anti-SSA grossesse → surveillance BAV fœtal (16–24 SA). SGS = KÉRATITE (pas d'uvéite) !",
    explanation: "Le SGS est une exocrinopathie auto-immune (infiltration lymphocytaire des glandes exocrines). BGSA = examen histologique clé. SGS secondaire = associé à PR (plus fréquent), lupus, ScS. Complication redoutée : lymphome B de type MALT (×40). Facteurs de risque du lymphome : parotidite persistante, purpura, C4 bas, cryoglobulinémie, lymphopénie. Le SGS donne une kératite (≠ uvéite = Behçet, sarcoïdose).",
    wrongSymptoms: [
      "uvéite antérieure à hypopion",
      "sclérodactylie",
      "rash malaire",
      "aphtes génitaux cicatrisants",
    ]
  },

  /* ══════════════════════════════════════════════════
     4. MALADIE DE BEHÇET
  ══════════════════════════════════════════════════ */
  {
    id: 4,
    name: "Maladie de Behçet",
    abbr: "MB",
    category: "Vascularite systémique",
    color: "#f59e0b",
    symptoms: [
      "aphtes buccaux récidivants (quasi-constants, 98 %) — critère 2 pts",
      "aphtes génitaux (laissent des CICATRICES — critère 2 pts)",
      "uvéite antérieure à hypopion (pus aseptique, chambre antérieure)",
      "uvéite postérieure / vasculite rétinienne (risque cécité ++)",
      "pseudo-folliculite / acné",
      "érythème noueux (surtout chez la femme)",
      "test de pathergie positif (papule après piqûre stérile à 24–48h)",
      "thrombose veineuse profonde bilatérale atypique (cave, sinus cérébral)",
      "anévrisme des artères pulmonaires (hémoptysie foudroyante !)",
      "arthrite non érosive (genoux, chevilles)",
      "neuro-Behçet (tronc cérébral, méningo-encéphalite)",
      "HLA-B51 (facteur de risque, NON critère seul)",
    ],
    keyPattern: [
      "aphtose bipolaire (buccale + génitale CICATRISANTE)",
      "uvéite à hypopion",
      "pseudo-folliculite + test de pathergie",
      "thromboses veineuses atypiques",
    ],
    ecosClue: "Adulte jeune méditerranéen + aphtes buccaux + aphtes génitaux cicatrisants + uvéite → Behçet. HLA-B51 n'est PAS un critère diagnostique seul. URGENCE : hémoptysie → scanner thoracique AVANT anticoagulants (anévrisme pulmonaire = CI aux anticoagulants !)",
    explanation: "Vascularite de tous calibres (artères et veines). Critères ICBD : score ≥ 4 pts. Thromboses de Behçet = inflammation de la paroi → immunosuppresseurs + corticoïdes, pas que les anticoagulants. CI absolue aux anticoagulants si anévrisme pulmonaire (risque de rupture). L'homme jeune a une forme plus grave (atteinte oculaire et vasculaire précoce).",
    wrongSymptoms: [
      "sclérodactylie progressive",
      "anti-ADN natif positif",
      "phénomène de Raynaud sans aphtose",
      "test de Schirmer pathologique",
    ]
  },

  /* ══════════════════════════════════════════════════
     5. DERMATOMYOSITE
  ══════════════════════════════════════════════════ */
  {
    id: 5,
    name: "Dermatomyosite",
    abbr: "DM",
    category: "Myopathie inflammatoire",
    color: "#10b981",
    symptoms: [
      "déficit musculaire PROXIMAL et SYMÉTRIQUE des ceintures",
      "CPK / LDH / aldolase élevées",
      "érythème HÉLIOTROPE (lilas des paupières + œdème péri-orbital)",
      "papules de GOTTRON (érythème squameux sur les articulations des doigts, coudes, genoux)",
      "signe du CHÂLE (érythème haut du dos et épaules)",
      "signe en V (érythème du décolleté)",
      "dysphagie haute (muscles pharyngés)",
      "atteinte pulmonaire interstitielle",
      "anti-Mi2 (DM typique, pronostic favorable)",
      "anti-MDA5 (DM amyopathique + PID foudroyante + ulcérations)",
      "anti-TIF1γ (DM + cancer — surtout > 50 ans)",
      "atrophie périfasciculaire à la biopsie (PATHOGNOMONIQUE de la DM)",
      "syndrome paranéoplasique fréquent (> 50 ans)",
    ],
    keyPattern: [
      "déficit proximal symétrique + CPK élevées",
      "érythème héliotrope LILAS des paupières (+ œdème)",
      "papules de Gottron (pathognomoniques)",
    ],
    ecosClue: "Déficit proximal + HÉLIOTROPE lilas des paupières + GOTTRON sur les articulations → Dermatomyosite. Anti-TIF1γ → scanner TAP obligatoire (cancer). Anti-MDA5 → urgence PID. Atrophie périfasciculaire = histologie pathognomonique.",
    explanation: "Signe histologique PATHOGNOMONIQUE : atrophie périfasciculaire (DM) vs infiltrats endomysiaux CD8+ (PM). Anti-MDA5 = formes parfois peu musculaires mais PID dévastatrice. Bilan systématique chez l'adulte > 50 ans : scanner TAP + endoscopies + mammographie (syndrome paranéoplasique). Traitement : corticoïdes + immunosuppresseurs. IgIV si résistance ou dysphagie sévère.",
    wrongSymptoms: [
      "aphtes génitaux",
      "phénomène de Raynaud isolé sans myosite",
      "test de pathergie positif",
      "déficit distal des doigts asymétrique",
    ]
  },

  /* ══════════════════════════════════════════════════
     6. SYNDROME DES ANTISYNTHÉTASES
  ══════════════════════════════════════════════════ */
  {
    id: 6,
    name: "Syndrome des Antisynthétases",
    abbr: "SAS",
    category: "Myopathie inflammatoire",
    color: "#34d399",
    symptoms: [
      "myosite : déficit proximal symétrique + CPK élevées",
      "pneumopathie interstitielle diffuse (PID) — souvent au 1er plan",
      "arthrite (petites et grosses articulations)",
      "mains de mécanicien (hyperkératose fissuraire latérale des doigts)",
      "phénomène de Raynaud",
      "fièvre",
      "anti-Jo1 (le plus fréquent parmi les anti-ARNt synthétases)",
      "autres anticorps : anti-PL7, anti-PL12, anti-EJ",
    ],
    keyPattern: [
      "TRIADE : myosite + PID + arthrite",
      "mains de mécanicien (hyperkératose fissuraire)",
      "anti-Jo1 positif",
      "phénomène de Raynaud",
    ],
    ecosClue: "Myosite + pneumopathie interstitielle + arthrite + anti-Jo1 → Syndrome des Antisynthétases. La PID peut dominer le tableau et mettre en jeu le pronostic vital, même avec peu de signes musculaires.",
    explanation: "Défini par un anticorps anti-ARNt synthétase (anti-Jo1 le plus fréquent). Triade caractéristique : myosite + PID + arthrite. Mains de mécanicien (hyperkératose fissuraire latérale des doigts) = très évocatrices. La PID est souvent la complication la plus grave. Traitement : corticoïdes + immunosuppresseurs (MMF, cyclophosphamide si PID sévère). Rituximab pour les formes réfractaires.",
    wrongSymptoms: [
      "aphtes buccaux récidivants",
      "uvéite postérieure",
      "calcinose sous-cutanée diffuse",
      "déficit moteur distal asymétrique",
    ]
  },

  /* ══════════════════════════════════════════════════
     7. MYOPATHIE NÉCROSANTE IMMUNO-MÉDIÉE
  ══════════════════════════════════════════════════ */
  {
    id: 7,
    name: "Myopathie Nécrosante Immuno-médiée",
    abbr: "MNMI",
    category: "Myopathie inflammatoire",
    color: "#6ee7b7",
    symptoms: [
      "début BRUTAL (quelques semaines)",
      "déficit moteur PROXIMAL très sévère",
      "CPK massivement élevées (10 à 50 × la normale)",
      "contexte : traitement par statines (récent ou prolongé)",
      "anti-HMGCR (associé aux statines)",
      "anti-SRP (forme sévère, possible atteinte cardiaque)",
      "biopsie : nécrose des fibres SANS infiltrat inflammatoire majeur",
      "myopathie PERSISTANT après arrêt de la statine",
    ],
    keyPattern: [
      "déficit proximal brutal et sévère",
      "CPK très élevées (> 10× la normale)",
      "contexte statines + anti-HMGCR",
      "nécrose sans infiltrat à la biopsie",
    ],
    ecosClue: "Patient sous statines + myopathie sévère PERSISTANT après arrêt + CPK très élevées + anti-HMGCR → MNMI. Ne PAS confondre avec la toxicité simple des statines (qui régresse à l'arrêt !). Traitement immunosuppresseur obligatoire.",
    explanation: "Les MNMI se caractérisent par une nécrose musculaire massive (CPK très élevées) avec peu d'infiltrat inflammatoire — aspect distinct des autres myosites. La myopathie PERSISTE après l'arrêt de la statine (≠ simple myotoxicité). Anti-HMGCR = lié aux statines. Anti-SRP = forme sévère + risque cardiaque. Un traitement immunosuppresseur est indispensable.",
    wrongSymptoms: [
      "érythème héliotrope",
      "papules de Gottron",
      "aphtes génitaux",
      "pneumopathie interstitielle + anti-Jo1",
    ]
  },

  /* ══════════════════════════════════════════════════
     8. POLYMYOSITE
  ══════════════════════════════════════════════════ */
  {
    id: 8,
    name: "Polymyosite",
    abbr: "PM",
    category: "Myopathie inflammatoire",
    color: "#059669",
    symptoms: [
      "déficit moteur PROXIMAL et SYMÉTRIQUE des ceintures",
      "CPK / LDH / aldolase / ASAT élevées",
      "ABSENCE de signes cutanés (pas d'héliotrope, pas de Gottron)",
      "touche UNIQUEMENT l'adulte (jamais l'enfant)",
      "dysphagie haute possible",
      "biopsie : infiltrats lymphocytaires endomysiaux CD8+",
      "diagnostic d'EXCLUSION après élimination DM / IBM / MNMI / SAS",
    ],
    keyPattern: [
      "déficit proximal symétrique",
      "CPK élevées",
      "ABSENCE totale de signes cutanés",
      "adulte uniquement (jamais l'enfant)",
    ],
    ecosClue: "Déficit proximal + CPK élevées + AUCUN signe cutané + adulte → Polymyosite (diagnostic d'exclusion). Toujours éliminer DM, IBM et MNMI avant de conclure.",
    explanation: "La polymyosite est un diagnostic d'exclusion, de plus en plus rare depuis la reclassification moderne des myopathies. Clinique : déficit proximal pur sans aucun signe cutané. Ne touche JAMAIS l'enfant. Biopsie : infiltrats CD8+ endomysiaux (≠ DM : atrophie périfasciculaire + infiltrats périvasculaires). Traitement : corticoïdes ± méthotrexate ou azathioprine.",
    wrongSymptoms: [
      "érythème héliotrope",
      "papules de Gottron",
      "mains de mécanicien",
      "déficit distal des fléchisseurs des doigts",
    ]
  },

  /* ══════════════════════════════════════════════════
     9. MYOSITE À INCLUSIONS (IBM)
  ══════════════════════════════════════════════════ */
  {
    id: 9,
    name: "Myosite à Inclusions",
    abbr: "IBM",
    category: "Myopathie inflammatoire",
    color: "#a7f3d0",
    symptoms: [
      "HOMME > 50 ans (profil caractéristique)",
      "déficit musculaire ASYMÉTRIQUE",
      "atteinte DISTALE : fléchisseurs des doigts (poignée de main impossible)",
      "atteinte des QUADRICEPS (chutes fréquentes)",
      "évolution très LENTE (sur des années)",
      "RÉSISTANCE aux corticoïdes et immunosuppresseurs",
      "CPK normales ou modérément élevées (< 10× normale)",
      "biopsie : vacuoles à rebord + inclusions tubulofilamenteuses",
    ],
    keyPattern: [
      "homme > 50 ans",
      "déficit ASYMÉTRIQUE et DISTAL (fléchisseurs des doigts)",
      "atteinte des quadriceps (chutes)",
      "résistance aux immunosuppresseurs",
    ],
    ecosClue: "Homme > 50 ans + impossibilité de fléchir les doigts + chutes par quadriceps faibles + évolution lente + résistance aux corticoïdes → IBM. CPK peuvent être NORMALES. La myosite à inclusions est la SEULE myosite résistant aux traitements !",
    explanation: "L'IBM est la myopathie inflammatoire la plus fréquente après 50 ans chez l'homme. Signature unique : atteinte DISTALE (fléchisseurs des doigts) + quadriceps, ASYMÉTRIQUE, évolution lente. Elle RÉSISTE à tous les immunosuppresseurs (contrairement aux autres myosites). CPK peuvent être normales. Biopsie : vacuoles à rebord + inclusions tubulofilamenteuses. Pas de traitement curatif — rééducation fonctionnelle.",
    wrongSymptoms: [
      "érythème héliotrope",
      "aphtes buccaux",
      "CPK très élevées > 10× la normale",
      "réponse rapide aux corticoïdes",
    ]
  },

  /* ══════════════════════════════════════════════════
     10. SYNDROME DES ANTICORPS ANTIPHOSPHOLIPIDES
  ══════════════════════════════════════════════════ */
  {
    id: 10,
    name: "Syndrome des Anticorps Antiphospholipides",
    abbr: "SAPL",
    category: "Thrombophilie auto-immune",
    color: "#ef4444",
    symptoms: [
      "thrombose veineuse profonde récidivante (TVP, embolie pulmonaire)",
      "AVC ischémique chez sujet JEUNE (< 55 ans)",
      "fausses couches spontanées répétées ≥ 3 (avant 10 SA)",
      "mort fœtale inexpliquée (≥ 10 SA)",
      "pré-éclampsie sévère / insuffisance placentaire (< 34 SA)",
      "livedo reticularis (réseau violacé fixe)",
      "thrombopénie modérée",
      "TCA ALLONGÉ non corrigé (anticoagulant lupique / ACC)",
      "anticorps anticardiolipine (aCL) IgG/IgM",
      "anticorps anti-β2-Glycoprotéine I IgG/IgM",
      "valvulopathies de Libman-Sacks",
      "CAPS (Asherson) : défaillance multiviscérale < 1 semaine",
    ],
    keyPattern: [
      "thromboses récidivantes (veineuses ET/OU artérielles)",
      "fausses couches répétées (≥ 3)",
      "livedo reticularis",
      "anticorps antiphospholipides persistants (contrôle à 12 semaines)",
    ],
    ecosClue: "Jeune femme + AVC/TVP + fausses couches répétées + TCA allongé non corrigé → SAPL. PARADOXE : TCA allongé in vitro mais THROMBOSES in vivo. Triple positivité = risque maximum. AOD CONTRE-INDIQUÉS si triple positif.",
    explanation: "Association thromboses et/ou complications obstétricales + anticorps antiphospholipides persistants (confirmer à 12 semaines). Paradoxe biologique clé : TCA allongé in vitro mais le patient fait des thromboses. CAPS (Asherson) = urgence vitale : triple thérapie (héparine + corticoïdes + échanges plasmatiques). Traitement obstétrical : aspirine + HBPM pendant toute la grossesse + 6 semaines post-partum.",
    wrongSymptoms: [
      "uvéite à hypopion",
      "sclérodactylie",
      "parotidite bilatérale",
      "pseudo-folliculite cutanée",
    ]
  },

  /* ══════════════════════════════════════════════════
     11. VASCULARITES ANCA
  ══════════════════════════════════════════════════ */
  {
    id: 11,
    name: "Vascularites ANCA (GPA / GEPA / PAM)",
    abbr: "ANCA",
    category: "Vascularite (petits vaisseaux)",
    color: "#3b82f6",
    symptoms: [
      "GPA : sinusite/otite chronique, croûtes nasales, perforation de la cloison",
      "GPA : nodules pulmonaires et cavitations",
      "GPA : glomérulonéphrite nécrosante pauci-immune",
      "c-ANCA / anti-PR3 positifs (GPA dans 80 %)",
      "GEPA : asthme sévère difficile à contrôler",
      "GEPA : hyperéosinophilie > 1 000 / mm³",
      "GEPA : infiltrats pulmonaires labiles / migrateurs",
      "p-ANCA / anti-MPO positifs (PAM 60 %, GEPA 30–40 %)",
      "PAM : glomérulonéphrite nécrosante + hémorragie alvéolaire",
      "purpura vasculaire palpable",
      "mononévrite multiple",
    ],
    keyPattern: [
      "GPA : ORL destructrice + nodules pulmonaires + rein + c-ANCA/anti-PR3",
      "GEPA : asthme sévère + éosinophilie + p-ANCA/anti-MPO",
      "PAM : glomérulonéphrite + hémorragie alvéolaire + p-ANCA",
    ],
    ecosClue: "c-ANCA (anti-PR3) = GPA : ORL + poumon + rein. p-ANCA (anti-MPO) = PAM ou GEPA. Asthme + éosinophilie + vascularite → GEPA. Rein ANCA = glomérulonéphrite pauci-immune (peu de dépôts Ig). PAN = ANCA négatifs + anévrismes 'en chapelet' + VHB.",
    explanation: "Vascularites des petits vaisseaux ANCA-associées. GPA (Wegener) : c-ANCA/anti-PR3 80%, ORL granulomateuse + granulomes pulmonaires + rein. GEPA (Churg-Strauss) : asthme sévère + éosinophilie > 1000/mm³ + p-ANCA. PAM : glomérulonéphrite nécrosante + hémorragie alvéolaire + p-ANCA. PAN : moyens vaisseaux, ANCA négatifs, associée au VHB.",
    wrongSymptoms: [
      "aphtes génitaux cicatrisants",
      "sclérodactylie",
      "rash malaire typique",
      "xérostomie chronique",
    ]
  },

  /* ══════════════════════════════════════════════════
     12. ARTÉRITE À CELLULES GÉANTES (HORTON)
  ══════════════════════════════════════════════════ */
  {
    id: 12,
    name: "Artérite à Cellules Géantes (Horton)",
    abbr: "ACG",
    category: "Vascularite (gros vaisseaux)",
    color: "#2563eb",
    symptoms: [
      "sujet > 50 ans (pic 70–80 ans)",
      "céphalées temporales unilatérales pulsatiles",
      "claudication de la mâchoire à la mastication",
      "hyperesthésie du cuir chevelu",
      "artère temporale indurée, nodulaire, douloureuse",
      "abolition du pouls temporal",
      "amaurose fugace (urgence, cécité irréversible)",
      "pseudopolyarthrite rhizomélique (PPR) souvent associée",
      "VS ≥ 50 mm/h + CRP très élevée",
      "biopsie de l'artère temporale (BAT) : granulome à cellules géantes",
    ],
    keyPattern: [
      "sujet > 50 ans",
      "céphalées temporales + claudication de la mâchoire",
      "VS très élevée (≥ 50 mm/h)",
      "risque de cécité irréversible",
    ],
    ecosClue: "Patient > 50 ans + céphalées temporales + claudication de la mâchoire + artère temporale indurée → Horton. URGENCE amaurose fugace → corticoïdes IMMÉDIATS SANS attendre la BAT pour préserver la vue !",
    explanation: "Vascularite la plus fréquente chez le sujet âgé. Atteinte des branches de la carotide externe (artères temporales, ophtalmiques). La BAT confirme mais NE DOIT PAS retarder les corticoïdes si risque de cécité. Souvent associée à une PPR. Traitement prolongé (≥ 2 ans). Horton > 50 ans (carotide externe) vs Takayasu < 40 ans (aorte et gros troncs).",
    wrongSymptoms: [
      "aphtes buccaux récidivants",
      "déficit musculaire + CPK élevées",
      "anti-ADN natif positif",
      "fièvre périodique + sérite sans auto-Ac",
    ]
  },

  /* ══════════════════════════════════════════════════
     13. MALADIE DE TAKAYASU
  ══════════════════════════════════════════════════ */
  {
    id: 13,
    name: "Maladie de Takayasu",
    abbr: "TAK",
    category: "Vascularite (gros vaisseaux)",
    color: "#1d4ed8",
    symptoms: [
      "FEMME JEUNE (< 40 ans)",
      "claudication des membres supérieurs à l'effort",
      "abolition d'un ou plusieurs pouls périphériques",
      "asymétrie tensionnelle > 10 mmHg entre les deux bras",
      "souffles vasculaires (sous-claviers, carotides, aorte)",
      "HTA réno-vasculaire (sténose artère rénale)",
      "syndrome inflammatoire (VS/CRP élevées)",
      "angio-IRM / angio-TDM : épaississement pariétal aortique",
    ],
    keyPattern: [
      "femme < 40 ans",
      "abolition des pouls membres supérieurs",
      "asymétrie tensionnelle entre les deux bras > 10 mmHg",
      "souffles vasculaires multiples",
    ],
    ecosClue: "Femme jeune < 40 ans + bras sans pouls + asymétrie tensionnelle + souffles vasculaires → Takayasu ('maladie des femmes sans pouls'). Horton > 50 ans (artères temporales) vs Takayasu < 40 ans (aorte et gros troncs).",
    explanation: "Aorto-artérite granulomateuse touchant l'aorte et ses branches primaires (carotides, sous-clavières, artères rénales). Diagnostic : imagerie vasculaire (angio-IRM ou PET-scanner). Phase initiale : syndrome inflammatoire. Phase tardive : ischémie d'aval. Corticothérapie + immunosuppresseurs ± revascularisation. Surveillance cardiaque (artères coronaires).",
    wrongSymptoms: [
      "aphtes génitaux",
      "uvéite à hypopion",
      "CPK élevées + déficit musculaire",
      "test de pathergie",
    ]
  },

  /* ══════════════════════════════════════════════════
     14. GRANULOMATOSES SYSTÉMIQUES (SARCOÏDOSE)
  ══════════════════════════════════════════════════ */
  {
    id: 14,
    name: "Sarcoïdose (Granulomatoses Systémiques)",
    abbr: "GS",
    category: "Granulomatose",
    color: "#a855f7",
    symptoms: [
      "adénopathies hilaires bilatérales SYMÉTRIQUES (non compressives)",
      "érythème noueux",
      "uvéite antérieure granulomateuse (risque de cécité)",
      "paralysie faciale périphérique",
      "hypercalciurie (> hypercalcémie)",
      "ECA élevée (reflet de la masse granulomateuse)",
      "granulomes épithélioïdes et gigantocellulaires SANS nécrose caséeuse",
      "anergie tuberculinique (IDR négative)",
      "alvéolite lymphocytaire CD4+ au LBA (CD4/CD8 > 3,5)",
      "lupus pernio (infiltrat nasal violacé)",
      "fibrose pulmonaire (stade IV — irréversible)",
    ],
    keyPattern: [
      "adénopathies hilaires bilatérales symétriques",
      "érythème noueux",
      "uvéite",
      "ECA élevée + hypercalciurie",
      "granulomes NON caséeux (sans nécrose)",
    ],
    ecosClue: "Syndrome de LÖFGREN = adénopathies hilaires + érythème noueux + arthralgies des chevilles → sarcoïdose (guérison spontanée 80 %). Syndrome de HEERFORDT = uvéite + parotidite + paralysie faciale. EN ALGÉRIE : toujours ÉLIMINER LA TUBERCULOSE avant de conclure !",
    explanation: "Granulomes SANS nécrose caséeuse (≠ tuberculose). Biopsie la plus simple : BGSA. ECA = marqueur de masse, non spécifique. En Algérie (endémie TB) : tubages gastriques + IDR obligatoires avant de conclure. Ne jamais biopsier un érythème noueux pour prouver la sarcoïdose (pas de granulome dans l'érythème noueux — il est la lésion d'hypersensibilité). BAV complet dans la sarcoïdose cardiaque = urgence.",
    wrongSymptoms: [
      "aphtes buccaux récidivants",
      "anti-ADN natif positif",
      "sclérodactylie",
      "livedo reticularis",
    ]
  },

  /* ══════════════════════════════════════════════════
     15. MALADIES AUTO-INFLAMMATOIRES (FMF)
  ══════════════════════════════════════════════════ */
  {
    id: 15,
    name: "Maladies Auto-Inflammatoires (FMF)",
    abbr: "MAI",
    category: "Auto-inflammatoire",
    color: "#f97316",
    symptoms: [
      "fièvre récurrente périodique (accès 12–72h, régression SPONTANÉE)",
      "douleurs abdominales pseudo-chirurgicales (péritonite aseptique)",
      "pleurésie aseptique récidivante",
      "pseudo-érysipèle de la cheville",
      "arthrite des grosses articulations",
      "CRP TRÈS élevée pendant les accès (≠ lupus où CRP est souvent normale)",
      "normalisation biologique COMPLÈTE entre les accès",
      "ABSENCE d'auto-anticorps",
      "mutation du gène MEFV (pyrine) — M694V la plus sévère",
      "transmission autosomique RÉCESSIVE",
      "réponse spectaculaire à la COLCHICINE",
      "amylose AA = complication tardive (protéinurie → IRT)",
    ],
    keyPattern: [
      "fièvre périodique brève récurrente (spontanément résolutive)",
      "douleurs abdominales + sérite",
      "pseudo-érysipèle de la cheville",
      "PAS d'auto-anticorps",
      "réponse à la colchicine",
    ],
    ecosClue: "Patient algérien/méditerranéen + fièvre récurrente brève + douleurs abdominales + sérite + CRP explosive + PAS d'auto-Ac → FMF. COLCHICINE À VIE même sans crises (prévient l'amylose AA). MAI ≠ maladie auto-immune (immunité innée, inflammasome, IL-1).",
    explanation: "La FMF est la MAI prototype en Algérie (bassin méditerranéen). Maladie de l'immunité INNÉE (inflammasome → IL-1β), transmission autosomique récessive (gène MEFV). Différence clé : CRP très élevée pendant les accès (≠ lupus). Colchicine prévient les crises ET l'amylose AA. Complication : amylose AA rénale. Pseudo-appendicite = piège (éviter chirurgie inutile). Anti-IL1 si résistance à la colchicine.",
    wrongSymptoms: [
      "anti-ADN natif positif",
      "sclérodactylie progressive",
      "xérophtalmie chronique",
      "purpura vasculaire ANCA+",
    ]
  },

  /* ══════════════════════════════════════════════════
     16. AMYLOSE SYSTÉMIQUE
  ══════════════════════════════════════════════════ */
  {
    id: 16,
    name: "Amylose Systémique",
    abbr: "AMY",
    category: "Dépôts protéiques",
    color: "#64748b",
    symptoms: [
      "MACROGLOSSIE (grosse langue — quasi-pathognomonique de l'amylose AL)",
      "purpura péri-orbitaire (yeux de panda / signe du râteau — amylose AL)",
      "syndrome du canal carpien BILATÉRAL",
      "syndrome néphrotique (protéinurie massive — AL et AA)",
      "reins NORMAUX ou AUGMENTÉS malgré l'IRT (piège !)",
      "cardiomyopathie RESTRICTIVE (AL et ATTR)",
      "DISSOCIATION : microvoltage à l'ECG + septum épais à l'écho",
      "neuropathie végétative (hypotension orthostatique)",
      "hépatomégalie ferme",
      "amylose AL : gammapathie monoclonale / myélome (chercher IEP)",
      "amylose AA : complication MAI chroniques (FMF, TB, PR) — rein++",
      "amylose ATTR : scintigraphie osseuse avec fixation cardiaque intense",
      "rouge Congo : biréfringence vert-jaune pomme en lumière polarisée",
    ],
    keyPattern: [
      "macroglossie (AL)",
      "purpura péri-orbitaire (AL)",
      "syndrome néphrotique + cardiomyopathie restrictive",
      "dissociation ECG/écho (microvoltage + septum épais)",
      "rouge Congo positif",
    ],
    ecosClue: "Syndrome néphrotique + cardiopathie restrictive + MACROGLOSSIE → Amylose AL (chercher un myélome). FMF non traitée + protéinurie → Amylose AA. PIÈGE : microvoltage ECG + HVG à l'écho = amylose cardiaque (ne pas traiter pour une HTAG).",
    explanation: "Amylose = dépôts extracellulaires en feuillets bêta-plissés. AL (chaînes légères d'Ig) : macroglossie + yeux de panda + cardiomyopathie + rein → chercher un myélome. AA (protéine SAA) : rein surtout (syndrome néphrotique), contexte inflammatoire chronique (FMF non traitée, TB, PR). ATTR (transthyrétine) : sujet âgé > 75 ans, cardio + neuropathie, scintigraphie osseuse spécifique. Biopsie simple : graisse abdominale ou BGSA.",
    wrongSymptoms: [
      "uvéite bilatérale",
      "aphtes génitaux récidivants",
      "phénomène de Raynaud",
      "test de pathergie",
    ]
  },

  /* ══════════════════════════════════════════════════
     17. DÉFICITS IMMUNITAIRES PRIMITIFS
  ══════════════════════════════════════════════════ */
  {
    id: 17,
    name: "Déficits Immunitaires Primitifs",
    abbr: "DIP",
    category: "Immunodéficience",
    color: "#0ea5e9",
    symptoms: [
      "infections récurrentes à germes ENCAPSULÉS (Pneumocoque, Haemophilus) — déficit humoral",
      "infections OPPORTUNISTES (Pneumocystis, Candida, CMV, Aspergillus) — déficit cellulaire",
      "hypogammaglobulinémie (DICV — plus fréquent des DIP de l'adulte)",
      "absence totale de LB (CD19/20) : agammaglobulinémie de BRUTON (garçons dès 6 mois)",
      "absence thymus + hypocalcémie + cardiopathie : syndrome de DiGEORGE",
      "abcès à Staphylocoque et Aspergillus + granulomes : CGD",
      "> 8 otites/an ou > 2 pneumonies/an ou > 2 sinusites/an",
      "infections récurrentes à Neisseria méningitidis : déficit C5–C9",
      "choc anaphylactique transfusionnel : déficit sélectif en IgA",
      "vaccins vivants = CONTRE-INDIQUÉS si déficit T ou B sévère",
    ],
    keyPattern: [
      "infections récurrentes / opportunistes",
      "germes inhabituels ou localisations atypiques",
      "hypogammaglobulinémie",
      "lymphopénie T (CD4) ou absence de LB",
    ],
    ecosClue: "Infections récurrentes à germes encapsulés + hypogammaglobulinémie + adulte → DICV. Garçon + 0 LB dès 6 mois → Bruton. Déficit T → infections opportunistes (Pneumocystis, CMV, Candida). Vaccins vivants = CI ABSOLUE si déficit T ou B sévère !",
    explanation: "DIP humoraux (70 % des DIP) : infections bactériennes récurrentes à germes encapsulés. DICV : le plus fréquent chez l'adulte, risque de lymphome et de maladies auto-immunes. Bruton : garçon, infections dès 6 mois (après disparition des IgG maternelles), absence totale de LB. DiGeorge : triade thymus + parathyroïdes + coeur. CGD : défaut d'explosion oxydative des PNN. Traitement : IgIV pour les déficits humoraux (objectif IgG > 5–8 g/L). Seul traitement curatif du DICS : greffe de moelle osseuse.",
    wrongSymptoms: [
      "rash malaire photosensible",
      "sclérodactylie progressive",
      "aphtes génitaux cicatrisants",
      "ECA élevée + adénopathies hilaires",
    ]
  },

];
