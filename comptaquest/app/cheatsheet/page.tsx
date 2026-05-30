"use client";
import Header from "@/components/Header";
import { MNEMONICS, CURIOSITY } from "@/lib/data";
import { motion } from "framer-motion";

export default function CheatSheet() {
  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="Cheat Sheet" />

      <Section title="🧠 Acronymes (à écrire au brouillon dès la copie distribuée)">
        <ul className="space-y-2">
          {MNEMONICS.map((m, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass rounded-2xl p-3"
            >
              <span className="font-mono font-bold text-amber-300 text-lg">{m.code}</span>
              <span className="text-ink/80 ml-3">{m.meaning}</span>
            </motion.li>
          ))}
        </ul>
      </Section>

      <Section title="📋 Comptes-clés à mémoriser">
        <Grid items={[
          ["44571", "TVA collectée"],
          ["44566", "TVA déd. ABS"],
          ["44562", "TVA déd. immo"],
          ["44551", "TVA à décaisser"],
          ["44567", "Crédit TVA à reporter"],
          ["4452", "Coll. intracom"],
          ["4453", "Coll. import"],
          ["607 / 707", "Achats / ventes mar."],
          ["601 / 701", "Mat. 1res / prod. finis"],
          ["706", "Prest. de services"],
          ["401 / 411", "Fournisseur / Client"],
          ["4091 / 4191", "Avances versées / reçues"],
          ["665 / 765", "Esc. accordés / obtenus (PCG)"],
          ["668 / 768", "idem en SCF"],
          ["609 / 709", "RRR sur achats / ventes (avoir)"],
          ["681 / 28", "Dotation amort. / Amort. cumul."],
          ["512 / 514", "Banque / Chèques postaux"],
          ["101", "Capital social"],
          ["164", "Emprunts"],
          ["613", "Loyers"],
        ]} />
      </Section>

      <Section title="📐 Formules à dégainer">
        <FormulaList items={[
          "Annuité linéaire = Base × Taux × jours/360 (mois de 30j)",
          "Taux linéaire = 100 / durée",
          "Annuité dégressive = VNC précédente × Taux dégr. × mois/12 (1ère année)",
          "Taux dégressif = Taux linéaire × Coef (1,25 / 1,75 / 2,25)",
          "Base amortissable = Valeur brute HT − Valeur résiduelle",
          "VNC = Valeur brute − Cumul amortissements",
          "TVA = (Dernier net commercial − Escompte) × Taux",
          "Net à payer TTC = Net financier × (1 + taux TVA)",
          "TVA à décaisser = Collectée − Déductible",
          "HT = TTC × 100/120 (TVA 20%)",
        ]} />
      </Section>

      <Section title="⚖️ Règle d'or débit / crédit">
        <div className="glass rounded-2xl p-3 grid grid-cols-2 text-center font-semibold">
          <div className="border-r border-white/10 pr-2">
            <div className="text-emerald-300">DÉBIT</div>
            <div className="text-xs mt-1 text-ink/70">↑ Actifs &amp; charges</div>
            <div className="text-xs text-ink/70">↓ Passifs &amp; produits</div>
          </div>
          <div className="pl-2">
            <div className="text-rose-300">CRÉDIT</div>
            <div className="text-xs mt-1 text-ink/70">↑ Passifs &amp; produits</div>
            <div className="text-xs text-ink/70">↓ Actifs &amp; charges</div>
          </div>
        </div>
      </Section>

      <Section title="🤔 Questions de curiosité (allume la dopamine)">
        <ol className="space-y-2 list-decimal list-inside text-sm text-ink/80">
          {CURIOSITY.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ol>
      </Section>

      <Section title="🚨 Pièges du jour J">
        <ul className="space-y-2 text-sm">
          <li>• <b>Prestation de service à crédit</b> → TVA exigible à l'<u>encaissement</u>, pas à la facturation.</li>
          <li>• <b>RRR sur facture initiale</b> → on enregistre directement le NET COMMERCIAL, pas la remise séparée.</li>
          <li>• <b>Acquisition intracom</b> → impact NEUTRE (collecté + déduit même montant).</li>
          <li>• <b>Linéaire</b> = jours / <b>Dégressif</b> = mois entiers. Ne pas confondre.</li>
          <li>• <b>Escompte</b> sur facture d'immobilisation : <u>NON comptabilisé</u> séparément.</li>
          <li>• La TVA se calcule TOUJOURS sur le DERNIER NET (après tous les RRR + escompte).</li>
        </ul>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <div className="font-semibold text-ink/90 mb-2">{title}</div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: [string, string][] }) {
  return (
    <div className="glass rounded-2xl p-3 grid grid-cols-1 gap-2 text-sm">
      {items.map(([code, label]) => (
        <div key={code} className="flex justify-between gap-3 items-center">
          <span className="font-mono text-fuchsia-300">{code}</span>
          <span className="text-ink/80 text-right">{label}</span>
        </div>
      ))}
    </div>
  );
}

function FormulaList({ items }: { items: string[] }) {
  return (
    <ul className="glass rounded-2xl p-3 space-y-2 text-sm">
      {items.map((f, i) => (
        <li key={i}>
          <span className="text-amber-300">⟶</span> <span dangerouslySetInnerHTML={{ __html: f }} />
        </li>
      ))}
    </ul>
  );
}
