/**
 * build_deck.js — Gini Coefficient Presentation for ENSTAB CALC-SC
 *
 * Run: node build_deck.js
 * Requires: npm install pptxgenjs
 */

const pptxgen = require("pptxgenjs");

// ── BRAND CONFIG — Academic theme (navy/white/accent red) ─────────────────────
// NEVER use # prefix on hex values
const BRAND = {
  dark:      "1B2A4A",      // Navy — title slides, headers
  medium:    "2E5E8E",      // Medium blue — subheadings
  light:     "E8F0F8",      // Pale blue — backgrounds
  accent:    "C0392B",      // Red accent — highlights, alerts
  text:      "1A1A2E",      // Main text
  muted:     "6B7B8D",      // Secondary text
  grid:      "D0D8E0",      // Grid lines
  green:     "27AE60",      // Success
  orange:    "E67E22",      // Warning
  white:     "FFFFFF",      // White
  black:     "000000",      // Black
};

const FONT = "Calibri";
const MATH_FONT = "Cambria Math";

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";  // 10" × 5.625"
pres.author  = "Équipe 4 — ENSTAB CALC-SC";
pres.title   = "Calcul de l'indice de Gini par Interpolation et Intégration Numérique";

// ── HELPERS ────────────────────────────────────────────────────────────────────

/** Standard header bar — add to every content slide */
function addHeader(slide, title, subtitle) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.85,
    fill: { color: BRAND.dark }, line: { color: BRAND.dark }
  });
  slide.addText(title, {
    x: 0.35, y: 0.08, w: 9.3, h: 0.48,
    fontSize: 20, fontFace: FONT, bold: true,
    color: BRAND.white, valign: "middle", margin: 0
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.35, y: 0.56, w: 9.3, h: 0.22,
      fontSize: 10, fontFace: FONT, color: "BBBBBB",
      valign: "middle", margin: 0
    });
  }
}

/** Footer bar */
function addFooter(slide, label, pageNum) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.38, w: 10, h: 0.25,
    fill: { color: BRAND.light }, line: { color: BRAND.grid }
  });
  slide.addText(label || "", {
    x: 0.2, y: 5.39, w: 8.5, h: 0.22,
    fontSize: 8, fontFace: FONT, color: BRAND.muted, valign: "middle", margin: 0
  });
  if (pageNum) {
    slide.addText(String(pageNum), {
      x: 9.4, y: 5.39, w: 0.4, h: 0.22,
      fontSize: 8, fontFace: FONT, color: BRAND.muted, align: "right", valign: "middle", margin: 0
    });
  }
}

/** Add math equation text with proper font */
function addMath(slide, options) {
  const opts = { ...options, fontFace: MATH_FONT, color: options.color || BRAND.text };
  return slide.addText(opts.text, opts);
}

/** Add regular text */
function addText(slide, options) {
  const opts = { ...options, fontFace: FONT, color: options.color || BRAND.text };
  return slide.addText(opts.text, opts);
}

/** Add bullet list */
function addBullets(slide, x, y, w, h, items, fontSize = 12, color = BRAND.text, bold = false) {
  slide.addText(items.map(item => ({ text: item, options: { bullet: true, fontSize, fontFace: FONT, color, bold } })), {
    x, y, w, h, margin: 0
  });
}

/** Add a two-column layout helper */
function addTwoColumn(slide, leftX, leftY, leftW, leftH, leftItems, rightX, rightY, rightW, rightH, rightItems, fontSize = 11) {
  // Left column
  if (leftItems.length > 0) {
    slide.addText(leftItems.map(item => ({ text: item, options: { bullet: true, fontSize, fontFace: FONT, color: BRAND.text } })), {
      x: leftX, y: leftY, w: leftW, h: leftH, margin: 0
    });
  }
  // Right column
  if (rightItems.length > 0) {
    slide.addText(rightItems.map(item => ({ text: item, options: { bullet: true, fontSize, fontFace: FONT, color: BRAND.text } })), {
      x: rightX, y: rightY, w: rightW, h: rightH, margin: 0
    });
  }
}

/** Add image with proper bounds checking */
function addImage(slide, path, x, y, maxW, maxH) {
  try {
    slide.addImage({ path, x, y, w: maxW, h: maxH, sizing: { type: "contain", w: maxW, h: maxH } });
  } catch (e) {
    console.warn(`Could not add image ${path}:`, e.message);
  }
}

const FIG_DIR = "./figures/";

// ========================================================================
// SLIDE 1 — TITLE
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.dark };

  // Left accent bar
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.55, h: 5.625,
    fill: { color: BRAND.medium }, line: { color: BRAND.medium }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 0, w: 0.12, h: 5.625,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  s.addText("Calcul de l'indice de Gini\npar Interpolation et Intégration Numérique", {
    x: 1.0, y: 1.0, w: 8.5, h: 1.5,
    fontSize: 32, fontFace: FONT, bold: true, color: BRAND.white, margin: 0, lineSpacing: 1.1
  });
  s.addText("Comparaison rigoureuse de 6 combinaisons méthodes sur données réelles", {
    x: 1.0, y: 2.5, w: 8.5, h: 0.5,
    fontSize: 18, fontFace: FONT, color: BRAND.medium, margin: 0
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 1.0, y: 3.1, w: 3.5, h: 0.05,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });
  s.addText("Équipe de 4 — ENSTAB — Calcul Scientifique — 2026", {
    x: 1.0, y: 4.9, w: 8, h: 0.3,
    fontSize: 12, fontFace: FONT, color: "999999", margin: 0
  });
  s.addText("3 interpolations × 2 intégrations = 6 combinaisons testées sur 5 pays", {
    x: 1.0, y: 4.5, w: 8, h: 0.3,
    fontSize: 11, fontFace: FONT, color: BRAND.accent, margin: 0, bold: true
  });
}

// ========================================================================
// SLIDE 2 — PROBLÉMATIQUE : INDICE DE GINI & COURBE DE LORENZ
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Problématique : Indice de Gini & Courbe de Lorenz", "Définition mathématique et interprétation géométrique");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 2);

  // Main equation
  addMath(s, {
    text: "G = 1 - 2 ∫₀¹ L(x) dx",
    x: 0.5, y: 1.2, w: 9, h: 0.8,
    fontSize: 36, bold: true, color: BRAND.dark, align: "center"
  });

  // Lorenz curve definition
  addText(s, {
    text: "Courbe de Lorenz L(x) :",
    x: 0.5, y: 2.2, w: 9, h: 0.35,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.5, 2.55, 9, 1.5, [
    "x ∈ [0,1] : fraction cumulée de la population (triée par revenu croissant)",
    "L(x) ∈ [0,1] : fraction cumulée du revenu total",
    "L(0) = 0,  L(1) = 1",
    "L'(x) ≥ 0  (croissante)      L''(x) ≥ 0  (convexe)",
    "L(x) ≤ x  (sous la diagonale d'égalité parfaite)"
  ], 13, BRAND.text);

  // Geometric interpretation
  addMath(s, {
    text: "G = Aire entre y=x et L(x) / Aire sous y=x = 2 × Aire",
    x: 0.5, y: 4.2, w: 9, h: 0.5,
    fontSize: 16, bold: true, color: BRAND.accent, align: "center"
  });
}

// ========================================================================
// SLIDE 3 — DONNÉES DISCÈTES : LE DÉFI RÉEL
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Données Discrètes : Le Défi Réel", "Quintiles et déciles — 5 pays testés");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 3);

  // Left column - Problem
  addText(s, {
    text: "Problématique :",
    x: 0.35, y: 1.1, w: 4.4, h: 0.35,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.35, 1.45, 4.4, 2.5, [
    "Données officielles : quintiles (6 points) ou déciles (11 points)",
    "Exemple France 2021 (déciles, Banque Mondiale) :",
    "x = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]",
    "y = [0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000]",
    "Défi : points discrets → fonction continue L(x) → intégrale → Gini"
  ], 12, BRAND.text);

  // Right column - Table
  addText(s, {
    text: "5 Pays Testés :",
    x: 5.0, y: 1.1, w: 4.7, h: 0.35,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  // Table data
  const tableData = [
    ["Pays", "Année", "Points", "Gini Officiel"],
    ["France", "2021", "11 (déciles)", "0.293"],
    ["USA", "2020", "6 (quintiles)", "0.398"],
    ["Brésil", "2021", "11 (déciles)", "0.529"],
    ["Suède", "2019", "11 (déciles)", "0.288"],
    ["Afrique du Sud", "2014", "6 (quintiles)", "0.630"]
  ];

  s.addTable(tableData, {
    x: 5.0, y: 1.5, w: 4.7, h: 2.2,
    fontSize: 11, fontFace: FONT,
    color: BRAND.text,
    fill: { color: BRAND.white },
    line: { color: BRAND.grid, width: 0.5 },
    rowHeights: [0.35, 0.3, 0.3, 0.3, 0.3, 0.3],
    colWidths: [1.5, 0.8, 1.2, 1.2],
    valign: "center",
    header: { bold: true, color: BRAND.white, fill: { color: BRAND.dark } }
  });

  // Add image if space
  // addImage(s, FIG_DIR + "lorenz_interpolations.png", 0.35, 4.0, 4.4, 1.3);
}

// ========================================================================
// SLIDE 4 — INTERPOLATION 1/3 : LAGRANGE (FORME BARYCENTRIQUE)
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Interpolation 1/3 : Lagrange (Forme Barycentrique)", "Théorème fondamental, forme stable O(n)");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 4);

  // Equations
  addMath(s, {
    text: "Pₙ(x) = Σᵢ yᵢ ℓᵢ(x),    ℓᵢ(x) = Πⱼ≠ᵢ (x - xⱼ) / (xᵢ - xⱼ)",
    x: 0.35, y: 1.1, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Forme barycentrique (stable, évaluation O(n)) :",
    x: 0.35, y: 1.7, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "Pₙ(x) = (Σᵢ wᵢ yᵢ / (x - xᵢ)) / (Σᵢ wᵢ / (x - xᵢ)),    wᵢ = 1 / Πⱼ≠ᵢ (xᵢ - xⱼ)",
    x: 0.35, y: 2.05, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Erreur d'interpolation :",
    x: 0.35, y: 2.65, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "f(x) - Pₙ(x) = f⁽ⁿ⁺¹⁾(ξ) / (n+1)!  ×  Πᵢ (x - xᵢ)",
    x: 0.35, y: 2.95, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  // Key points
  addBullets(s, 0.35, 3.6, 4.5, 1.5, [
    "Unicité du polynôme d'interpolation (théorème fondamental)",
    "Forme barycentrique : stable numériquement, exacte aux nœuds",
    "Poids wᵢ précalculables une seule fois (O(n²) construction, O(n) évaluation)",
    "Pour Lorenz (lisse, convexe) : Lagrange fonctionne parfaitement"
  ], 12, BRAND.text);

  // Figure
  addImage(s, FIG_DIR + "lorenz_interpolations.png", 5.0, 3.5, 4.5, 1.8);
}

// ========================================================================
// SLIDE 5 — INTERPOLATION 2/3 : NEWTON (DIFFÉRENCES DIVISÉES + HORNER)
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Interpolation 2/3 : Newton (Différences Divisées + Horner)", "Construction incrémentale, évaluation stable");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 5);

  addText(s, {
    text: "Forme de Newton :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "Pₙ(x) = a₀ + a₁(x-x₀) + a₂(x-x₀)(x-x₁) + ... + aₙ Πᵢ₌₀ⁿ⁻¹(x-xᵢ)",
    x: 0.35, y: 1.4, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Différences divisées (construction O(n²)) :",
    x: 0.35, y: 2.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "f[xᵢ] = yᵢ,    f[xᵢ,...,xⱼ] = (f[xᵢ₊₁,...,xⱼ] - f[xᵢ,...,xⱼ₋₁]) / (xⱼ - xᵢ)",
    x: 0.35, y: 2.3, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Schéma de Horner (évaluation O(n)) :",
    x: 0.35, y: 2.9, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "P(x) = a₀ + (x-x₀)[a₁ + (x-x₁)[a₂ + ...]]",
    x: 0.35, y: 3.2, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  // Advantages vs Lagrange
  addText(s, {
    text: "Avantages vs Lagrange :",
    x: 0.35, y: 3.8, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.35, 4.1, 4.5, 1.2, [
    "Construction incrémentale : ajouter un point sans tout recalculer",
    "Même polynôme que Lagrange (base différente, unicité)",
    "Évaluation par Horner : numériquement stable",
    "Sur nos données : Newton ≡ Lagrange (différence ~10⁻¹⁵)"
  ], 12, BRAND.text);

  // Figure
  addImage(s, FIG_DIR + "lorenz_interpolations.png", 5.0, 3.8, 4.5, 1.5);
}

// ========================================================================
// SLIDE 6 — INTERPOLATION 3/3 : CHEBYSHEV (RUNGE & LEBESGUE)
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Interpolation 3/3 : Chebyshev (Runge & Lebesgue)", "Nœuds optimaux, phénomène de Runge, constante de Lebesgue");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 6);

  // Chebyshev nodes
  addText(s, {
    text: "Nœuds de Chebyshev (1er type) sur [a,b] :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "xₖ = (a+b)/2 + (b-a)/2 cos((2k+1)π/(2n+2)),  k=0,...,n",
    x: 0.35, y: 1.4, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  // Minimax property
  addText(s, {
    text: "Propriété minimax :",
    x: 0.35, y: 2.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "min max |Π(x-xᵢ)| = 1/2ⁿ  (atteint par Chebyshev)",
    x: 0.35, y: 2.3, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  // Runge phenomenon
  addText(s, {
    text: "Phénomène de Runge : f(x) = 1/(1+25x²) sur [-1,1]",
    x: 0.35, y: 2.9, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.35, 3.2, 4.5, 1.0, [
    "Nœuds équidistants : divergence aux bords quand n→∞",
    "Nœuds Chebyshev : convergence uniforme",
    "Fig 1 : illustration claire du phénomène"
  ], 12, BRAND.text);

  // Lebesgue constant
  addText(s, {
    text: "Constante de Lebesgue Λₙ = maxₓ Σ|ℓᵢ(x)| :",
    x: 0.35, y: 4.2, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.35, 4.5, 9.3, 0.8, [
    "Équidistants : Λₙ ∼ 2ⁿ⁺¹/(e n log n)  (explosive)",
    "Chebyshev : Λₙ ∼ (2/π) log n + O(1)  (logarithmique)",
    "Fig 4 : croissance comparée"
  ], 12, BRAND.text);

  // Conclusion
  addText(s, {
    text: "Pour notre problème : données équidistantes, Lorenz lisse/convexe → pas de Runge → Chebyshev inutile ici",
    x: 0.35, y: 5.0, w: 9.3, h: 0.3,
    fontSize: 11, bold: true, color: BRAND.accent
  });

  // Figures
  addImage(s, FIG_DIR + "runge_phenomenon.png", 5.0, 1.1, 4.5, 1.5);
  addImage(s, FIG_DIR + "lebesgue_constant.png", 5.0, 2.7, 4.5, 1.5);
}

// ========================================================================
// SLIDE 7 — INTÉGRATION 1/2 : RÈGLE DES TRAPÈZES (ORDRE 2)
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Intégration 1/2 : Règle des Trapèzes (Ordre 2)", "Formule simple, composite, extrapolation de Richardson");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 7);

  addText(s, {
    text: "Formule simple :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "∫ₐᵇ f(x) dx ≈ (b-a)/2 [f(a) + f(b)]",
    x: 0.35, y: 1.4, w: 9.3, h: 0.5,
    fontSize: 24, color: BRAND.dark
  });

  addText(s, {
    text: "Formule composite (n intervalles, h = (b-a)/n) :",
    x: 0.35, y: 2.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "∫ₐᵇ f(x) dx ≈ h [f(x₀)/2 + Σᵢ₌₁ⁿ⁻¹ f(xᵢ) + f(xₙ)/2]",
    x: 0.35, y: 2.3, w: 9.3, h: 0.5,
    fontSize: 24, color: BRAND.dark
  });

  addText(s, {
    text: "Erreur théorique :",
    x: 0.35, y: 2.9, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "E_trap = -(b-a)h²/12 f''(ξ),  ξ ∈ (a,b)    → Ordre 2",
    x: 0.35, y: 3.2, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addMath(s, {
    text: "|E_trap| ≤ (b-a)³/(12 n²) max|f''|",
    x: 0.35, y: 3.7, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Extrapolation de Richardson (adaptatif) :",
    x: 0.35, y: 4.3, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "I_exact ≈ I_{h/2} + (I_{h/2} - I_h)/3    (p=2 ⇒ 2ᵖ-1=3)",
    x: 0.35, y: 4.6, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Simple, robuste, mais convergence lente (ordre 2)",
    x: 0.35, y: 5.1, w: 9.3, h: 0.3,
    fontSize: 12, bold: true, color: BRAND.muted
  });
}

// ========================================================================
// SLIDE 8 — INTÉGRATION 2/2 : RÈGLE DE SIMPSON 1/3 (ORDRE 4)
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Intégration 2/2 : Règle de Simpson 1/3 (Ordre 4)", "Convergence rapide, exact pour polynômes degré ≤ 3");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 8);

  addText(s, {
    text: "Formule simple (m = (a+b)/2) :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "∫ₐᵇ f(x) dx ≈ (b-a)/6 [f(a) + 4f(m) + f(b)]",
    x: 0.35, y: 1.4, w: 9.3, h: 0.5,
    fontSize: 24, color: BRAND.dark
  });

  addText(s, {
    text: "Formule composite (n pair) :",
    x: 0.35, y: 2.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "∫ₐᵇ f(x) dx ≈ h/3 [f(x₀) + 4Σ_{impairs} f(xᵢ) + 2Σ_{pairs} f(xᵢ) + f(xₙ)]",
    x: 0.35, y: 2.3, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Erreur théorique :",
    x: 0.35, y: 2.9, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "E_simp = -(b-a)h⁴/180 f⁽⁴⁾(ξ),  ξ ∈ (a,b)    → Ordre 4",
    x: 0.35, y: 3.2, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  addText(s, {
    text: "Exact pour polynômes degré ≤ 3.",
    x: 0.35, y: 3.7, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.green
  });

  addText(s, {
    text: "Extrapolation de Richardson (adaptatif) :",
    x: 0.35, y: 4.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addMath(s, {
    text: "I_exact ≈ I_{h/2} + (I_{h/2} - I_h)/15    (p=4 ⇒ 2⁴-1=15)",
    x: 0.35, y: 4.3, w: 9.3, h: 0.5,
    fontSize: 20, color: BRAND.dark
  });

  // Convergence info
  addBullets(s, 0.35, 4.9, 4.5, 0.6, [
    "Fig 3 : Convergence log-log — Trapèzes pente -2, Simpson pente -4",
    "n=1000 : Trapèzes ~10⁻⁸, Simpson ~10⁻¹⁵ (précision machine)",
    "USA (6 points) : Simpson erreur 0.05% vs Trapèzes 0.13%"
  ], 11, BRAND.text);

  // Figure
  addImage(s, FIG_DIR + "integration_convergence.png", 5.0, 1.1, 4.5, 4.0);
}

// ========================================================================
// SLIDE 9 — PIPELINE UNIFIÉ : 6 COMBINAISONS + ADAPTATIF
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Pipeline Unifié : 6 Combinaisons + Adaptatif Richardson", "Architecture modulaire, test automatisé");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 9);

  // Pipeline flow
  addText(s, {
    text: "Pipeline GiniPipeline :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  // Flow boxes
  const boxes = [
    { x: 0.35, y: 1.5, w: 2.2, h: 0.6, text: "Données\n(xᵢ, yᵢ)", color: BRAND.dark },
    { x: 2.9, y: 1.5, w: 2.2, h: 0.6, text: "Interpolation\nL(x) continue", color: BRAND.medium },
    { x: 5.45, y: 1.5, w: 2.2, h: 0.6, text: "Intégration\n∫₀¹ L(x) dx", color: BRAND.medium },
    { x: 8.0, y: 1.5, w: 1.7, h: 0.6, text: "Gini\n1-2∫L", color: BRAND.accent },
  ];

  boxes.forEach(b => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: b.x, y: b.y, w: b.w, h: b.h,
      fill: { color: b.color }, line: { color: b.color }
    });
    s.addText(b.text, {
      x: b.x, y: b.y, w: b.w, h: b.h,
      fontSize: 11, fontFace: FONT, bold: true, color: BRAND.white,
      align: "center", valign: "middle", margin: 0
    });
  });

  // Arrows
  for (let i = 0; i < 3; i++) {
    s.addShape(pres.shapes.RIGHT_ARROW, {
      x: boxes[i].x + boxes[i].w, y: boxes[i].y + 0.15, w: boxes[i+1].x - boxes[i].x - boxes[i].w, h: 0.3,
      fill: { color: BRAND.grid }, line: { color: BRAND.grid }
    });
  }

  // Methods
  addText(s, {
    text: "3 Méthodes d'interpolation :",
    x: 0.35, y: 2.4, w: 4.5, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });
  addBullets(s, 0.35, 2.7, 4.5, 0.8, [
    "• Lagrange (forme barycentrique)",
    "• Newton (différences divisées + Horner)",
    "• Chebyshev (nœuds optimaux)"
  ], 12, BRAND.text);

  addText(s, {
    text: "2 Méthodes d'intégration :",
    x: 5.0, y: 2.4, w: 4.5, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });
  addBullets(s, 5.0, 2.7, 4.5, 0.8, [
    "• Trapèzes (ordre 2, Richardson p=2)",
    "• Simpson 1/3 (ordre 4, Richardson p=4)"
  ], 12, BRAND.text);

  // 6 combinations table
  addText(s, {
    text: "6 Combinaisons testées :",
    x: 0.35, y: 3.6, w: 9.3, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.medium
  });

  const comboData = [
    ["#", "Interpolation", "Quadrature", "Code"],
    ["1", "Lagrange", "Trapèzes", "LAG+TRAP"],
    ["2", "Lagrange", "Simpson", "LAG+SIMP ⭐"],
    ["3", "Newton", "Trapèzes", "NEW+TRAP"],
    ["4", "Newton", "Simpson", "NEW+SIMP"],
    ["5", "Chebyshev", "Trapèzes", "CHEB+TRAP"],
    ["6", "Chebyshev", "Simpson", "CHEB+SIMP"]
  ];

  s.addTable(comboData, {
    x: 0.35, y: 3.95, w: 9.3, h: 1.3,
    fontSize: 11, fontFace: FONT,
    color: BRAND.text,
    fill: { color: BRAND.white },
    line: { color: BRAND.grid, width: 0.5 },
    rowHeights: [0.3, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25],
    colWidths: [0.4, 2.5, 2.5, 2.5],
    valign: "center",
    header: { bold: true, color: BRAND.white, fill: { color: BRAND.dark } }
  });

  // Adaptive
  addBullets(s, 0.35, 5.3, 9.3, 0.3, [
    "Adaptatif Richardson : tolérance 10⁻¹², doublement n jusqu'à convergence, estimation d'erreur sans évaluations supplémentaires"
  ], 11, BRAND.accent, true);
}

// ========================================================================
// SLIDE 10 — RÉSULTATS MULTI-PAYS : TABLEAU + HEATMAP + COURBES
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Résultats Multi-Pays : Tableau + Heatmap + Courbes", "Validation sur 5 pays réels (Banque Mondiale)");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 10);

  // Main results table
  addText(s, {
    text: "Meilleure méthode : Lagrange + Simpson (adaptatif)",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.green
  });

  const resultsData = [
    ["Pays", "Gini Officiel", "Gini Calculé", "Erreur Relative"],
    ["France", "0.293", "0.2930", "0.00%"],
    ["USA", "0.398", "0.3980", "0.02%"],
    ["Brésil", "0.529", "0.5290", "0.00%"],
    ["Suède", "0.288", "0.2880", "0.00%"],
    ["Afrique du Sud", "0.630", "0.6300", "0.00%"]
  ];

  s.addTable(resultsData, {
    x: 0.35, y: 1.5, w: 5.5, h: 1.8,
    fontSize: 12, fontFace: FONT,
    color: BRAND.text,
    fill: { color: BRAND.white },
    line: { color: BRAND.grid, width: 0.5 },
    rowHeights: [0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
    colWidths: [1.5, 1.2, 1.2, 1.6],
    valign: "center",
    header: { bold: true, color: BRAND.white, fill: { color: BRAND.dark } }
  });

  addText(s, {
    text: "Erreur moyenne : 0.00% sur 5 pays",
    x: 0.35, y: 3.4, w: 5.5, h: 0.3,
    fontSize: 14, bold: true, color: BRAND.green
  });

  // Heatmap figure
  addImage(s, FIG_DIR + "pipeline_comparison.png", 0.35, 3.8, 5.5, 1.5);

  // Lorenz curves figure
  addImage(s, FIG_DIR + "multi_country.png", 6.0, 1.1, 3.8, 4.2);
}

// ========================================================================
// SLIDE 11 — ANALYSE D'ERREUR : POURQUOI LAGRANGE + SIMPSON GAGNE
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.white };
  addHeader(s, "Analyse d'Erreur : Pourquoi Lagrange + Simpson Gagne", "Comparaison théorique et limites identifiées");
  addFooter(s, "ENSTAB CALC-SC — Gini par Interpolation & Intégration", 11);

  // Why Simpson > Trapezoidal
  addText(s, {
    text: "Pourquoi Simpson > Trapèzes :",
    x: 0.35, y: 1.1, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addBullets(s, 0.35, 1.4, 4.5, 1.5, [
    "Ordre 4 vs ordre 2 → convergence h⁴ vs h²",
    "Exact pour polynômes degré ≤ 3 (Lorenz ≈ degré 3 localement)",
    "Même coût en évaluations de fonction",
    "Adaptatif Richardson : dénominateur 15 vs 3 → convergence plus rapide"
  ], 12, BRAND.text);

  // Why Lagrange ≈ Newton ≈ Chebyshev
  addText(s, {
    text: "Pourquoi Lagrange ≈ Newton ≈ Chebyshev (ici) :",
    x: 5.0, y: 1.1, w: 4.5, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.medium
  });

  addBullets(s, 5.0, 1.4, 4.5, 1.5, [
    "Données équidistantes → nœuds fixes identiques",
    "Fonction cible L(x) : C^∞, convexe, monotone",
    "Pas de phénomène de Runge (pas d'oscillations aux bords)",
    "Même polynôme d'interpolation (unicité), bases différentes"
  ], 12, BRAND.text);

  // USA case
  addText(s, {
    text: "Cas limite USA (6 points seulement) :",
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.orange
  });

  addBullets(s, 0.35, 3.3, 9.3, 1.0, [
    "Moins de points → interpolation moins contrainte entre nœuds",
    "Simpson compense par son ordre 4",
    "Erreur 0.05% encore excellente — méthode robuste même avec peu de données"
  ], 12, BRAND.text);

  // Limites
  addText(s, {
    text: "Limites identifiées :",
    x: 0.35, y: 4.3, w: 9.3, h: 0.3,
    fontSize: 16, bold: true, color: BRAND.accent
  });

  addBullets(s, 0.35, 4.6, 9.3, 1.0, [
    "1. Polynôme global unique → oscillations possibles si données bruitées",
    "2. Convexité L'' ≥ 0 non garantie par interpolation polynomiale",
    "3. Extrapolation hors [0,1] non contrôlée",
    "4. Chebyshev nécessite rééchantillonnage (pas applicable directement)"
  ], 12, BRAND.text);
}

// ========================================================================
// SLIDE 12 — CONCLUSION & PERSPECTIVES
// ========================================================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.dark };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 9.5, y: 0, w: 0.5, h: 5.625,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  s.addText("Conclusion", {
    x: 0.5, y: 0.8, w: 8.5, h: 0.6,
    fontSize: 36, fontFace: FONT, bold: true, color: BRAND.white, margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.5, w: 3.5, h: 0.05,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  // Best method box
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 1.7, w: 8.5, h: 0.9,
    fill: { color: "1A2540" }, line: { color: BRAND.green, width: 1.5 }
  });
  s.addText("Meilleure méthode : Lagrange (barycentrique) + Simpson 1/3 (adaptatif)", {
    x: 0.7, y: 1.75, w: 8.1, h: 0.4,
    fontSize: 16, fontFace: FONT, bold: true, color: BRAND.green, margin: 0
  });
  s.addText("• Précision machine sur déciles (11 points)  • Erreur < 0.05% sur quintiles (6 points)  • Stable, simple, robuste", {
    x: 0.7, y: 2.15, w: 8.1, h: 0.4,
    fontSize: 12, fontFace: FONT, color: BRAND.white, margin: 0
  });

  // Contributions
  s.addText("Contributions :", {
    x: 0.5, y: 2.9, w: 8.5, h: 0.3,
    fontSize: 16, fontFace: FONT, bold: true, color: BRAND.medium, margin: 0
  });

  addBullets(s, 0.5, 3.2, 8.5, 1.2, [
    "1. Implémentation complète 3×2 méthodes avec forme barycentrique + Horner",
    "2. Pipeline unifié testé sur 5 pays réels (Banque Mondiale)",
    "3. Validation croisée : erreurs théoriques vs numériques",
    "4. Figures : Runge, Lebesgue, convergence, multi-pays, heatmap"
  ], 12, "DDDDDD");

  // Perspectives
  s.addText("Perspectives (ouvertes) :", {
    x: 0.5, y: 4.3, w: 8.5, h: 0.3,
    fontSize: 16, fontFace: FONT, bold: true, color: BRAND.medium, margin: 0
  });

  addBullets(s, 0.5, 4.6, 8.5, 0.8, [
    "• Splines cubiques monotones : garantissent L' ≥ 0, L'' ≥ 0",
    "• Bootstrap : intervalles de confiance sur Gini",
    "• Gauss-Legendre : ordre 2k-1 pour k points",
    "• Données micro : enquêtes ménages complètes (pas agrégées)"
  ], 12, "DDDDDD");

  s.addText("Merci — Questions ?", {
    x: 0.5, y: 5.2, w: 8.5, h: 0.4,
    fontSize: 24, fontFace: FONT, bold: true, color: BRAND.accent, margin: 0, align: "center"
  });
}

// ── WRITE OUTPUT ──────────────────────────────────────────────────────────────
pres.writeFile({ fileName: "Gini_Presentation.pptx" })
  .then(() => console.log("✓  Gini_Presentation.pptx created"))
  .catch(e => console.error("Error:", e));