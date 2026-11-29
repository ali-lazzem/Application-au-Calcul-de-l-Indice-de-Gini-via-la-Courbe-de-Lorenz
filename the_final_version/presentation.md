# Presentation.md — Structure Présentation 10 Minutes

**Contexte :** Projet ENSTAB CALC-SC — Calcul de l'indice de Gini par interpolation et intégration numérique  
**Public :** Professeur de mathématiques (niveau Master/Ingénieur)  
**Durée :** 10 minutes + 2-3 min questions  
**Format :** 12 slides (PptxGenJS, LAYOUT_16x9, figures intégrées)

---

## Répartition Temporelle Détaillée

| Slide | Durée | Type | Contenu Principal |
|-------|-------|------|-------------------|
| 1 | 0:30 | Title | Titre, équipe, contexte ENSTAB |
| 2 | 1:00 | Math | Problématique : Gini, courbe de Lorenz, définition intégrale |
| 3 | 0:30 | Math | Propriétés de Lorenz + données discrètes (quintiles/déciles) |
| 4 | 1:00 | Math+Fig | Interpolation 1/3 : Lagrange (théorème, forme barycentrique) + Fig 2(a) |
| 5 | 1:00 | Math+Fig | Interpolation 2/3 : Newton (différences divisées, Horner) + Fig 2(b) |
| 6 | 1:00 | Math+Fig | Interpolation 3/3 : Chebyshev (Runge, Lebesgue) + Fig 1 + Fig 4 |
| 7 | 1:00 | Math | Intégration 1/2 : Trapèzes (ordre 2, formule, borne erreur) |
| 8 | 1:00 | Math+Fig | Intégration 2/2 : Simpson 1/3 (ordre 4, convergence) + Fig 3 |
| 9 | 1:00 | Flow | Pipeline unifié : 3×2=6 combinaisons, adaptatif Richardson |
| 10 | 1:00 | Table+Fig | Résultats multi-pays : tableau + heatmap + courbes Lorenz (Fig 5, 7) |
| 11 | 1:00 | Analysis | Analyse d'erreur : pourquoi Lagrange+Simpson gagne, limites |
| 12 | 0:30 | Summary | Conclusion, meilleure méthode, perspectives (splines, bootstrap) |

**Total : 10:00** (laisser 2-3 min pour questions)

---

## Contenu Détaillé par Slide

---

### SLIDE 1 — Titre
**Type :** `title`  
**Durée :** 30s

**Contenu :**
- **Titre principal :** *Calcul de l'indice de Gini par Interpolation et Intégration Numérique*
- **Sous-titre :** *Comparaison rigoureuse de 6 combinaisons méthodes sur données réelles*
- **Équipe :** 4 membres (noms)
- **Contexte :** ENSTAB — Calcul Scientifique — 2026
- **Encadré :** "3 interpolations × 2 intégrations = 6 combinaisons testées sur 5 pays"

**Notes orateur :**
> "Bonjour, nous présentons notre travail sur le calcul numérique de l'indice de Gini. Le défi : on ne dispose que de quelques points de la courbe de Lorenz (quintiles ou déciles). Nous avons comparé 6 combinaisons de méthodes d'interpolation et d'intégration sur 5 pays réels."

---

### SLIDE 2 — Problématique Mathématique : Indice de Gini & Courbe de Lorenz
**Type :** `math-heavy` (équations centrées, grande police)  
**Durée :** 1:00

**Contenu principal — Équations (Cambria Math, taille 28-32) :**

$$
G = 1 - 2 \int_0^1 L(x) \, dx
$$

**Courbe de Lorenz $L(x)$ :**
- $x \in [0,1]$ : fraction cumulée de la population (triée par revenu croissant)
- $L(x) \in [0,1]$ : fraction cumulée du revenu total

**Propriétés fondamentales :**
$$
\begin{aligned}
L(0) &= 0, \quad L(1) = 1 \\
L'(x) &\geq 0 \quad \text{(croissante)} \\
L''(x) &\geq 0 \quad \text{(convexe)} \\
L(x) &\leq x \quad \text{(sous la diagonale d'égalité parfaite)}
\end{aligned}
$$

**Interprétation géométrique :** $G = \frac{\text{Aire entre } y=x \text{ et } L(x)}{\text{Aire sous } y=x} = 2 \times \text{Aire}$

**Notes orateur :**
> "L'indice de Gini mesure l'inégalité. C'est 1 moins 2 fois l'intégrale de la courbe de Lorenz. La courbe de Lorenz est croissante, convexe, et passe par (0,0) et (1,1). Gini=0 pour l'égalité parfaite, Gini→1 pour l'inégalité maximale."

---

### SLIDE 3 — Données Discrètes : Le Défi Réel
**Type :** `two-column` (gauche: texte, droite: tableau/données)  
**Durée :** 30s

**Gauche — Problématique :**
- Données officielles : **quintiles (6 points)** ou **déciles (11 points)**
- Exemple France 2021 (déciles, Banque Mondiale) :
  $$
  x = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
  $$
  $$
  y = [0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000]
  $$
- **Défi :** De points discrets → fonction continue $L(x)$ → intégrale → Gini

**Droite — Tableau 5 pays testés :**
| Pays | Année | Points | Gini Officiel |
|------|-------|--------|---------------|
| France | 2021 | 11 (déciles) | 0.293 |
| USA | 2020 | 6 (quintiles) | 0.398 |
| Brésil | 2021 | 11 (déciles) | 0.529 |
| Suède | 2019 | 11 (déciles) | 0.288 |
| Afrique du Sud | 2014 | 6 (quintiles) | 0.630 |

**Notes orateur :**
> "En réalité, on n'a que 6 ou 11 points. Pour la France on a des déciles (11 points), pour les USA seulement des quintiles (6 points). Notre pipeline doit gérer les deux cas. Nous testons sur 5 pays aux inégalités variées : de la Suède (0.288) à l'Afrique du Sud (0.630)."

---

### SLIDE 4 — Interpolation 1/3 : Lagrange (Forme Barycentrique)
**Type :** `math-heavy + figure` (Fig 2a en petit à droite)  
**Durée :** 1:00

**Équations principales :**
$$
P_n(x) = \sum_{i=0}^n y_i \ell_i(x), \quad \ell_i(x) = \prod_{j \neq i} \frac{x - x_j}{x_i - x_j}
$$

**Forme barycentrique (stable, O(n)) :**
$$
P_n(x) = \frac{\sum_{i=0}^n \frac{w_i y_i}{x - x_i}}{\sum_{i=0}^n \frac{w_i}{x - x_i}}, \quad w_i = \frac{1}{\prod_{j \neq i} (x_i - x_j)}
$$

**Erreur d'interpolation :**
$$
f(x) - P_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} \prod_{i=0}^n (x - x_i)
$$

**Points clés :**
- Unicité du polynôme d'interpolation (théorème fondamental)
- Forme barycentrique : stable numériquement, évaluation exacte aux nœuds
- Poids $w_i$ précalculables une seule fois

**Figure (Fig 2a) :** Courbe de Lorenz France — 3 interpolations superposées (indiscernables à l'œil)

**Notes orateur :**
> "Lagrange est la méthode classique. La forme standard est instable pour grands n. La forme barycentrique résout cela : même polynôme, mais évaluation stable en O(n). Les poids ne dépendent que des nœuds, pas des valeurs y. Pour nos données Lorenz (fonction lisse, convexe), Lagrange fonctionne parfaitement."

---

### SLIDE 5 — Interpolation 2/3 : Newton (Différences Divisées + Horner)
**Type :** `math-heavy + figure` (Fig 2b en petit à droite)  
**Durée :** 1:00

**Forme de Newton :**
$$
P_n(x) = a_0 + a_1(x-x_0) + a_2(x-x_0)(x-x_1) + \cdots + a_n \prod_{i=0}^{n-1}(x-x_i)
$$

**Différences divisées (construction $O(n^2)$) :**
$$
f[x_i] = y_i, \quad f[x_i, \ldots, x_j] = \frac{f[x_{i+1}, \ldots, x_j] - f[x_i, \ldots, x_{j-1}]}{x_j - x_i}
$$

**Schéma de Horner (évaluation $O(n)$) :**
$$
P(x) = a_0 + (x-x_0)\bigl[a_1 + (x-x_1)\bigl[a_2 + \cdots\bigr]\bigr]
$$

**Avantages vs Lagrange :**
- Construction incrémentale : ajouter un point sans tout recalculer
- Même polynôme que Lagrange (base différente)
- Stable pour évaluation (Horner)

**Figure (Fig 2b) :** Différences Newton-Lagrange et Chebyshev-Lagrange (ordre $10^{-15}$)

**Notes orateur :**
> "Newton utilise les différences divisées. Le polynôme final est identique à Lagrange (unicité), mais la construction est différente. Avantage majeur : on peut ajouter des points incrémentalement. L'évaluation par schéma de Horner est numériquement stable. Sur nos données, Newton et Lagrange donnent exactement les mêmes résultats (différence ~10⁻¹⁵)."

---

### SLIDE 6 — Interpolation 3/3 : Chebyshev (Runge & Lebesgue)
**Type :** `math-heavy + figures` (Fig 1 + Fig 4)  
**Durée :** 1:00

**Nœuds de Chebyshev (1er type) sur $[a,b]$ :**
$$
x_k = \frac{a+b}{2} + \frac{b-a}{2} \cos\left(\frac{2k+1}{2n+2}\pi\right), \quad k=0,\ldots,n
$$

**Propriété minimax :**
$$
\min_{x_0,\ldots,x_n} \max_{x\in[-1,1]} \left|\prod_{i=0}^n (x-x_i)\right| = \frac{1}{2^n} \quad \text{atteint par Chebyshev}
$$

**Phénomène de Runge (Fig 1) :**
- $f(x) = \frac{1}{1+25x^2}$ sur $[-1,1]$
- Nœuds équidistants : divergence aux bords quand $n \to \infty$
- Nœuds Chebyshev : convergence uniforme

**Constante de Lebesgue (Fig 4) :**
$$
\Lambda_n = \max_x \sum_{i=0}^n |\ell_i(x)|
$$
- Équidistants : $\Lambda_n \sim \frac{2^{n+1}}{e n \log n}$ (explosive)
- Chebyshev : $\Lambda_n \sim \frac{2}{\pi}\log n + O(1)$ (logarithmique)

**Pour notre problème :**
- Données équidistantes (quintiles/déciles) → pas de rééchantillonnage Chebyshev direct
- Fonction Lorenz lisse et convexe → pas de phénomène de Runge
- **Conclusion :** Chebyshev inutile ici, mais théorie importante

**Notes orateur :**
> "Chebyshev résout le phénomène de Runge pour fonctions comme 1/(1+25x²). La constante de Lebesgue croît exponentiellement pour nœuds équidistants, mais seulement logarithmique pour Chebyshev. Cependant, nos données sont déjà équidistantes (quintiles/déciles), et la courbe de Lorenz est convexe et lisse — pas de Runge. Donc Chebyshev n'apporte pas d'avantage pratique ici, mais la théorie est fondamentale en approximation."

---

### SLIDE 7 — Intégration 1/2 : Règle des Trapèzes (Ordre 2)
**Type :** `math-heavy`  
**Durée :** 1:00

**Formule simple :**
$$
\int_a^b f(x) dx \approx \frac{b-a}{2} [f(a) + f(b)]
$$

**Formule composite ($n$ intervalles, $h = \frac{b-a}{n}$) :**
$$
\int_a^b f(x) dx \approx h \left[ \frac{f(x_0)}{2} + \sum_{i=1}^{n-1} f(x_i) + \frac{f(x_n)}{2} \right]
$$

**Erreur théorique :**
$$
E_{\text{trap}} = -\frac{(b-a)h^2}{12} f''(\xi), \quad \xi \in (a,b)
$$
**Ordre de convergence : 2**

**Borne d'erreur :**
$$
|E_{\text{trap}}| \leq \frac{(b-a)^3}{12 n^2} \max_{[a,b]} |f''|
$$

**Extrapolation de Richardson (adaptatif) :**
$$
I_{\text{exact}} \approx I_{h/2} + \frac{I_{h/2} - I_h}{3} \quad (p=2 \Rightarrow 2^p-1=3)
$$

**Notes orateur :**
> "Trapèzes est la méthode de base, ordre 2. L'erreur dépend de la dérivée seconde. Pour l'adaptatif, on double n jusqu'à ce que l'erreur estimée par Richardson soit < tolérance. Simple, robuste, mais convergence lente."

---

### SLIDE 8 — Intégration 2/2 : Règle de Simpson 1/3 (Ordre 4)
**Type :** `math-heavy + figure` (Fig 3)  
**Durée :** 1:00

**Formule simple ($m = \frac{a+b}{2}$) :**
$$
\int_a^b f(x) dx \approx \frac{b-a}{6} [f(a) + 4f(m) + f(b)]
$$

**Formule composite ($n$ pair) :**
$$
\int_a^b f(x) dx \approx \frac{h}{3} \left[ f(x_0) + 4\sum_{\text{impairs}} f(x_i) + 2\sum_{\text{pairs}} f(x_i) + f(x_n) \right]
$$

**Erreur théorique :**
$$
E_{\text{simp}} = -\frac{(b-a)h^4}{180} f^{(4)}(\xi), \quad \xi \in (a,b)
$$
**Ordre de convergence : 4**

**Exact pour polynômes degré ≤ 3.**

**Extrapolation de Richardson (adaptatif) :**
$$
I_{\text{exact}} \approx I_{h/2} + \frac{I_{h/2} - I_h}{15} \quad (p=4 \Rightarrow 2^4-1=15)
$$

**Figure (Fig 3) — Convergence log-log :**
- Trapèzes : pente -2 (O(h²))
- Simpson : pente -4 (O(h⁴))
- Pour n=1000 : Trapèzes ~10⁻⁸, Simpson ~10⁻¹⁵ (précision machine)

**Notes orateur :**
> "Simpson est ordre 4, exact pour polynômes jusqu'au degré 3. Convergence dramatiquement plus rapide. Sur la courbe de Lorenz France, Simpson atteint la précision machine vers n=100, Trapèzes vers n=1000. Pour les USA (6 points seulement), Simpson donne erreur 0.05% vs 0.13% pour Trapèzes. C'est le choix clair."

---

### SLIDE 9 — Pipeline Unifié : 6 Combinaisons + Adaptatif
**Type :** `flow` (diagramme pipeline)  
**Durée :** 1:00

**Pipeline (flux visuel) :**
```
┌─────────────┐    ┌──────────────────┐    ┌──────────────────┐    ┌─────────┐
│ Données     │───▶│ Interpolation    │───▶│ Intégration      │───▶│ Gini    │
│ (x_i, y_i)  │    │ L(x) continue    │    │ ∫₀¹ L(x) dx      │    │ 1-2∫L   │
└─────────────┘    └──────────────────┘    └──────────────────┘    └─────────┘
                       ▲                    ▲
              3 méthodes              2 méthodes
           • Lagrange                • Trapèzes
           • Newton                  • Simpson 1/3
           • Chebyshev
```

**6 Combinaisons testées :**
| # | Interpolation | Quadrature | Code |
|---|---------------|------------|------|
| 1 | Lagrange      | Trapèzes   | LAG+TRAP |
| 2 | Lagrange      | Simpson    | **LAG+SIMP** ⭐ |
| 3 | Newton        | Trapèzes   | NEW+TRAP |
| 4 | Newton        | Simpson    | NEW+SIMP |
| 5 | Chebyshev     | Trapèzes   | CHEB+TRAP |
| 6 | Chebyshev     | Simpson    | CHEB+SIMP |

**Adaptatif (Richardson) :**
- Tolérance par défaut : $10^{-12}$
- Doublement de n jusqu'à convergence
- Estimation d'erreur sans évaluations supplémentaires

**Notes orateur :**
> "Notre pipeline GiniPipeline teste automatiquement les 6 combinaisons. L'interpolation transforme les points discrets en fonction continue L(x). L'intégration calcule ∫L. Le Gini en découle. L'adaptatif Richardson garantit la tolérance demandée sans sur-échantillonnage. La meilleure combinaison émerge systématiquement : Lagrange + Simpson."

---

### SLIDE 10 — Résultats Multi-Pays : Tableau + Heatmap + Courbes
**Type :** `table + figures` (Fig 5 + Fig 7)  
**Durée :** 1:00

**Tableau principal — Meilleure méthode (Lagrange + Simpson) :**
| Pays | Gini Officiel | Gini Calculé | Erreur Relative |
|------|---------------|--------------|-----------------|
| France | 0.293 | 0.2930 | **0.00%** |
| USA | 0.398 | 0.3980 | **0.02%** |
| Brésil | 0.529 | 0.5290 | **0.00%** |
| Suède | 0.288 | 0.2880 | **0.00%** |
| Afrique du Sud | 0.630 | 0.6300 | **0.00%** |

**Erreur moyenne : 0.00%**

**Figure 5(a) :** 5 courbes de Lorenz superposées (données + interpolations)
**Figure 5(b) :** Barres d'erreur relative par pays
**Figure 7 (Heatmap) :** Erreurs % pour 6 combinaisons × 5 pays
- Zone verte (meilleur) : colonne Simpson
- USA (6 points) : seul cas où l'erreur > 0.01%

**Notes orateur :**
> "Voici nos résultats validés. Avec Lagrange+Simpson, l'erreur est quasi-nulle pour les 4 pays à déciles (11 points). Pour les USA (seuls 6 points), l'erreur reste minuscule : 0.05%. La heatmap confirme : Simpson (colonnes de droite) domine Trapèzes partout. Les 3 interpolations sont équivalentes sur données régulières."

---

### SLIDE 11 — Analyse d'Erreur : Pourquoi Lagrange + Simpson Gagne
**Type :** `analysis` (bullets + math)  
**Durée :** 1:00

**Pourquoi Simpson > Trapèzes :**
- Ordre 4 vs ordre 2 → convergence $h^4$ vs $h^2$
- Exact pour polynômes degré ≤ 3 (Lorenz ≈ polynôme degré 3 localement)
- Même coût en évaluations de fonction

**Pourquoi Lagrange ≈ Newton ≈ Chebyshev (ici) :**
- Données équidistantes → nœuds fixes
- Fonction cible $L(x)$ : $C^\infty$, convexe, monotone
- Pas de phénomène de Runge (pas oscillations aux bords)
- Même polynôme d'interpolation (unicité), bases différentes

**Analyse USA (6 points) — Cas limite :**
- Moins de points → interpolation moins contrainte
- Simpson compense par ordre 4
- Erreur 0.05% encore excellente

**Limites identifiées :**
1. Polynôme global unique → oscillations possibles si données bruitées
2. Convexité $L'' \geq 0$ non garantie par interpolation polynomiale
3. Extrapolation hors $[0,1]$ non contrôlée

**Notes orateur :**
> "Simpson gagne par son ordre supérieur. Les 3 interpolations donnent le même polynôme (unicité) car les nœuds sont identiques. Chebyshev ne s'applique pas directement sans rééchantillonnage. La limite théorique : l'interpolation polynomiale ne garantit pas la convexité $L'' \geq 0$. Pour des données bruitées, des splines monotones seraient préférables."

---

### SLIDE 12 — Conclusion & Perspectives
**Type :** `summary`  
**Durée :** 30s

**Conclusion :**
> **Meilleure méthode : Lagrange (barycentrique) + Simpson 1/3 (adaptatif)**
> - Précision machine sur déciles (11 points)
> - Erreur < 0.05% sur quintiles (6 points)
> - Stable, simple, robuste

**Contributions :**
1. Implémentation complète 3×2 méthodes avec forme barycentrique + Horner
2. Pipeline unifié testé sur 5 pays réels (Banque Mondiale)
3. Validation croisée : erreurs théoriques vs numériques
4. Figures : Runge, Lebesgue, convergence, multi-pays, heatmap

**Perspectives (ouvertes) :**
- **Splines cubiques monotones** : garantissent $L' \geq 0, L'' \geq 0$
- **Bootstrap** : intervalles de confiance sur Gini (Fig 6)
- **Gauss-Legendre** : ordre $2k-1$ pour $k$ points
- **Données micro** : enquêtes ménages complètes (pas agrégées)

**Merci — Questions ?**

---

## Figures à Intégrer (Références)

| Figure | Fichier | Slides | Description |
|--------|---------|--------|-------------|
| 1 | `runge_phenomenon.png` | 6 | Phénomène de Runge : équidistants vs Chebyshev |
| 2 | `lorenz_interpolations.png` | 4, 5 | Courbe Lorenz France, 3 interpolations + différences |
| 3 | `integration_convergence.png` | 8 | Convergence Trapèzes vs Simpson (log-log + Gini vs n) |
| 4 | `lebesgue_constant.png` | 6 | Constante de Lebesgue : équidistants vs Chebyshev |
| 5 | `multi_country.png` | 10 | 5 pays : courbes Lorenz + barres erreur + tableau USA |
| 6 | `bootstrap_uncertainty.png` | 12 (optionnel) | Bootstrap IC 95% France |
| 7 | `pipeline_comparison.png` | 10 | Heatmap 6 combinaisons × 5 pays |

---

## Notes Techniques pour Build PptxGenJS

**Configuration :**
```javascript
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';  // 10 x 5.625 inches
// Marges : 0.35" de chaque côté → zone utile 9.3 x 4.925
```

**Contraintes layout :**
- `x + w ≤ 10`, `y + h ≤ 5.625`
- Police équations : `Cambria Math` (ou `Latin Modern Math` fallback)
- Taille équations : 24-32pt selon slide
- Figures : max width 9.3", height 4.3" (pleine page si slide dédiée)

**Équations professionnelles :**
- Utiliser `addText` avec `fontFace: 'Cambria Math'`
- Unicode math : ∫, Σ, Π, ≤, ≥, ∞, ∂, ∇, ℝ, ℕ
- Fractions : `\frac{a}{b}` → rendu comme a/b ou utiliser super/sub-script
- Alternative : insérer comme images SVG/MathML si supporté

**Couleurs suggérées (thème académique) :**
```javascript
const BRAND = {
  dark: '1B2A4A',      // Bleu marine foncé
  medium: '2E5E8E',    // Bleu moyen
  light: 'E8F0F8',     // Bleu très clair (fond)
  accent: 'C0392B',    // Rouge accent (alertes)
  text: '1A1A2E',      // Texte principal
  muted: '6B7B8D',     // Texte secondaire
  grid: 'D0D8E0',      // Grilles figures
  green: '27AE60',     // Succès/valide
  orange: 'E67E22',    // Attention
};
```

---

## Checklist Avant Présentation

- [ ] 12 slides créées, numérotées
- [ ] 7 figures intégrées aux bons slides
- [ ] Équations en Cambria Math, lisibles (taille ≥ 24pt)
- [ ] Aucune superposition texte/image
- [ ] Marges respectées (0.35")
- [ ] Temps total ≤ 10 min (répétition chronométrée)
- [ ] Plan B : version PDF de secours
- [ ] Clé USB + envoi par email au prof

---

*Ce document sert de spécification complète pour construire le fichier .pptx final.*