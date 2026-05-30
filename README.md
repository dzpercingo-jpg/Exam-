# 📚 ComptaQuest — Boss Examen L2

> Une appli web installable sur iPhone pour réviser la **comptabilité L2** en mode jeu, conçue à partir de tes cours, exercices et de l'examen corrigé 2026 du repo.

L'appli applique des techniques scientifiquement validées : récupération active, répétition espacée (Leitner), interleaving, production effect, chunking, sprint Pomodoro 40/10, diagnostic métacognitif.

## 🎯 8 modes de jeu

| Mode | Technique cognitive | Description |
|---|---|---|
| 🎯 **Diagnostic Cinglant** | Casselman & Atwood | 13 questions sur les chapitres → identifie tes 3 trous noirs |
| 🧠 **Boîte de Leitner** | Répétition espacée | 80+ flashcards, 5 boîtes, planning auto |
| 🎲 **Mélange du Chef** | Interleaving | 12 QCM mélangés (TVA, achats, amort, orga) |
| 📝 **Page Blanche** | Récupération active | Tu écris tout ce que tu sais → tu compares |
| 🎤 **À voix haute** | Production effect | Explique en 60s à un enfant de 10 ans |
| ⏱️ **Sprint 40/10** | Macro-spacing (Kornell) | Pomodoro adapté + micro-révision auto |
| 📜 **Cheat Sheet** | Chunking / Loi de Miller | Acronymes + comptes + formules clés |
| 👑 **BOSS Examen** | Simulation calquée 2026 | 13 étapes, 3 exercices type, score noté |

## 🧠 Contenu (calqué sur tes fichiers)

- **TVA** : 20 cartes, comptes 4456x, exigibilité, intracom, écritures CA3
- **Achats / Ventes** : 23 cartes, RRR + escompte, factures de doit/avoir, inventaire perm/intermittent
- **Amortissements** : 20 cartes, linéaire / dégressif (coefs 1,25 / 1,75 / 2,25) / unité d'œuvre
- **Organisation comptable** : 20 cartes, classes 1-7, journal/grand livre/balance/bilan/CR
- **Boss exam** : reproduit les 3 exercices du `Corrigé examen L2 2026.xlsm`

## 🚀 Déployer en 1 clic sur Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdzpercingo-jpg%2FExam-&root-directory=comptaquest&project-name=comptaquest&repository-name=comptaquest)

### Étapes (2 min, gratuit)

1. Clique sur le bouton ci-dessus.
2. Connecte-toi à Vercel (avec ton compte GitHub).
3. Vercel détecte automatiquement que c'est du Next.js dans `comptaquest/`. Clique **Deploy**.
4. Tu obtiens une URL `https://comptaquest-xxx.vercel.app`.
5. **Ouvre cette URL sur ton iPhone (Safari)** → Partager → "Sur l'écran d'accueil" → l'icône ComptaQuest apparaît, plein écran, comme une app native.

## 🛠️ Lancer en local

```bash
cd comptaquest
npm install
npm run dev
# puis http://localhost:3000
```

## 📋 Stratégie suggérée pour la veille de l'examen

1. **15 min — Diagnostic Cinglant** → identifie tes faiblesses
2. **40 min — Sprint Flashcards** sur les chapitres faibles (la boîte Leitner se règle automatiquement)
3. **10 min — Pause** (hors écran, ne lis rien)
4. **40 min — QCM mélangé + Page Blanche** sur 1 thème
5. **15 min — Boss Examen** complet pour mesurer
6. **Soir — Cheat Sheet** : relis les acronymes (RRRE, BTP, comptes 4456x). Avant de dormir, formule UNE question précise (le cerveau y travaille la nuit, hack #5).
7. **Matin J — Cheat Sheet en vitesse 1.5× mental** + Boss Examen une dernière fois.

Bonne chance 💪 — tu vas tout déchirer.
