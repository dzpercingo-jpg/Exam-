// ====== COURS COMPTABILITÉ L2 — DONNÉES ======
// Compilées à partir des cours, exercices et de l'examen corrigé du repo.

export type Theme = "tva" | "achats" | "amort" | "orga" | "general";

export const THEMES: Record<Theme, { label: string; emoji: string; color: string }> = {
  tva: { label: "TVA", emoji: "💸", color: "from-fuchsia-500 to-violet-600" },
  achats: { label: "Achats / Ventes", emoji: "🧾", color: "from-amber-400 to-orange-500" },
  amort: { label: "Amortissements", emoji: "📉", color: "from-cyan-400 to-blue-500" },
  orga: { label: "Organisation Compta", emoji: "📚", color: "from-emerald-400 to-teal-500" },
  general: { label: "Général", emoji: "🧠", color: "from-pink-400 to-rose-500" },
};

// --------- FLASHCARDS (recto/verso) — Hack #1 récupération + Hack #2 Leitner ---------
export type Flashcard = {
  id: string;
  theme: Theme;
  q: string;
  a: string;
  hint?: string;
};

export const FLASHCARDS: Flashcard[] = [
  // ===== TVA =====
  { id: "tva-01", theme: "tva", q: "Quel est le compte de la TVA collectée (PCG) ?", a: "44571 — TVA collectée. Au CRÉDIT lors d'une vente." },
  { id: "tva-02", theme: "tva", q: "Quel compte pour la TVA déductible sur autres biens et services ?", a: "44566 — TVA déductible sur ABS. Au DÉBIT lors d'un achat." },
  { id: "tva-03", theme: "tva", q: "Quel compte pour la TVA déductible sur immobilisations ?", a: "44562 — TVA déductible sur immobilisations." },
  { id: "tva-04", theme: "tva", q: "Quel compte si TVA collectée > TVA déductible ?", a: "44551 — TVA à décaisser (dette envers l'État)." },
  { id: "tva-05", theme: "tva", q: "Quel compte si TVA déductible > TVA collectée ?", a: "44567 — Crédit de TVA à reporter (créance sur l'État)." },
  { id: "tva-06", theme: "tva", q: "TVA est-elle une charge pour l'entreprise ?", a: "NON. Elle est une dette (collectée) ou une créance (déductible). Elle n'est une charge que pour le consommateur final.", hint: "compte de tiers" },
  { id: "tva-07", theme: "tva", q: "Taux de TVA en France (2014+) ?", a: "Normal 20%, intermédiaire 10%, réduit 5,5%, super-réduit 2,1%." },
  { id: "tva-08", theme: "tva", q: "Taux de TVA en Algérie ?", a: "Standard 19%, réduit 9%." },
  { id: "tva-09", theme: "tva", q: "Fait générateur et exigibilité pour livraison de biens ?", a: "Délivrance du bien (livraison). Que ce soit comptant ou à crédit." },
  { id: "tva-10", theme: "tva", q: "Fait générateur et exigibilité pour prestations de services ?", a: "Fait générateur : exécution. Exigibilité : ENCAISSEMENT du prix." },
  { id: "tva-11", theme: "tva", q: "Acquisition intracommunautaire (France) : règle TVA ?", a: "Auto-liquidation : on collecte ET on déduit la même TVA sur la même déclaration. Impact NEUTRE." },
  { id: "tva-12", theme: "tva", q: "Livraison intracommunautaire (vente vers UE) : TVA ?", a: "Exonérée (idem export hors UE)." },
  { id: "tva-13", theme: "tva", q: "Comment passer du TTC au HT avec TVA 20% ?", a: "HT = TTC × 100/120 = TTC ÷ 1,20. La TVA est TTC × 20/120." },
  { id: "tva-14", theme: "tva", q: "Quand l'entreprise française paie-t-elle la TVA ?", a: "Entre le 15 et le 24 du mois suivant (régime du réel normal)." },
  { id: "tva-15", theme: "tva", q: "Imprimé fiscal de TVA en France ? En Algérie ?", a: "France = CA3. Algérie = G50." },
  { id: "tva-16", theme: "tva", q: "Si la TVA déductible est supérieure à la collectée, que se passe-t-il en pratique ?", a: "On a un crédit de TVA à reporter sur la déclaration suivante. Pas d'écriture de paiement." },
  { id: "tva-17", theme: "tva", q: "Écriture de TVA à décaisser quand collectée > déductible (fin de mois) :", a: "Débit 44571 (collectée), Crédit 44566 (déductible) + 44562 (immo) + 44551 (à décaisser)." },
  { id: "tva-18", theme: "tva", q: "Écriture du paiement de la TVA :", a: "Débit 44551 (TVA à décaisser), Crédit 512 (Banque)." },
  { id: "tva-19", theme: "tva", q: "Compte 4452 et 4453 (France) ?", a: "4452 = TVA collectée intracom. 4453 = TVA collectée import." },
  { id: "tva-20", theme: "tva", q: "TVA non déductible sur véhicule de tourisme : que devient-elle ?", a: "Elle s'incorpore au prix d'achat (donc au compte d'immobilisation 218..). Elle n'est PAS un impôt comptabilisé séparément." },

  // ===== ACHATS / VENTES =====
  { id: "av-01", theme: "achats", q: "Compte d'achat de marchandises (PCG) ?", a: "607 — Achats de marchandises (au DÉBIT)." },
  { id: "av-02", theme: "achats", q: "Compte de vente de marchandises (PCG) ?", a: "707 — Ventes de marchandises (au CRÉDIT)." },
  { id: "av-03", theme: "achats", q: "Comptes 600 et 700 ? (SCF Algérie)", a: "600 = Achats de marchandises (PCG 607). 700 = Ventes de marchandises (PCG 707)." },
  { id: "av-04", theme: "achats", q: "Compte fournisseur ? Compte client ?", a: "401 = Fournisseur (passif/dette). 411 = Client (actif/créance)." },
  { id: "av-05", theme: "achats", q: "Différence facture de doit / facture d'avoir ?", a: "Doit = facture classique d'achat/vente. Avoir = correction, retour, ou réduction supplémentaire." },
  { id: "av-06", theme: "achats", q: "Les RRR (Remise, Rabais, Ristourne) sur la facture initiale : se comptabilisent-ils ?", a: "NON. On enregistre directement le NET COMMERCIAL. Les RRR ne se comptabilisent PAS sur facture de doit." },
  { id: "av-07", theme: "achats", q: "Et sur une facture d'avoir portant exclusivement sur des RRR ?", a: "OUI : on les enregistre dans 709 (chez vendeur) ou 609 (chez acheteur). Avec impact TVA et créance/dette." },
  { id: "av-08", theme: "achats", q: "Que veut dire 'Remise' ?", a: "Réduction commerciale en raison de la quantité ou de la nature du client." },
  { id: "av-09", theme: "achats", q: "Que veut dire 'Rabais' ?", a: "Réduction commerciale pour compenser un retard de livraison ou un défaut." },
  { id: "av-10", theme: "achats", q: "Que veut dire 'Ristourne' ?", a: "Réduction commerciale pour fidélité, calculée sur le CA HT d'une période." },
  { id: "av-11", theme: "achats", q: "Que veut dire 'Escompte' ? Quel type de réduction ?", a: "Réduction FINANCIÈRE pour paiement comptant ou avant échéance. Toujours comptabilisée." },
  { id: "av-12", theme: "achats", q: "Compte d'escompte accordé (vendeur, PCG) ?", a: "665 — Escomptes accordés (charge financière). En SCF : 668." },
  { id: "av-13", theme: "achats", q: "Compte d'escompte obtenu (acheteur, PCG) ?", a: "765 — Escomptes obtenus (produit financier). En SCF : 768." },
  { id: "av-14", theme: "achats", q: "Ordre de calcul des réductions sur facture ?", a: "1) Remise, 2) Rabais, 3) Ristourne (chacune sur le NC précédent en CASCADE), 4) Escompte (sur le dernier net commercial)." },
  { id: "av-15", theme: "achats", q: "Sur quoi se calcule la TVA ?", a: "Sur le DERNIER NET (commercial ou financier après escompte)." },
  { id: "av-16", theme: "achats", q: "Comptes 4091 et 4191 ?", a: "4091 = Avances et acomptes versés au fournisseur (créance). 4191 = Avances/acomptes reçus du client (dette)." },
  { id: "av-17", theme: "achats", q: "Différence avance / acompte / arrhes ?", a: "Avance = avant exécution, remboursable. Acompte = après début d'exécution. Arrhes = perdues si annulation client (ou doublées si annulation fournisseur)." },
  { id: "av-18", theme: "achats", q: "Inventaire permanent vs intermittent ?", a: "Permanent (Algérie/SCF) : stocks mouvementés à chaque entrée/sortie. Intermittent (France/PCG) : régularisation en fin d'exercice seulement." },
  { id: "av-19", theme: "achats", q: "Port forfaitaire : régime TVA ?", a: "Soumis au MÊME taux que les marchandises transportées." },
  { id: "av-20", theme: "achats", q: "Port débours conditions départ : régime TVA ?", a: "TVA à 20% (France) / 19% (Algérie) sur le port, quel que soit le taux des marchandises." },
  { id: "av-21", theme: "achats", q: "Écriture achat de marchandises 1000€ HT, TVA 20%, à crédit (PCG) :", a: "D 607 : 1000 / D 44566 : 200 / C 401 : 1200." },
  { id: "av-22", theme: "achats", q: "Écriture vente de marchandises 1500€ HT, TVA 20%, à crédit :", a: "D 411 : 1800 / C 707 : 1500 / C 44571 : 300." },
  { id: "av-23", theme: "achats", q: "Compte 6097 et 7097 ?", a: "6097 = RRR obtenus sur achats de marchandises. 7097 = RRR accordés sur ventes." },

  // ===== AMORTISSEMENTS =====
  { id: "am-01", theme: "amort", q: "Définition de l'amortissement ?", a: "Constatation comptable de la perte de valeur prévisible d'une immobilisation à travers le temps (corporelles et incorporelles)." },
  { id: "am-02", theme: "amort", q: "Compte de dotation aux amortissements ?", a: "681 — Dotation aux amortissements (charge, au DÉBIT)." },
  { id: "am-03", theme: "amort", q: "Compte d'amortissement cumulé au bilan ?", a: "28x — Amortissement d'immobilisation (au CRÉDIT)." },
  { id: "am-04", theme: "amort", q: "L'amortissement se calcule-t-il sur la valeur HT ou TTC ?", a: "Toujours sur la valeur HT (sauf TVA non déductible incorporée)." },
  { id: "am-05", theme: "amort", q: "Formule taux amortissement linéaire ?", a: "Taux = 100 / durée d'amortissement (en années)." },
  { id: "am-06", theme: "amort", q: "Formule base amortissable ?", a: "Base = Valeur brute (HT) − Valeur résiduelle. Valeur résiduelle = Prix de cession prévisionnel − Coût de vente." },
  { id: "am-07", theme: "amort", q: "Prorata : comment se calcule-t-il en linéaire ?", a: "En NOMBRE DE JOURS. Mois de 30 jours, année de 360 jours." },
  { id: "am-08", theme: "amort", q: "Prorata : comment se calcule-t-il en dégressif ?", a: "Par MOIS ENTIER (mois de la mise en service compté en entier)." },
  { id: "am-09", theme: "amort", q: "Coefficients dégressifs (France) ?", a: "Durée 3-4 ans : 1,25. Durée 5-6 ans : 1,75. Durée > 6 ans : 2,25." },
  { id: "am-10", theme: "amort", q: "Formule taux dégressif ?", a: "Taux dégressif = Taux linéaire × Coefficient dégressif." },
  { id: "am-11", theme: "amort", q: "Base amortissable en dégressif chaque année ?", a: "C'est la VNC de fin d'année précédente (= base de N+1)." },
  { id: "am-12", theme: "amort", q: "Quand bascule-t-on dégressif → linéaire ?", a: "Quand le taux linéaire restant > taux dégressif. Concrètement : taux dégressif vs 100/(années restantes)." },
  { id: "am-13", theme: "amort", q: "Formule VNC ?", a: "VNC = Valeur brute − Cumul des amortissements." },
  { id: "am-14", theme: "amort", q: "Que vaut la dernière VNC d'un plan ?", a: "Elle correspond à la valeur résiduelle (ou 0 si pas de VR)." },
  { id: "am-15", theme: "amort", q: "Amortissement en unité d'œuvre : principe ?", a: "Annuité = Base × (production de l'année / production totale prévue). Reflète l'usage réel." },
  { id: "am-16", theme: "amort", q: "Écriture annuelle de la dotation ?", a: "D 681 (Dotation aux amortissements) / C 281x (Amortissement immobilisation). Date 31/12/N." },
  { id: "am-17", theme: "amort", q: "Les RRR et l'escompte se comptabilisent-ils sur facture d'immobilisation ?", a: "NON. Ni les RRR ni l'escompte ne se comptabilisent sur les acquisitions d'immobilisations." },
  { id: "am-18", theme: "amort", q: "Exemple linéaire : machine 11000€ HT, 5 ans, VR 1000€, achat 15/03/N. Annuité N ?", a: "Base = 10000. Taux 20%. Prorata = 285j (15/03→31/12). Annuité N = 10000 × 20% × 285/360 = 1583,33€." },
  { id: "am-19", theme: "amort", q: "Exemple dégressif : machine 10000€ HT, 4 ans, achat 15/03/N. Annuité N ?", a: "Taux = 25% × 1,25 = 31,25%. Prorata = 10 mois. Annuité N = 10000 × 31,25% × 10/12 = 2604,17€." },
  { id: "am-20", theme: "amort", q: "Mode dégressif sur durée 5 ans ?", a: "Taux dégressif = 20% × 1,75 = 35%. Très utilisé pour le matériel industriel." },

  // ===== ORGANISATION COMPTABLE =====
  { id: "or-01", theme: "orga", q: "Cycle comptable de A à Z ?", a: "Opération → Journal (chrono) → Grand livre (par compte) → Balance (vérif) → Bilan + Compte de résultat." },
  { id: "or-02", theme: "orga", q: "Combien de classes comptables ? Lesquelles vont au bilan ?", a: "7 classes. Classes 1 à 5 → BILAN. Classes 6 (charges) et 7 (produits) → COMPTE DE RÉSULTAT." },
  { id: "or-03", theme: "orga", q: "Formule fondamentale en fin d'exercice ?", a: "Actifs − Passifs = Produits − Charges = Résultat comptable." },
  { id: "or-04", theme: "orga", q: "Règle débit/crédit pour actifs et charges ?", a: "Augmentation = DÉBIT, Diminution = CRÉDIT." },
  { id: "or-05", theme: "orga", q: "Règle débit/crédit pour passifs et produits ?", a: "Augmentation = CRÉDIT, Diminution = DÉBIT." },
  { id: "or-06", theme: "orga", q: "Compte 512 ?", a: "512 = Banque (actif circulant, classe 5 — disponibilités)." },
  { id: "or-07", theme: "orga", q: "Compte 101 ?", a: "101 = Capital social (passif, capitaux propres, classe 1)." },
  { id: "or-08", theme: "orga", q: "Compte 164 ?", a: "164 = Emprunts (passif, dette financière, classe 1)." },
  { id: "or-09", theme: "orga", q: "Que sont les VMP ?", a: "Valeurs Mobilières de Placement = actions/obligations détenues pour réaliser une plus-value (actif circulant, classe 5)." },
  { id: "or-10", theme: "orga", q: "Titres de participation : où ?", a: "Immobilisations financières (classe 2). Détenues pour CONTRÔLER une autre entreprise." },
  { id: "or-11", theme: "orga", q: "Report à nouveau : c'est quoi ?", a: "Résultat de l'exercice précédent non encore affecté par l'AG. Au 01/01/N+1, le bénéfice de N y est automatiquement transféré." },
  { id: "or-12", theme: "orga", q: "Réserves : c'est quoi ?", a: "Bénéfices des années antérieures décidés non distribués (mis en réserve par décision)." },
  { id: "or-13", theme: "orga", q: "Loyer : charge ou immobilisation ?", a: "CHARGE (compte de résultat, compte 613)." },
  { id: "or-14", theme: "orga", q: "Intérêts bancaires : où ?", a: "Compte de résultat. 661 (charge financière) ou 762 (produit financier)." },
  { id: "or-15", theme: "orga", q: "Dépôt et cautionnement versé : où ?", a: "Immobilisations financières (classe 2)." },
  { id: "or-16", theme: "orga", q: "Total débit ≠ Total crédit dans la balance : verdict ?", a: "ERREUR. Le total des mouvements débit doit toujours = total des mouvements crédit. Idem pour les soldes." },
  { id: "or-17", theme: "orga", q: "Perte de change : où ?", a: "Charge financière (compte 666)." },
  { id: "or-18", theme: "orga", q: "Gain de change : où ?", a: "Produit financier (compte 766)." },
  { id: "or-19", theme: "orga", q: "Que vaut un bilan d'ouverture si on apporte 250 000€ en banque ?", a: "Actif : Banque 250 000. Passif : Capital 250 000. Total = 250 000." },
  { id: "or-20", theme: "orga", q: "Charges sociales (salaires) : compte ?", a: "641 = Rémunérations du personnel. 645 = Charges de sécurité sociale et de prévoyance." },

  // ===== GÉNÉRAL / MNÉMO =====
  { id: "g-01", theme: "general", q: "Acronyme RRRE ?", a: "Remise, Rabais, Ristourne, Escompte. Ordre de calcul des réductions." },
  { id: "g-02", theme: "general", q: "Acronyme CDF (TVA) ?", a: "Collectée − Déductible = à décaisser ou crédit à rapporter. Mémoriser : CDF = 'Côté Dette Final'." },
  { id: "g-03", theme: "general", q: "44571, 44566, 44562, 44551, 44567 — comment retenir ?", a: "44571 Collectée (1=I=vente livrée). 44566 ABS Déductible. 44562 Immo déductible. 44551 à décaisser. 44567 crédit à reporter." },
  { id: "g-04", theme: "general", q: "Phrase mnémo pour amortissement linéaire ?", a: "'BTP' : Base × Taux × Prorata-jours/360." },
  { id: "g-05", theme: "general", q: "Phrase mnémo pour amortissement dégressif ?", a: "'V T C' : VNC précédente × Taux dégressif × Coef-prorata-mois/12 (1ère année seulement)." },
  { id: "g-06", theme: "general", q: "Quand un retour de marchandise est-il enregistré ?", a: "Sur facture d'avoir → annule l'achat/vente initial(e) et la TVA correspondante. RRR distincts ne sont PAS comptabilisés sur le retour." },
  { id: "g-07", theme: "general", q: "Différence taxe vs impôt ?", a: "Impôt = sans contrepartie directe (TVA, IS). Taxe = contrepartie d'un service public (taxe foncière)." },
  { id: "g-08", theme: "general", q: "À voix haute : explique en 30s la différence entre charge et immobilisation.", a: "Charge = consommée dans l'année (compte 6, va au CR). Immobilisation = bien durable >1 an (compte 2, va au bilan, s'amortit)." },
];

// --------- QCM (Hack #3 interleaving + Hack #4 amorçage) ---------
export type QCM = {
  id: string;
  theme: Theme;
  q: string;
  options: string[];
  correct: number; // index
  why: string;
};

export const QCMS: QCM[] = [
  {
    id: "q-01",
    theme: "tva",
    q: "Une entreprise française vend 1500€ HT à un client français (TVA 20%) et achète 800€ HT en France (TVA 20%). TVA à décaisser ?",
    options: ["140€", "160€", "300€", "100€"],
    correct: 0,
    why: "Collectée 300, Déductible 160 → 300 − 160 = 140€.",
  },
  {
    id: "q-02",
    theme: "tva",
    q: "Acquisition intracom de 1800€ HT (TVA 20%). Impact sur la TVA à payer ?",
    options: ["+ 360€", "− 360€", "Neutre (0)", "+ 720€"],
    correct: 2,
    why: "Auto-liquidation : 360 collectés ET 360 déductibles → impact 0.",
  },
  {
    id: "q-03",
    theme: "tva",
    q: "Vente d'une prestation de service à crédit en janvier, encaissée en février. Quand est exigible la TVA ?",
    options: ["Janvier (livraison)", "Février (encaissement)", "Mars (suivi)", "Jamais"],
    correct: 1,
    why: "Pour les prestations de services, l'exigibilité = encaissement.",
  },
  {
    id: "q-04",
    theme: "tva",
    q: "Compte de TVA déductible sur immobilisations ?",
    options: ["44566", "44571", "44562", "44567"],
    correct: 2,
    why: "44562 = TVA déductible sur immobilisations.",
  },
  {
    id: "q-05",
    theme: "achats",
    q: "Marchandise 1000€ HT, Remise 5%, Rabais 2%, Escompte 3%, TVA 20%. Net à payer TTC ?",
    options: ["1083,68€", "1140,00€", "1115,00€", "1064,00€"],
    correct: 0,
    why: "1000 − 5% = 950 ; 950 − 2% = 931 ; 931 − 3% = 903,07 ; +20% = 1083,68€.",
  },
  {
    id: "q-06",
    theme: "achats",
    q: "Sur quoi calcule-t-on la TVA dans une facture avec escompte ?",
    options: [
      "Sur le prix brut",
      "Sur le net commercial avant escompte",
      "Sur le net financier (après escompte)",
      "Sur le TTC",
    ],
    correct: 2,
    why: "TVA = dernier net (après réductions commerciales et escompte).",
  },
  {
    id: "q-07",
    theme: "achats",
    q: "Une remise figurant sur la facture de doit doit-elle être enregistrée ?",
    options: [
      "Oui, au compte 609",
      "Oui, au compte 709",
      "Non, on enregistre directement le net commercial",
      "Oui, à part en charge",
    ],
    correct: 2,
    why: "Les RRR sur facture initiale ne sont pas comptabilisés : on saisit le net commercial.",
  },
  {
    id: "q-08",
    theme: "achats",
    q: "Compte d'escompte obtenu chez l'acheteur (PCG) ?",
    options: ["665", "668", "765", "601"],
    correct: 2,
    why: "765 = Escomptes obtenus (produit financier).",
  },
  {
    id: "q-09",
    theme: "amort",
    q: "Machine 75 000€ HT, durée 5 ans, valeur résiduelle 5000€, mise en service 01/01/N. Annuité linéaire ?",
    options: ["15 000€", "14 000€", "12 500€", "13 500€"],
    correct: 1,
    why: "Base = 75000 − 5000 = 70000 ; Taux = 20% ; Annuité = 70000 × 20% = 14000€/an.",
  },
  {
    id: "q-10",
    theme: "amort",
    q: "Machine 10 000€ HT, durée 4 ans, dégressif (coef 1,25), achat 01/01/N. Annuité N ?",
    options: ["2500€", "3125€", "2604€", "1875€"],
    correct: 1,
    why: "Taux = 25% × 1,25 = 31,25% ; Annuité = 10000 × 31,25% = 3125€ (pas de prorata car 01/01).",
  },
  {
    id: "q-11",
    theme: "amort",
    q: "Le prorata en amortissement linéaire se calcule en :",
    options: ["Mois entiers", "Jours (mois de 30, année 360)", "Trimestres", "Au choix"],
    correct: 1,
    why: "Linéaire = jours, mois de 30, année de 360. Dégressif = mois entiers.",
  },
  {
    id: "q-12",
    theme: "amort",
    q: "Coefficient dégressif pour une durée de 5 à 6 ans ?",
    options: ["1,25", "1,75", "2,25", "2,5"],
    correct: 1,
    why: "Durée 3-4 → 1,25 ; 5-6 → 1,75 ; >6 → 2,25.",
  },
  {
    id: "q-13",
    theme: "orga",
    q: "L'enregistrement chronologique des opérations s'appelle :",
    options: ["Le grand livre", "Le journal", "La balance", "Le bilan"],
    correct: 1,
    why: "Journal = chronologique. Grand livre = par compte. Balance = synthèse de contrôle.",
  },
  {
    id: "q-14",
    theme: "orga",
    q: "Si on achète 1000€ de marchandises au comptant, quel est l'impact sur le résultat ?",
    options: ["Diminution 1000€", "Augmentation 1000€", "Aucun (juste structure du patrimoine)", "Diminution 200€"],
    correct: 0,
    why: "Achat de marchandises = charge → diminue le résultat de 1000€ HT.",
  },
  {
    id: "q-15",
    theme: "orga",
    q: "Apport de capital de 30 000€ déposé en banque. Écriture ?",
    options: [
      "D 101 / C 512 (30 000)",
      "D 512 / C 101 (30 000)",
      "D 411 / C 707 (30 000)",
      "D 607 / C 401 (30 000)",
    ],
    correct: 1,
    why: "Banque (actif) augmente → débit 512. Capital (passif) augmente → crédit 101.",
  },
  {
    id: "q-16",
    theme: "tva",
    q: "Crédit de TVA à reporter en janvier de 420€. En février, collectée 400€, déductible 0€. Que reste-t-il ?",
    options: ["TVA à décaisser 20€", "Crédit à reporter 20€", "Crédit à reporter 820€", "TVA à décaisser 400€"],
    correct: 1,
    why: "400 − 420 = −20 → encore un crédit à reporter de 20€.",
  },
  {
    id: "q-17",
    theme: "achats",
    q: "Compte 4091 ?",
    options: [
      "Avances clients reçues",
      "Avances versées aux fournisseurs",
      "TVA déductible",
      "Effets à payer",
    ],
    correct: 1,
    why: "4091 = Fournisseurs — avances et acomptes versés sur commandes.",
  },
  {
    id: "q-18",
    theme: "achats",
    q: "Inventaire intermittent : qui le pratique généralement ?",
    options: ["Algérie (SCF)", "France (PCG)", "Tous les pays", "Aucun"],
    correct: 1,
    why: "France = PCG = intermittent. Algérie = SCF = permanent (mouvement à chaque achat/vente).",
  },
  {
    id: "q-19",
    theme: "general",
    q: "Une vente d'un produit fini français à un client espagnol (intracom) : TVA collectée ?",
    options: ["20%", "5,5%", "Exonérée (livraison intracom)", "10%"],
    correct: 2,
    why: "Livraisons intracom = exonérées (le client espagnol auto-liquidera).",
  },
  {
    id: "q-20",
    theme: "general",
    q: "Quel compte si une entreprise française revend une marchandise à un client français ?",
    options: ["707 + 44571", "607 + 44566", "707 + 44567", "411 seul"],
    correct: 0,
    why: "Vente de marchandise → 707, et TVA collectée → 44571.",
  },
];

// --------- DIAGNOSTIC : titres de chapitres → questions instantanées ---------
export const CHAPTERS = [
  { id: "c1", theme: "orga" as Theme, title: "Bilan / Compte de résultat", question: "Cite les 5 grandes masses de l'actif et les 3 du passif." },
  { id: "c2", theme: "orga" as Theme, title: "Journal, grand livre, balance", question: "Décris en 30 s le cycle comptable A→Z." },
  { id: "c3", theme: "tva" as Theme, title: "Mécanisme de la TVA", question: "Quelle est la TVA à décaisser si collectée 350 et déductible 200 ?" },
  { id: "c4", theme: "tva" as Theme, title: "Comptabilisation TVA", question: "Cite les 5 comptes 4456x/4457x/4455x avec leur sens." },
  { id: "c5", theme: "tva" as Theme, title: "Exigibilité TVA", question: "Pour un service à crédit : quand la TVA est-elle exigible ?" },
  { id: "c6", theme: "tva" as Theme, title: "Intracommunautaire", question: "Quel est l'impact net d'un achat intracom sur la TVA à payer ?" },
  { id: "c7", theme: "achats" as Theme, title: "Facture de doit / d'avoir", question: "Sur facture de doit avec remise + rabais + escompte : que comptabilise-t-on ?" },
  { id: "c8", theme: "achats" as Theme, title: "Réductions RRR vs Escompte", question: "Donne l'ordre de calcul des 4 réductions et la base de la TVA." },
  { id: "c9", theme: "achats" as Theme, title: "Avances et acomptes", question: "Quels sont les comptes 409 et 419 ?" },
  { id: "c10", theme: "achats" as Theme, title: "Frais de port", question: "Port débours 'conditions départ' : quel taux de TVA ?" },
  { id: "c11", theme: "amort" as Theme, title: "Amortissement linéaire", question: "Donne la formule de l'annuité et la règle du prorata." },
  { id: "c12", theme: "amort" as Theme, title: "Amortissement dégressif", question: "Donne les 3 coefficients dégressifs et la règle du prorata." },
  { id: "c13", theme: "amort" as Theme, title: "Amortissement par unité d'œuvre", question: "Comment se calcule l'annuité ?" },
];

// --------- BOSS : Examen complet inspiré du corrigé 2026 ---------
export type BossStep = {
  id: string;
  title: string;
  prompt: string;
  type: "calc" | "ecriture" | "qcm";
  // For QCM:
  options?: string[];
  correct?: number;
  // For calc/ecriture: expected answers (numbers or compte numbers, normalized)
  answers?: { label: string; value: string; tolerance?: number }[];
  explanation: string;
};

export type BossExam = {
  id: string;
  title: string;
  totalPoints: number;
  steps: BossStep[];
};

export const BOSS_EXAM: BossExam = {
  id: "boss-2026",
  title: "Boss Examen — calqué sur l'examen 2026",
  totalPoints: 20,
  steps: [
    // ----- Exercice 1 : amortissements (5 pts dans le corrigé) -----
    {
      id: "ex1-def",
      title: "Ex 1 — Définition (1 pt)",
      type: "qcm",
      prompt:
        "Définition correcte de l'amortissement ?",
      options: [
        "Constatation comptable d'une perte de valeur prévisible d'une immobilisation",
        "Évaluation à la juste valeur d'un actif",
        "Charge sur l'achat de marchandises",
        "Dette envers un fournisseur",
      ],
      correct: 0,
      explanation: "L'amortissement constate la perte de valeur prévisible des immobilisations corporelles/incorporelles dans le temps.",
    },
    {
      id: "ex1-lin",
      title: "Ex 1 — Plan linéaire (2 pts)",
      type: "calc",
      prompt:
        "Machine 80 000€ HT, durée 4 ans, valeur résiduelle 5 000€, mise en service 01/01/N. Calcule la base, le taux et la 1ère annuité linéaire.",
      answers: [
        { label: "Base amortissable (€)", value: "75000", tolerance: 1 },
        { label: "Taux (%)", value: "25", tolerance: 0.1 },
        { label: "Annuité année N (€)", value: "18750", tolerance: 1 },
      ],
      explanation: "Base = 80000 − 5000 = 75 000. Taux = 100/4 = 25%. Annuité = 75 000 × 25% = 18 750€.",
    },
    {
      id: "ex1-deg",
      title: "Ex 1 — 1ère annuité dégressive (2 pts)",
      type: "calc",
      prompt:
        "Même machine (80 000€, durée 4 ans, VR 5000€). En dégressif : taux dégressif et 1ère annuité ?",
      answers: [
        { label: "Coef dégressif", value: "1.25", tolerance: 0.01 },
        { label: "Taux dégressif (%)", value: "31.25", tolerance: 0.05 },
        { label: "1ère annuité (€)", value: "23437.5", tolerance: 1 },
      ],
      explanation: "Durée 3-4 ans → coef 1,25. Taux = 25% × 1,25 = 31,25%. Annuité 1 = 75 000 × 31,25% = 23 437,5€ (pas de prorata, achat 01/01).",
    },
    {
      id: "ex1-ec",
      title: "Ex 1 — Écriture de dotation (1 pt)",
      type: "qcm",
      prompt:
        "Écriture de la dotation linéaire au 31/12/N ?",
      options: [
        "D 281 / C 681",
        "D 681 / C 281",
        "D 607 / C 401",
        "D 411 / C 707",
      ],
      correct: 1,
      explanation: "D 681 (Dotation aux amortissements — charge), C 281 (Amortissement immobilisation — bilan).",
    },

    // ----- Exercice 2 : TVA en France (8 pts dans le corrigé) -----
    {
      id: "ex2-coll",
      title: "Ex 2 — TVA collectée (3 pts)",
      type: "calc",
      prompt:
        "Ventes France : Jouets 13 500 (20%) + Livres 24 000 (5,5%) + Disques 51 000 (20%). + Acquisition intracom Allemagne 20 000 (20%). Calcule TVA collectée totale.",
      answers: [
        { label: "TVA jouets (€)", value: "2700" },
        { label: "TVA livres (€)", value: "1320" },
        { label: "TVA disques (€)", value: "10200" },
        { label: "TVA collectée intracom (€)", value: "4000" },
        { label: "Total TVA collectée (€)", value: "18220" },
      ],
      explanation: "13500×20%=2700 ; 24000×5,5%=1320 ; 51000×20%=10200 ; 20000×20%=4000. Total = 18 220€.",
    },
    {
      id: "ex2-ded",
      title: "Ex 2 — TVA déductible (2 pts)",
      type: "calc",
      prompt:
        "Achats France : Jouets 8500 (20%) + Livres 26 000 (5,5%) + Disques 5500 (20%). Immo informatique 22 000 (20%). + Intracom déductible. Calcule la TVA déductible TOTALE.",
      answers: [
        { label: "TVA déductible ABS (€)", value: "4230" },
        { label: "TVA déductible immo (€)", value: "4400" },
        { label: "TVA déductible intracom (€)", value: "4000" },
        { label: "Total TVA déductible (€)", value: "12630" },
      ],
      explanation: "ABS : 1700+1430+1100=4230 ; Immo : 22000×20%=4400 ; Intracom : 4000 (déductible auto-liquidé). Total = 12 630€.",
    },
    {
      id: "ex2-due",
      title: "Ex 2 — TVA à payer après crédit antérieur (1 pt)",
      type: "calc",
      prompt:
        "Avec un crédit de TVA à reporter de 1 560€ du mois précédent, quelle est la TVA à décaisser ?",
      answers: [
        { label: "TVA à décaisser (€)", value: "4030" },
      ],
      explanation: "TVA due = 18 220 − 12 630 = 5 590. Moins crédit antérieur 1560 → 4 030€ à décaisser.",
    },
    {
      id: "ex2-ec",
      title: "Ex 2 — Écriture CA3 fin de mois (2 pts)",
      type: "qcm",
      prompt:
        "Quels comptes au CRÉDIT dans l'écriture de centralisation TVA fin novembre ?",
      options: [
        "44566 + 44562 + 44567 + 44551",
        "44571 + 44551",
        "44571 + 401",
        "707 + 44571",
      ],
      correct: 0,
      explanation: "On débite la TVA collectée (44571) ET on solde le crédit antérieur (44567), puis on crédite les déductibles 44566, 44562, 44567 (anciennement à reporter) et 44551 (à décaisser).",
    },

    // ----- Exercice 3 : Achats avec réductions (4 pts) -----
    {
      id: "ex3-fact1",
      title: "Ex 3 — Achat 5000€ HT remise 10% TVA 20% (1 pt)",
      type: "calc",
      prompt:
        "Le 04/04/N : achat 5000€ brut, remise 10%, TVA 20%. Net commercial, TVA, Net à payer ?",
      answers: [
        { label: "Net commercial (€)", value: "4500" },
        { label: "TVA (€)", value: "900" },
        { label: "Net à payer TTC (€)", value: "5400" },
      ],
      explanation: "5000 × 0,90 = 4500. TVA = 900. Net = 5400€.",
    },
    {
      id: "ex3-ec1",
      title: "Ex 3 — Écriture de l'achat (1 pt)",
      type: "qcm",
      prompt:
        "Écriture comptable de cet achat (PCG, à crédit) :",
      options: [
        "D 607 4500 / D 44566 900 / C 401 5400",
        "D 401 5400 / C 607 4500 / C 44566 900",
        "D 607 5000 / D 44566 1000 / C 401 6000",
        "D 411 5400 / C 707 4500 / C 44571 900",
      ],
      correct: 0,
      explanation: "Le net commercial 4500 va en 607 (la remise n'est PAS comptabilisée), TVA 900 en 44566, dette 5400 en 401.",
    },
    {
      id: "ex3-esc",
      title: "Ex 3 — Escompte sur facture (1 pt)",
      type: "calc",
      prompt:
        "Le 18/04 : achat 6 000€ brut, remise 10%, escompte 1%, TVA 20%. Donne le net commercial, le net financier, la TVA et le net à payer.",
      answers: [
        { label: "Net commercial (€)", value: "5400" },
        { label: "Escompte (€)", value: "54" },
        { label: "Net financier (€)", value: "5346" },
        { label: "TVA (€)", value: "1069.2", tolerance: 0.05 },
        { label: "Net à payer TTC (€)", value: "6415.2", tolerance: 0.05 },
      ],
      explanation: "6000×0,9=5400 ; escompte 1%=54 ; NF=5346 ; TVA=20% × 5346 = 1069,2 ; Net = 6415,20€.",
    },
    {
      id: "ex3-ec3",
      title: "Ex 3 — Écriture avec escompte (1 pt)",
      type: "qcm",
      prompt:
        "Écriture de cet achat avec escompte (PCG) :",
      options: [
        "D 607 5400 / D 44566 1069,2 / C 765 54 / C 401 6415,20",
        "D 607 5346 / D 44566 1069,2 / C 401 6415,20",
        "D 401 6415,20 / C 607 5400 / C 765 54 / C 44566 1069,2",
        "D 607 6000 / C 44566 1200 / C 401 7200",
      ],
      correct: 0,
      explanation: "On débite l'achat au net commercial 5400, on crédite l'escompte obtenu 765 pour 54, on débite la TVA 44566 calculée sur le NF, et on crédite le fournisseur du Net à payer.",
    },
  ],
};

// --------- LISTE DE PROBLÈMES OUVERTS (Hack #4 amorçage / curiosité) ---------
export const CURIOSITY = [
  "Pourquoi la TVA n'est-elle JAMAIS une charge pour l'entreprise ?",
  "Comment l'État récupère-t-il finalement la TVA si chaque entreprise déduit la sienne ?",
  "Qu'est-ce qui change concrètement entre l'inventaire permanent (Algérie) et intermittent (France) ?",
  "Pourquoi calcule-t-on les amortissements en jours pour le linéaire mais en mois entiers pour le dégressif ?",
  "Pourquoi les RRR ne sont-ils pas comptabilisés sur la facture de doit, mais le sont sur la facture d'avoir ?",
  "Pourquoi les acquisitions intracommunautaires ont-elles un impact TVA NEUTRE ?",
  "Pourquoi dit-on que l'amortissement n'est qu'une 'perte de valeur prévisible' et pas une dépense ?",
  "Quel est le piège dans une vente de PRESTATION DE SERVICE à crédit en termes de TVA ?",
];

// --------- ACRONYMES (Hack #9 chunking / Loi de Miller) ---------
export const MNEMONICS = [
  { code: "RRRE", meaning: "Remise → Rabais → Ristourne → Escompte (ordre de calcul)." },
  { code: "BTP", meaning: "Base × Taux × Prorata-jours/360 (annuité linéaire)." },
  { code: "VTC1", meaning: "VNC précédente × Taux dégressif × Coef-prorata-mois/12 (1ère année dégressive)." },
  { code: "JLBR", meaning: "Journal → Livre (grand) → Balance → Résultats (cycle compta)." },
  { code: "CD", meaning: "Charges/Actifs : aug = Débit. Produits/Passifs : aug = Crédit." },
  { code: "44 5x6", meaning: "44571 collectée, 44566 ABS-déd, 44562 immo-déd, 44551 décaisser, 44567 crédit." },
  { code: "ABCD-Stock", meaning: "Algérie=permanent, France=intermittent (stocks régularisés à la fin)." },
];
