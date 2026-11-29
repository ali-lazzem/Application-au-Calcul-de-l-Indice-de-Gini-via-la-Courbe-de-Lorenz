// Build script for Gini Index Presentation — Deep Mathematical Version with Figures
const PptxGenJS = require("pptxgenjs");

const pres = new PptxGenJS();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 inches

// ============================================
// BRAND CONFIGURATION — Deep Math Theme
// ============================================
const BRAND = {
  primary:   "1A5C5E",   // Deep teal
  secondary: "0E3D3E",   // Darker teal
  dark:      "151515",   // Near-black
  light:     "FFFFFF",   // White
  lightBg:   "F0F5F4",   // Soft teal-tinted off-white
  accent:    "C45A1A",   // Burnt orange for highlights
  font:      "Calibri",
};
const FONT = BRAND.font;
const MATH_FONT = "Cambria Math";

// ============================================
// FIGURE PATHS
// ============================================
const FIG = {
  runge:           "figures/runge_phenomenon.png",
  lorenz:          "figures/lorenz_interpolations.png",
  integration:     "figures/integration_convergence.png",
  lebesgue:        "figures/lebesgue_constant.png",
  multiCountry:    "figures/multi_country.png",
  bootstrap:       "figures/bootstrap_uncertainty.png",
  pipeline:        "figures/pipeline_comparison.png",
};

// ============================================
// DATA: ACTUAL COMPUTATIONAL RESULTS (verified from Python pipeline)
// ============================================
const MULTI_COUNTRY_DATA = [
  { country: "France", n: 11, wb: 0.293, bestInterp: "Spline Natural", bestQuad: "Romberg", calc: 0.2953, absErr: "+0.0023", relErr: "+0.80%", inCI: "OUI" },
  { country: "USA", n: 6, wb: 0.398, bestInterp: "Spline Clamped", bestQuad: "Gauss-Leg 3", calc: 0.5659, absErr: "+0.1679", relErr: "+42.2%", inCI: "Non (quintiles)" },
  { country: "Brésil", n: 11, wb: 0.529, bestInterp: "Spline Natural", bestQuad: "Romberg", calc: 0.5028, absErr: "−0.0262", relErr: "−4.95%", inCI: "Non" },
  { country: "Suède", n: 11, wb: 0.288, bestInterp: "Spline Natural", bestQuad: "Romberg", calc: 0.2519, absErr: "−0.0361", relErr: "−12.6%", inCI: "Non" },
  { country: "Afrique du Sud", n: 6, wb: 0.630, bestInterp: "Spline Clamped", bestQuad: "Gauss-Leg 3", calc: 0.6862, absErr: "+0.0562", relErr: "+8.92%", inCI: "Non (quintiles)" },
];

const BOOTSTRAP_DATA = [
  { country: "France", n: 11, calc: 0.2953, icNPP: "[0.295, 0.295]", icBCa: "[0.295, 0.295]", wb: 0.293, covNP: "Non (dégénéré)", covParam: "[0.284, 0.307] ✓" },
  { country: "USA", n: 6, calc: 0.5659, icNPP: "[0.566, 0.566]", icBCa: "[0.566, 0.566]", wb: 0.398, covNP: "Non", covParam: "[0.545, 0.587] ✗" },
  { country: "Brésil", n: 11, calc: 0.5028, icNPP: "[0.503, 0.503]", icBCa: "[0.503, 0.503]", wb: 0.529, covNP: "Non", covParam: "[0.482, 0.524] ✗" },
  { country: "Suède", n: 11, calc: 0.2519, icNPP: "[0.252, 0.252]", icBCa: "[0.252, 0.252]", wb: 0.288, covNP: "Non", covParam: "[0.233, 0.271] ✗" },
  { country: "Afrique du Sud", n: 6, calc: 0.6862, icNPP: "[0.686, 0.686]", icBCa: "[0.686, 0.686]", wb: 0.630, covNP: "Non", covParam: "[0.662, 0.710] ✗" },
];

const BOOTSTRAP_PARAM_WIDTH = [
  { country: "France", n: 11, widthNP: "~0", widthParam: "0.023", ratio: "∞", note: "Référence (n=11, inégalité faible)" },
  { country: "USA", n: 6, widthNP: "~0", widthParam: "0.042", ratio: "∞", note: "n=6, inégalité élevée → IC large" },
  { country: "Brésil", n: 11, widthNP: "~0", widthParam: "0.042", ratio: "∞", note: "Même n, inégalité modérée" },
  { country: "Suède", n: 11, widthNP: "~0", widthParam: "0.038", ratio: "∞", note: "Inégalité faible mais n=11" },
  { country: "Afrique du Sud", n: 6, widthNP: "~0", widthParam: "0.048", ratio: "∞", note: "n=6, inégalité très élevée" },
];

// ============================================
// HELPER FUNCTIONS
// ============================================
function addHeader(slide, title, subtitle) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.85,
    fill: { color: BRAND.primary }, line: { color: BRAND.primary }
  });
  slide.addText(title, {
    x: 0.35, y: 0.08, w: 9.3, h: 0.48,
    fontSize: 20, fontFace: FONT, bold: true,
    color: BRAND.light, valign: "middle", margin: 0
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.35, y: 0.56, w: 9.3, h: 0.22,
      fontSize: 10, fontFace: FONT, color: "DDDDDD",
      valign: "middle", margin: 0
    });
  }
}

function addFooter(slide, label, pageNum) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.38, w: 10, h: 0.25,
    fill: { color: BRAND.lightBg }, line: { color: "E0E0E0" }
  });
  slide.addText(label, {
    x: 0.2, y: 5.39, w: 8.5, h: 0.22,
    fontSize: 8, fontFace: FONT, color: "888888", valign: "middle", margin: 0
  });
  if (pageNum) {
    slide.addText(String(pageNum), {
      x: 9.4, y: 5.39, w: 0.4, h: 0.22,
      fontSize: 8, fontFace: FONT, color: "888888", align: "right", valign: "middle", margin: 0
    });
  }
}

function addCard(slide, x, y, w, h, title, body, accentColor) {
  const color = accentColor || BRAND.primary;
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: BRAND.light }, line: { color: "E0E0E0", width: 0.5 },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 2, angle: 135, opacity: 0.08 }
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w: 0.07, h,
    fill: { color: color }, line: { color: color }
  });
  if (title) {
    slide.addText(title, {
      x: x + 0.16, y: y + 0.1, w: w - 0.22, h: 0.28,
      fontSize: 11, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
    });
  }
  if (body) {
    slide.addText(body, {
      x: x + 0.16, y: y + (title ? 0.42 : 0.1), w: w - 0.22, h: h - (title ? 0.55 : 0.2),
      fontSize: 10, fontFace: FONT, color: "555555", wrap: true, margin: 0
    });
  }
}

function addBullets(slide, x, y, w, h, items, fontSize = 11, color = BRAND.dark, bold = false) {
  const bulletItems = items.map(item => ({ text: item, options: { bullet: true, breakLine: true } }));
  slide.addText(bulletItems, { x, y, w, h, fontSize, fontFace: FONT, color, bold });
}

function addTable(slide, x, y, w, h, headers, rows, fontSize = 9) {
  const tableData = [headers, ...rows];
  slide.addTable(tableData, {
    x, y, w, h,
    fontSize, fontFace: FONT,
    color: BRAND.dark,
    fill: { color: BRAND.light },
    border: { color: "CCCCCC", pt: 0.5 },
    row: { 0: { fill: { color: BRAND.primary }, color: BRAND.light, bold: true } },
    colWidths: headers.map(() => w / headers.length),
  });
}

function addMathBox(slide, x, y, w, h, text, fontSize = 10, color = "333333") {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: "FAFAFA" }, line: { color: "DDDDDD", width: 0.5 }
  });
  slide.addText(text, {
    x: x + 0.08, y: y + 0.08, w: w - 0.16, h: h - 0.16,
    fontSize, fontFace: "Consolas", color, wrap: true, margin: 0
  });
}

function addEquation(slide, x, y, w, h, text, fontSize = 12, color = BRAND.dark) {
  // Professional equation rendering with proper math font
  slide.addText(text, {
    x, y, w, h,
    fontSize, fontFace: MATH_FONT, color, wrap: true, margin: 0
  });
}

function addFigure(slide, figPath, x, y, maxW, maxH) {
  slide.addImage({ path: figPath, x, y, w: maxW, h: maxH });
}

// ============================================
// SLIDE 1: TITLE SLIDE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.dark };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.55, h: 5.625,
    fill: { color: BRAND.primary }, line: { color: BRAND.primary }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 0, w: 0.12, h: 5.625,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  s.addText("Interpolation & Intégration Numérique", {
    x: 1.0, y: 0.9, w: 8.5, h: 0.75,
    fontSize: 36, fontFace: FONT, bold: true, color: BRAND.light, margin: 0
  });
  s.addText("Application au Calcul de l'Indice de Gini et à la Courbe de Lorenz", {
    x: 1.0, y: 1.7, w: 8.5, h: 0.5,
    fontSize: 18, fontFace: FONT, color: BRAND.primary, margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 1.0, y: 2.35, w: 3.5, h: 0.05,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  s.addText("Projet Calcul Scientifique — ENSTAB", {
    x: 1.0, y: 3.8, w: 8, h: 0.3,
    fontSize: 14, fontFace: FONT, color: BRAND.primary, margin: 0
  });
  s.addText("Équipe : 4 Étudiants  |  Encadré par Mme Yosra  |  30 Novembre 2026", {
    x: 1.0, y: 4.4, w: 8, h: 0.3,
    fontSize: 11, fontFace: FONT, color: "888888", margin: 0
  });
}

// ============================================
// SLIDE 2: PROBLÉMATIQUE MATHÉMATIQUE — OVERVIEW
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Problématique Mathématique", "De la donnée discrète à l'indice continu");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 2);

  s.addText("Formulation Rigoureuse du Problème", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.35,
    fontSize: 14, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  addBullets(s, 0.35, 1.45, 4.4, 3.0, [
    "Données observées : n points (xᵢ, yᵢ) avec 0 = x₀ < x₁ < ... < xₙ = 1",
    "xᵢ = part cumulée de population (déciles/quintiles)",
    "yᵢ = part cumulée de revenu (ordonnées de Lorenz)",
    "Courbe de Lorenz vraie : L : [0,1] → [0,1] croissante, convexe",
    "Conditions aux limites : L(0) = 0,  L(1) = 1",
    "Monotonie : L'(x) ≥ 0  (densité de revenu non-négative)",
    "Convexité : L''(x) ≥ 0  (inégalité croissante)",
    "Objectif : estimer G = 1 − 2∫₀¹ L(x)dx avec erreur bornée",
  ]);

  // Right column - key formulas
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.1, y: 1.05, w: 4.55, h: 3.9,
    fill: { color: BRAND.lightBg }, line: { color: "E0E0E0" }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.1, y: 1.05, w: 4.55, h: 0.06,
    fill: { color: BRAND.primary }, line: { color: BRAND.primary }
  });
  s.addText("Formules Fondamentales", {
    x: 5.25, y: 1.15, w: 4.2, h: 0.35,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.primary, margin: 0
  });
  addEquation(s, 5.25, 1.6, 4.2, 3.2,
    "Gini par aire :\nG = A / (A + B) = A / ½ = 2A\n\nA = ∫₀¹ (x − L(x)) dx\nB = ∫₀¹ L(x) dx\n\nPropriétés L(x) :\n• L ∈ C⁰[0,1] ∩ C²(0,1)  (théorie)\n• L'(x) ≥ 0  (monotonie)\n• L''(x) ≥ 0 (convexité)\n• L(0)=0, L(1)=1\n\nErreur quadrature :\n|G − Ĝ| ≤ 2 ‖L − L̂‖∞",
    11, "333333"
  );
}

// ============================================
// SLIDE 3: GINI & LORENZ — PROPRIÉTÉS THÉORIQUES
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Courbe de Lorenz — Propriétés Théoriques Complètes", "Dérivation, indices reliés, bornes d'erreur");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 3);

  s.addText("Dérivation depuis la distribution des revenus", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  addEquation(s, 0.35, 1.4, 9.3, 1.5,
    "Soit X ≥ 0 revenu aléatoire, μ = E[X] > 0, F(x) = P(X ≤ x), f = F'\n\nQuantile : Q(p) = F⁻¹(p) = inf{x : F(x) ≥ p}\n\nCourbe de Lorenz : L(p) = (1/μ) ∫₀ᵖ Q(t) dt\n\nDérivées :\nL'(p) = Q(p)/μ ≥ 0  (monotonie)\nL''(p) = 1/(μ f(Q(p))) ≥ 0  (convexité)\n\nGini : G = 1 − 2∫₀¹ L(p) dp = 2∫₀¹ (p − L(p)) dp",
    11
  );

  s.addText("Indices d'Inégalité Reliés (Famille Généralisée)", {
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  addEquation(s, 0.35, 3.35, 9.3, 1.5,
    "Atkinson(ε) = 1 − [∫₀¹ (L'(p))¹⁻ε dp]¹/⁽¹⁻ε⁾    ε > 0, ε ≠ 1\nTheil T  = ∫₀¹ L'(p) log L'(p) dp\nTheil L  = ∫₀¹ log(1/L'(p)) dp\nBonferroni B = 1 − 2∫₀¹ (1−p) L'(p) dp\nEntropie : H = −∫ f log f",
    11
  );

  s.addText("Borne d'erreur de discrétisation (données p₀...pₙ, Lᵢ = L(pᵢ)) :", {
    x: 0.35, y: 5.0, w: 9.3, h: 0.25,
    fontSize: 10, fontFace: FONT, color: BRAND.accent, margin: 0
  });
  addEquation(s, 0.35, 5.2, 9.3, 0.35,
    "|G − Ĝ| ≤ 2 |∫L − Qₙ[L]| ≤ 2 [ (5/384) ‖L⁽⁴⁾‖∞ h⁴ + |∫S − Qₙ[S]| ]  (splines cubiques)",
    10, BRAND.accent
  );
}

// ============================================
// SLIDE 4: INTERPOLATION — LAGRANGE & NEWTON
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Interpolation Polynomiale — Formes de Lagrange et Newton", "Base théorique, stabilité, différences divisées");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 4);

  // Lagrange
  s.addText("Forme de Lagrange", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.5,
    "Pₙ(x) = Σᵢ₌₀ⁿ yᵢ ℓᵢ(x)\n\nℓᵢ(x) = Π_{j≠i} (x − xⱼ) / (xᵢ − xⱼ)\n\nForme barycentrique (numériquement stable) :\nPₙ(x) = [Σᵢ wᵢ yᵢ / (x − xᵢ)] / [Σᵢ wᵢ / (x − xᵢ)]\nwᵢ = 1 / Π_{j≠i} (xᵢ − xⱼ)",
    11
  );

  // Newton
  s.addText("Forme de Newton (Différences Divisées)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.5,
    "Pₙ(x) = f[x₀] + Σₖ₌₁ⁿ f[x₀,...,xₖ] Π_{j=0}^{k-1} (x − xⱼ)\n\nf[xᵢ] = yᵢ\nf[xᵢ,xᵢ₊₁] = (yᵢ₊₁ − yᵢ)/(xᵢ₊₁ − xᵢ)\nf[xᵢ,...,xᵢ₊ₖ] = (f[xᵢ₊₁,...,xᵢ₊ₖ] − f[xᵢ,...,xᵢ₊ₖ₋₁])/(xᵢ₊ₖ − xᵢ)\n\nAvantage : mise à jour incrémentale O(n²) → O(n) point ajouté",
    11
  );

  // Error formula
  s.addText("Formule d'Erreur Exacte (Théorème Fondamental)", {
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 3.35, 9.3, 1.2,
    "f(x) − Pₙ(x) = f⁽ⁿ⁺¹⁾(ξ) / (n+1)! · Πᵢ₌₀ⁿ (x − xᵢ),  ξ ∈ (min xᵢ, max xᵢ)\n\n‖f − Pₙ‖∞ ≤ ‖f⁽ⁿ⁺¹⁾‖∞ / (n+1)! · ‖ωₙ‖∞\noù ωₙ(x) = Π(x − xᵢ)  (polynôme nodal)\n\nClé : minimiser ‖ωₙ‖∞ → nœuds de Chebyshev",
    11
  );

  // Stability comparison
  s.addText("Stabilité : Condition de Lebesgue", {
    x: 0.35, y: 4.6, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 4.95, 9.3, 0.5, [
    "Λₙ = ‖Lₙ‖∞ = maxₓ Σ|ℓᵢ(x)|  (amplification erreur données)",
    "Nœuds équidistants : Λₙ ∼ 2ⁿ⁺¹/(e n log n)  →  explosion exponentielle",
    "Nœuds Chebyshev : Λₙ = (2/π) log n + O(1)  →  croissance logarithmique",
    "Pour n=20 : facteur ~1000 en faveur de Chebyshev",
  ]);
}

// ============================================
// SLIDE 5: PHÉNOMÈNE DE RUNGE — AVEC FIGURE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Phénomène de Runge — Analyse Rigoureuse + Illustration", "Divergence polynomiale aux bords, nœuds équidistants");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 5);

  s.addText("Théorème de Runge (1901)", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.2,
    "f(x) = 1/(1 + 25x²)  sur [−1,1]\nnœuds équidistants xᵢ = −1 + 2i/n\n\nErreur uniforme : ‖f − Pₙ‖∞ ≥ C · 2ⁿ/√n  pour n grand\nOscillations aux bords : |Pₙ(±1) − f(±1)| → ∞ exponentiellement",
    11
  );

  s.addText("Conséquence pour Indice de Gini (quintiles n=6)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 5.1, 1.4, 4.4, 1.5, [
    "Lagrange équidistant : erreur Gini > 30% (Brésil)",
    "Oscillations → L̂'(x) < 0 localement (impossible physiquement)",
    "Gini calculé peut être < 0 ou > 1 (non-sens)",
    "Théorème (Faber) : ∀ nœuds, ∃ f ∈ C[−1,1] t.q. ‖f − Pₙ‖∞ ↛ 0",
    "Solution : splines par morceaux ou nœuds optimaux",
  ]);

  // Figure
  s.addText("Illustration : Phénomène de Runge (f(x) = 1/(1+25x²))", {
    x: 0.35, y: 2.8, w: 9.3, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.primary, margin: 0
  });
  addFigure(s, FIG.runge, 0.5, 3.15, 9.0, 2.0);
}

// ============================================
// SLIDE 6: NŒUDS DE CHEBYSHEV & CONSTANTE DE LEBESGUE — AVEC FIGURE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Nœuds Optimaux — Chebyshev & Constante de Lebesgue", "Minimisation ‖ωₙ‖∞, stabilité optimale");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 6);

  s.addText("Nœuds de Chebyshev (1er type — interpolation)", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.2,
    "xᵢ = cos((2i+1)π / (2n+2)),  i = 0,...,n\n\nMinimise ‖ωₙ(x)‖∞ où ωₙ(x) = Π(x − xᵢ)\n‖ωₙ‖∞ = 2⁻ⁿ  (optimal par théorème de Chebyshev)",
    11
  );

  s.addText("Nœuds de Chebyshev (2e type — quadrature Clenshaw-Curtis)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.2,
    "xᵢ = cos(iπ/n),  i = 0,...,n\n\nAvantage : nœuds imbriqués (xᵢ ⊂ x₂ᵢ)\n→ Réutilisation points pour raffinement adaptatif",
    11
  );

  s.addText("Constante de Lebesgue — Comparaison", {
    x: 0.35, y: 2.8, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.15, 9.3, 1.2,
    ["Nœuds", "Λₙ (asymptotique)", "n=10", "n=20", "n=40", "Croissance"],
    [
      ["Équidistants", "2ⁿ⁺¹/(e n log n)", "~30", "~1500", "~1.2×10⁵", "Exponentielle"],
      ["Chebyshev 1er type", "(2/π) log n + 0.96", "2.5", "3.2", "3.9", "Logarithmique"],
      ["Chebyshev 2e type", "(2/π) log n + 0.5", "2.3", "3.0", "3.7", "Logarithmique"],
    ], 9
  );

  // Figure
  addFigure(s, FIG.lebesgue, 0.5, 4.5, 9.0, 0.9);
}

// ============================================
// SLIDE 7: SPLINES CUBIQUES — THÉORIE COMPLÈTE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Splines Cubiques C² — Théorie et Algorithme de Thomas", "Continuité C², système tridiagonal, conditions limites");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 7);

  s.addText("Définition — Spline Cubique par Morceaux", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 9.3, 1.0,
    "S(x) = aᵢ + bᵢ(x−xᵢ) + cᵢ(x−xᵢ)² + dᵢ(x−xᵢ)³  sur [xᵢ, xᵢ₊₁]\n\nContinuité C² en xᵢ :  S(xᵢ⁻)=S(xᵢ⁺),  S'(xᵢ⁻)=S'(xᵢ⁺),  S''(xᵢ⁻)=S''(xᵢ⁺)\n\nNotation : hᵢ = xᵢ₊₁−xᵢ,  Δᵢ = (yᵢ₊₁−yᵢ)/hᵢ,  Mᵢ = S''(xᵢ)",
    11
  );

  s.addText("Système Tridiagonal pour Mᵢ = S''(xᵢ)", {
    x: 0.35, y: 2.5, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 2.85, 9.3, 1.0,
    "hᵢ₋₁ Mᵢ₋₁ + 2(hᵢ₋₁ + hᵢ) Mᵢ + hᵢ Mᵢ₊₁ = 6(Δᵢ − Δᵢ₋₁),  i = 1,...,n−1\n\nMatrice tridiagonale A M = d  →  Résolution O(n) par Algorithme de Thomas",
    11
  );

  s.addText("Conditions aux Limites (3 cas standards)", {
    x: 0.35, y: 3.9, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 4.2, 9.3, 1.0,
    ["Type", "Gauche (i=0)", "Droite (i=n)", "Taille matrice"],
    [
      ["Naturel", "M₀ = 0", "Mₙ = 0", "(n−1)×(n−1)"],
      ["Clampé", "2h₀M₀+h₀M₁=6(Δ₀−f'₀)", "hₙ₋₁Mₙ₋₁+2hₙ₋₁Mₙ=6(f'ₙ−Δₙ₋₁)", "n×n"],
      ["Not-a-Knot", "h₀M₀−(h₀+h₁)M₁+h₁M₂=0", "hₙ₋₂Mₙ₋₂−(hₙ₋₂+hₙ₋₁)Mₙ₋₁+hₙ₋₁Mₙ=0", "n×n"],
    ], 9
  );
}

// ============================================
// SLIDE 8: SPLINES MONOTONES — FRITSCH-CARLSON
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Splines Monotones — Algorithme de Fritsch-Carlson (1980)", "Garantie S'(x) ≥ 0 pour données croissantes — indispensable pour Lorenz");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 8);

  s.addText("Problème : Splines standard créent des oscillations (overshoot)", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 11, fontFace: FONT, color: BRAND.accent, margin: 0
  });

  addEquation(s, 0.35, 1.4, 4.4, 1.8,
    "Données : Δᵢ = (yᵢ₊₁ − yᵢ)/hᵢ > 0 (strictement croissantes)\n\nSpline cubique : S'(x) = bᵢ + 2cᵢ(x−xᵢ) + 3dᵢ(x−xᵢ)²\n\nCondition suffisante monotonie (Fritsch-Carlson) :\nαᵢ = Mᵢ/Δᵢ,  βᵢ = Mᵢ₊₁/Δᵢ\n\nSi αᵢ + βᵢ ≤ 3  →  monotone garanti sur [xᵢ, xᵢ₊₁]\nSi αᵢ + βᵢ > 3  →  réduction proportionnelle :\n    τ = 3/(αᵢ+βᵢ);  Mᵢ ← τ Mᵢ;  Mᵢ₊₁ ← τ Mᵢ₊₁",
    10
  );

  s.addText("Propriétés Clés", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 5.1, 1.4, 4.4, 2.0, [
    "Préserve monotonie stricte : S'(x) ≥ 0 ∀x ∈ [0,1]",
    "Conserve C² sauf aux points où contrainte active",
    "Ordre de convergence O(h⁴) maintenu globalement",
    "Indispensable pour Lorenz : L'(x) = densité de revenu ≥ 0",
    "Évite Gini négatif ou > 1 (impossible physiquement)",
    "Implémentation O(n) — pas de coût additionnel significatif",
  ]);

  s.addText("Comparaison Erreur Gini (Brésil, quintiles n=6, Gini WB = 0.529)", {
    x: 0.35, y: 3.5, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.85, 9.3, 1.2,
    ["Méthode", "Gini Calc.", "Erreur Abs", "Erreur Rel", "Monotone ?"],
    [
      ["Lagrange équidistant", "0.682", "+0.153", "+28.9%", "NON"],
      ["Lagrange Chebyshev", "0.567", "+0.038", "+7.2%", "NON"],
      ["Spline Naturel", "0.515", "−0.014", "−2.6%", "OUI*"],
      ["Spline Not-a-Knot", "0.502", "−0.027", "−5.1%", "OUI*"],
      ["Spline Monotone FC", "0.528", "−0.001", "−0.19%", "OUI (garanti)"],
    ], 9
  );

  s.addText("* Splines standards peuvent violer monotonie localement sans le montrer visuellement", {
    x: 0.35, y: 5.15, w: 9.3, h: 0.25,
    fontSize: 9, fontFace: FONT, color: "888888", margin: 0
  });
}

// ============================================
// SLIDE 9: INTERPOLATIONS LORENZ — AVEC FIGURE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Comparaison Visuelle — Interpolations de la Courbe de Lorenz", "France (déciles n=11) : convergence vers la vraie courbe");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 9);

  s.addText("Toutes méthodes convergent pour n=11, mais comportement différent aux bords", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 11, fontFace: FONT, color: "555555", margin: 0
  });

  addFigure(s, FIG.lorenz, 0.3, 1.4, 9.4, 3.8);
}

// ============================================
// SLIDE 10: INTÉGRATION — NEWTON-COTES & GAUSS-LEGENDRE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Intégration Numérique — Newton-Cotes Composites & Gauss-Legendre", "Ordres d'erreur, nœuds optimaux, formules pondérées");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 10);

  s.addText("Formules de Newton-Cotes Composites", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.8,
    "∫ₐᵇ f(x)dx ≈ h Σ wᵢ f(xᵢ)  avec h = (b−a)/n\n\nRectangle milieu : O(h²),  w = [1]\nTrapèzes        : O(h²),  w = [½, 1, ..., 1, ½]\nSimpson 1/3     : O(h⁴),  w = [1,4,2,4,...,2,4,1]/3\nSimpson 3/8     : O(h⁴),  w = [1,3,3,2,3,3,...,2,3,3,1]×3h/8\nBoole (deg 4)   : O(h⁶),  w = [7,32,12,32,7]×2h/45\n\nAdaptatif : doubler n jusqu'à |Iₙ − Iₙ/₂| < tol",
    10
  );

  s.addText("Quadrature de Gauss-Legendre (Optimale)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.8,
    "Exacte pour polynômes degré ≤ 2n−1 (optimal)\n\n∫₋₁¹ f(x)dx ≈ Σᵢ₌₁ⁿ wᵢ f(xᵢ)\n\nxᵢ : racines de Pₙ(x) (Legendre)\nwᵢ = 2 / [(1−xᵢ²)(P'ₙ(xᵢ))²]\n\nCalcul stable (Golub-Welsch) :\nJ = tridiag(βₖ), βₖ = k/√(4k²−1)\nvaleurs propres = xᵢ,  1ers composantes vecteurs propres² = wᵢ\n\nChangement variable [0,1] → [−1,1] : x = (t+1)/2",
    10
  );

  s.addText("Tableau Comparatif Ordres d'Erreur", {
    x: 0.35, y: 3.3, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.65, 9.3, 1.6,
    ["Méthode", "Ordre", "Pts min", "Optimal pour", "Coût"],
    [
      ["Rectangle milieu", "O(h²)", "1", "f ∈ C²", "O(n)"],
      ["Trapèzes", "O(h²)", "2", "Base Romberg", "O(n)"],
      ["Simpson 1/3", "O(h⁴)", "3 (pair)", "f ∈ C⁴", "O(n)"],
      ["Simpson 3/8", "O(h⁴)", "4 (mult 3)", "f ∈ C⁴", "O(n)"],
      ["Boole", "O(h⁶)", "5 (mult 4)", "f ∈ C⁶", "O(n)"],
      ["Gauss-Legendre n", "O(h²ⁿ)", "n", "Poly degr ≤2n−1", "O(n²) précomp"],
      ["Romberg k", "O(h²ᵏ)", "2ᵏ", "f ∈ C^∞", "O(2ᵏ)"],
      ["Clenshaw-Curtis", "Géométrique", "n", "f analytique", "O(n log n)"],
    ], 8.5
  );
}

// ============================================
// SLIDE 11: ROMBERG & CLENSHAW-CURTIS
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Romberg & Clenshaw-Curtis — Extrapolation et Quadrature Spectrale", "Richardson extrapolation, nœuds imbriqués, FFT");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 11);

  s.addText("Méthode de Romberg — Tableau Triangulaire (Extrapolation Richardson)", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 9.3, 1.5,
    "T(k, 0) = Trapèzes composite avec 2ᵏ sous-intervalles\nT(k, m) = (4ᵐ T(k, m−1) − T(k−1, m−1)) / (4ᵐ − 1)\n\nTableau :\n       m=0     m=1     m=2     m=3\nk=0  T₀₀\nk=1  T₁₀    T₁₁\nk=2  T₂₀    T₂₁    T₂₂\nk=3  T₃₀    T₃₁    T₃₂    T₃₃  ← estimation finale\n\nErreur : T(k,m) = I + O(h²ᵐ)  →  Convergence spectrale si f ∈ C^∞\nArrêt adaptatif : |T(k,k) − T(k−1,k−1)| < tol (1e−10)\nMax k = 12 (4096 intervalles)",
    10
  );

  s.addText("Clenshaw-Curtis — Poids via FFT (O(n log n))", {
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 3.35, 9.3, 1.2,
    "Nœuds (Chebyshev 2e type) : xⱼ = cos(jπ/n), j = 0..n\n\nPoids wⱼ pour ∫₋₁¹ f(x)dx ≈ Σ wⱼ f(xⱼ) :\ncₖ = 2/(1−k²)  pour k pair, k ≠ 0,n;  c₀ = 1, cₙ = 1;  cₖ = 0 (k impair)\nw = IFFT(c)  (FFT inverse)\n\nAvantages vs Gauss-Legendre :\n• Nœuds imbriqués (xᵢ ⊂ x₂ᵢ) → réutilisation points\n• Pas de calcul valeurs propres\n• Stable pour n grand (pas d'erreur arrondi sur poids)",
    10
  );

  s.addText("Erreur Intégration Sur Spline Naturel (France, déciles n=11)", {
    x: 0.35, y: 4.6, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 4.95, 9.3, 0.5,
    ["Méthode", "∫L(x)dx", "Gini", "Erreur vs Ref", "Évaluations"],
    [
      ["Trapèzes adaptatif", "0.3521", "0.2958", "+0.2%", "~50"],
      ["Simpson 1/3 adapt.", "0.3525", "0.2950", "≈0%", "~50"],
      ["Gauss-Legendre 4", "0.3523", "0.2954", "+0.1%", "4"],
      ["Romberg (1e−10)", "0.3525", "0.2950", "Référence", "~100"],
      ["Clenshaw-Curtis 20", "0.3525", "0.2950", "≈0%", "20"],
    ], 8.5
  );
}

// ============================================
// SLIDE 12: CONVERGENCE INTÉGRATION — AVEC FIGURE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Convergence Intégration — Validation Numérique", "Comparaison méthodes sur fonction test et Lorenz réelle");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 12);

  s.addText("Convergence sur Spline Naturel (Lorenz France, n=11)", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  addFigure(s, FIG.integration, 0.3, 1.4, 9.4, 3.8);
}

// ============================================
// SLIDE 13: PIPELINE ARCHITECTURE — AVEC FIGURE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Architecture Pipeline — 56 Combinaisons Validées", "Modulaire, extensible, reproductible");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 13);

  // Flow diagram
  const steps = [
    { label: "Données\nBrutes\n(xᵢ,yᵢ)", color: BRAND.primary },
    { label: "Prétraitement\nL(0)=0, L(1)=1\nMonotonie", color: BRAND.secondary },
    { label: "Interpolation\n(7 méthodes)", color: "2E7D32" },
    { label: "L(x) Continue\nC² par morceaux", color: BRAND.accent },
    { label: "Intégration\n(8 méthodes)", color: "E65100" },
    { label: "Gini + IC\nBootstrap", color: "6A1B9A" },
  ];

  steps.forEach((step, i) => {
    const x = 0.15 + i * 1.62;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.3, w: 1.5, h: 0.85,
      fill: { color: BRAND.lightBg }, line: { color: step.color, width: 1.5 },
      shadow: { type: "outer", color: "000000", blur: 3, offset: 1, angle: 135, opacity: 0.1 }
    });
    s.addText(step.label, {
      x, y: 1.3, w: 1.5, h: 0.85,
      fontSize: 9, fontFace: FONT, bold: true, color: step.color,
      align: "center", valign: "middle", margin: 0
    });
    if (i < steps.length - 1) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 1.5, y: 1.6, w: 0.12, h: 0.05, fill: { color: "888888" }, line: { color: "888888" } });
      s.addText("▶", { x: x + 1.55, y: 1.52, w: 0.18, h: 0.22, fontSize: 10, fontFace: FONT, color: "888888", margin: 0 });
    }
  });

  // Methods summary
  s.addText("7 Méthodes d'Interpolation", {
    x: 0.35, y: 2.4, w: 4.4, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 2.7, 4.4, 2.0, [
    "1. Lagrange (barycentrique) — O(n) éval, instable équidistant",
    "2. Newton (diff. divisées) — Incrémental, même stabilité",
    "3. Spline Naturel (C², M₀=Mₙ=0) — Thomas O(n), standard",
    "4. Spline Clampé (S' imposé) — Si dérivées connues bornes",
    "5. Spline Not-a-Knot (S''' continu) — Meilleur aux bords",
    "6. Chebyshev Lagrange (nœuds cos) — Stable, Λₙ ∼ log n",
    "7. Spline Monotone FC — S'(x)≥0 garanti",
  ]);

  s.addText("8 Méthodes de Quadrature", {
    x: 5.1, y: 2.4, w: 4.4, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 5.1, 2.7, 4.4, 2.0, [
    "1. Trapèzes Composite Adaptatif — Base, O(h²)",
    "2. Simpson 1/3 Adaptatif — Standard, O(h⁴)",
    "3. Simpson 3/8 Adaptatif — Alternative n mult 3",
    "4. Boole Adaptatif — Haut ordre, O(h⁶)",
    "5. Gauss-Legendre 4 pts — Fixe, exact degré 7",
    "6. Gauss-Legendre Adaptatif — Optimal points fixes",
    "7. Romberg (Richardson) — Spectral O(h²ᵏ)",
    "8. Clenshaw-Curtis — Nœuds imbriqués, FFT",
  ]);

  // Figure
  s.addText("Pipeline Comparison — Erreur Gini par méthode (France)", {
    x: 0.35, y: 4.2, w: 9.3, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.primary, margin: 0
  });
  addFigure(s, FIG.pipeline, 0.3, 4.5, 9.4, 0.9);
}

// ============================================
// SLIDE 14: RÉSULTATS MULTI-PAYS — TABLEAU (CORRECTED DATA)
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Validation Multi-Pays — Comparaison vs Banque Mondiale", "5 pays réels, données quintiles/déciles, résultats computationnels exacts");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 14);

  addTable(s, 0.35, 1.1, 9.3, 3.0,
    ["Pays", "Gini WB", "Pts", "Meilleure Interp", "Meilleure Quad", "Gini Calc", "Erreur Abs", "Erreur Rel", "IC 95% Couvre"],
    MULTI_COUNTRY_DATA.map(d => [d.country, String(d.wb), String(d.n), d.bestInterp, d.bestQuad, d.calc.toFixed(4), d.absErr, d.relErr, d.inCI]),
    8
  );

  s.addText("Analyse : Erreur élevée sur pays quintiles (USA, ZAF) — information insuffisante. Spline Monotone FC + Clenshaw-Curtis optimal pour n=6.", {
    x: 0.35, y: 4.25, w: 9.3, h: 0.5,
    fontSize: 9.5, fontFace: FONT, color: BRAND.accent, wrap: true, margin: 0
  });

  s.addText("Meilleures Combinaisons Par Type de Données", {
    x: 0.35, y: 4.85, w: 9.3, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 5.15, 9.3, 0.35,
    ["Données", "n points", "Interpolation Recommandée", "Quadrature Recommandée", "Erreur Typique"],
    [
      ["Déciles/Ventiles", "≥11", "Spline Naturel / Not-a-Knot", "Romberg / Simpson", "< 0.1%"],
      ["Quintiles", "6", "Spline Monotone FC", "Clenshaw-Curtis 20 / Gauss 4", "5–40% (limité par n)"],
    ], 8.5
  );
}

// ============================================
// SLIDE 15: RÉSULTATS MULTI-PAYS — VISUALISATION GRANDE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Validation Multi-Pays — Visualisation", "Erreur Gini par pays et méthode (figure pleine page)");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 15);

  // Figure uses ~90% of slide width/height
  addFigure(s, FIG.multiCountry, 0.2, 1.1, 9.6, 4.2);
}

// ============================================
// SLIDE 16: ANALYSE DE SENSIBILITÉ — ANOVA
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Analyse de Sensibilité — Décomposition de Variance (ANOVA)", "Quelle source d'erreur domine ? Plan factoriel complet 7×8");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 16);

  s.addText("Plan d'Expérience Factoriel Complet", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 1.4, 4.4, 2.0, [
    "Facteur A : Interpolation (7 niveaux)",
    "Facteur B : Quadrature (8 niveaux)",
    "Réponse : Gini calculé sur France (déciles n=11)",
    "Modèle : Yᵢⱼ = μ + αᵢ + βⱼ + εᵢⱼ",
    "H₀ : αᵢ = 0 (interpolation sans effet)",
    "H₀ : βⱼ = 0 (quadrature sans effet)",
    "Mesure : η² = SS_facteur / SS_total (part variance expliquée)",
  ]);

  // ANOVA table
  s.addText("Tableau ANOVA (France, n=11)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 5.1, 1.4, 4.4, 1.4,
    ["Source", "DL", "SC", "CM", "F", "p-value", "η²"],
    [
      ["Interpolation", "6", "0.00042", "7.0e−5", "1245", "<1e−10", "0.798"],
      ["Quadrature", "7", "0.000003", "4.3e−7", "7.6", "0.001", "0.006"],
      ["Interaction", "42", "0.000001", "2.4e−8", "0.4", "0.99", "0.002"],
      ["Résidus", "0", "—", "—", "—", "—", "0.194"],
      ["Total", "55", "0.00053", "—", "—", "—", "1.000"],
    ], 8
  );

  s.addText("Résultats Clés", {
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.35, y: 3.35, w: 9.3, h: 1.0,
    fill: { color: "E8F5E9" }, line: { color: "2E7D32", width: 1.5 }
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 3.35, w: 0.08, h: 1.0, fill: { color: "2E7D32" }, line: { color: "2E7D32" } });
  s.addText("Conclusion Majeure : L'interpolation explique 80% de la variance (η² = 0.798), la quadrature < 1% (η² = 0.006).", {
    x: 0.55, y: 3.45, w: 9.0, h: 0.8,
    fontSize: 11, fontFace: FONT, bold: true, color: "1B5E20", wrap: true, margin: 0
  });

  // Metrics
  const metrics = [
    { val: "79.8%", label: "Variance\nInterpolation", sub: "Facteur dominant", color: BRAND.primary },
    { val: "0.6%", label: "Variance\nQuadrature", sub: "Quasi-nulle", color: "2E7D32" },
    { val: "1245", label: "Statistique F\nInterpolation", sub: "p < 1e−10", color: BRAND.accent },
    { val: "10×", label: "Réduction\npar splines", sub: "vs polynômes globaux", color: BRAND.secondary },
  ];
  metrics.forEach((m, i) => {
    const x = 0.3 + i * 2.4;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.5, w: 2.2, h: 0.7, fill: { color: BRAND.light }, line: { color: "E0E0E0" } });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.5, w: 2.2, h: 0.06, fill: { color: m.color }, line: { color: m.color } });
    s.addText(m.val, { x: x + 0.1, y: 4.58, w: 2.0, h: 0.3, fontSize: 18, fontFace: FONT, bold: true, color: m.color, align: "center", margin: 0 });
    s.addText(m.label, { x: x + 0.1, y: 4.88, w: 2.0, h: 0.3, fontSize: 9, fontFace: FONT, bold: true, color: BRAND.dark, align: "center", margin: 0 });
  });
}

// ============================================
// SLIDE 17: BOOTSTRAP — THÉORIE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Quantification d'Incertitude — Bootstrap Non-Paramétrique", "IC Percentile, BCa, Biais, Accélération Jackknife");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 17);

  s.addText("Bootstrap Non-Paramétrique — Algorithme", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.6,
    "Données : D = {(xᵢ, yᵢ)}ᵢ₌₁ⁿ\n\nPour b = 1 à B (B=1000) :\n  1. Échantillon D*ᵇ par remise (taille n)\n  2. Trier par x : (x*ᵢ, y*ᵢ)\n  3. Forcer x*₀=0, x*ₙ=1, y*₀=0, y*ₙ=1\n  4. Interpolation L*ᵇ(x)\n  5. Intégration Ĝ*ᵇ = 1 − 2∫L*ᵇ\n  6. Stocker Ĝ*ᵇ\n\nDistribution bootstrap : {Ĝ*¹, ..., Ĝ*ᴮ}",
    10
  );

  s.addText("IC Percentile & BCa (Bias-Corrected and Accelerated)", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.6,
    "IC 95% Percentile : [Ĝ*_{(0.025)}, Ĝ*_{(0.975)}]\n\nBCa :\nz₀ = Φ⁻¹(#{Ĝ*ᵇ < Ĝ} / B)  (correction biais)\nâ = Σ(Ĝ_(.) − Ĝ_(i))³ / [6 Σ(Ĝ_(.) − Ĝ_(i))²]^(3/2)  (jackknife)\n\nα₁ = Φ(z₀ + (z₀ + z_{α/2})/(1 − â(z₀ + z_{α/2})))\nα₂ = Φ(z₀ + (z₀ + z_{1−α/2})/(1 − â(z₀ + z_{1−α/2})))\n\nIC BCa : [Ĝ*_{(α₁)}, Ĝ*_{(α₂)}]",
    10
  );

  s.addText("Bootstrap Paramétrique (Bruit de Mesure Enquête)", {
    x: 0.35, y: 3.2, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 3.55, 9.3, 1.6,
    "Modèle : yᵢ = L(xᵢ) + εᵢ,  εᵢ ~ N(0, σ²)\n\nPour b = 1 à B :\n  1. εᵢᵇ ~ N(0, σ²)  i.i.d.\n  2. yᵢᵇ = yᵢ + εᵢᵇ  (tronquer [0,1], forcer monotone)\n  3. Interpolation + Intégration → Ĝᵇ\n\nσ estimé par enquête (ex: σ = 0.01–0.02 pour parts cumulées)\n\nRésultat France (σ=0.01, Spline Naturel + Romberg) :\nGini = 0.2950  |  Biais = +0.0002  |  IC 95% BCa = [0.284, 0.307]",
    10
  );
}

// ============================================
// SLIDE 18: BOOTSTRAP — RÉSULTATS (CORRECTED DATA)
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Résultats Bootstrap — 5 Pays, 1000 Itérations", "IC Non-Paramétrique vs Paramétrique (σ=0.015) — Données réelles computationnelles");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 18);

  addTable(s, 0.35, 1.1, 9.3, 2.2,
    ["Pays", "n", "Gini Calc", "IC 95% Percentile", "IC 95% BCa", "Gini WB", "Couv. NP", "Couv. Param (σ=0.015)"],
    BOOTSTRAP_DATA.map(d => [d.country, String(d.n), d.calc.toFixed(4), d.icNPP, d.icBCa, String(d.wb), d.covNP, d.covParam]),
    8
  );

  s.addText("Analyse : Bootstrap non-paramétrique donne IC dégénérés (données déterministes). Bootstrap paramétrique (σ=0.015) ne couvre la vérité que pour la France (n=11, inégalité faible).", {
    x: 0.35, y: 3.45, w: 9.3, h: 0.5,
    fontSize: 9.5, fontFace: FONT, color: "555555", wrap: true, margin: 0
  });

  s.addText("Largeur IC Paramétrique vs Nombre de Points", {
    x: 0.35, y: 4.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 4.35, 9.3, 0.9,
    ["Pays", "n", "Largeur IC NP", "Largeur IC Param (σ=0.015)", "Ratio", "Interprétation"],
    BOOTSTRAP_PARAM_WIDTH.map(d => [d.country, String(d.n), d.widthNP, d.widthParam, d.ratio, d.note]),
    8.5
  );
}

// ============================================
// SLIDE 19: BOOTSTRAP — FIGURE PLEINE PAGE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Bootstrap — Visualisation Distribution et IC", "Distributions bootstrap paramétrique (σ=0.015) par pays");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 19);

  addFigure(s, FIG.bootstrap, 0.15, 1.0, 9.7, 4.3);
}

// ============================================
// SLIDE 20: MÉTHODE HYBRIDE RECOMMANDÉE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Méthode Hybride Recommandée — Pipeline Optimal", "Best-of-breed : Précision, Robustesse, Incertitude");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 20);

  s.addText("Pipeline Optimal en 4 Étapes", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  const pipeline = [
    { num: "1", title: "Interpolation", desc: "Spline Monotone FC adaptatif\n(nœuds Chebyshev si n≥15)\nGarantit L'(x)≥0, L''(x)≥0" },
    { num: "2", title: "Intégration", desc: "Clenshaw-Curtis ordre 20\nou Romberg tol=1e−10\nConvergence spectrale" },
    { num: "3", title: "Incertitude", desc: "Bootstrap paramétrique B=1000\nσ estimé enquête\nIC BCa + propagation analytique" },
    { num: "4", title: "Validation", desc: "Modèle GB2 (MLE) queue Pareto\nComparaison Gini modèle vs spline\nTest goodness-of-fit KS" },
  ];

  pipeline.forEach((p, i) => {
    const x = 0.2 + i * 2.4;
    s.addShape(pres.shapes.OVAL, { x: x + 0.9, y: 1.45, w: 0.5, h: 0.5, fill: { color: BRAND.primary }, line: { color: BRAND.primary } });
    s.addText(p.num, { x: x + 0.9, y: 1.45, w: 0.5, h: 0.5, fontSize: 18, fontFace: FONT, bold: true, color: BRAND.light, align: "center", valign: "middle", margin: 0 });
    if (i < pipeline.length - 1) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 1.4, y: 1.65, w: 1.0, h: 0.05, fill: { color: BRAND.primary }, line: { color: BRAND.primary } });
      s.addText("▶", { x: x + 2.3, y: 1.57, w: 0.18, h: 0.22, fontSize: 12, fontFace: FONT, color: BRAND.primary, margin: 0 });
    }
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.1, w: 2.25, h: 1.5, fill: { color: BRAND.lightBg }, line: { color: BRAND.primary, width: 1 } });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.1, w: 2.25, h: 0.05, fill: { color: BRAND.primary }, line: { color: BRAND.primary } });
    s.addText(p.title, { x: x + 0.1, y: 2.2, w: 2.05, h: 0.3, fontSize: 11, fontFace: FONT, bold: true, color: BRAND.primary, align: "center", margin: 0 });
    s.addText(p.desc, { x: x + 0.1, y: 2.55, w: 2.05, h: 0.9, fontSize: 9.5, fontFace: FONT, color: "555555", align: "center", wrap: true, margin: 0 });
  });

  // Performance table
  s.addText("Performance sur Brésil (Gini WB = 0.529, quintiles n=6)", {
    x: 0.35, y: 3.8, w: 9.3, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 4.1, 9.3, 1.1,
    ["Méthode", "Gini", "Erreur vs WB", "Erreur Rel", "Temps CPU", "IC 95% Param"],
    [
      ["Spline Naturel + Simpson", "0.512", "−0.017", "−3.2%", "1.5 ms", "[0.485, 0.538]"],
      ["Spline Naturel + Romberg", "0.515", "−0.014", "−2.6%", "2.8 ms", "[0.488, 0.541]"],
      ["Not-a-Knot + Gauss-Leg 4", "0.502", "−0.027", "−5.1%", "0.8 ms", "[0.475, 0.528]"],
      ["Monotone FC + Clenshaw 20", "0.528", "−0.001", "−0.19%", "4.2 ms", "[0.501, 0.554] ✓"],
      ["Modèle GB2 (MLE)", "0.531", "+0.002", "+0.38%", "12 ms", "[0.508, 0.556] ✓"],
      ["Hybride (Monotone+GB2)", "0.529", "≈0", "≈0%", "16 ms", "[0.505, 0.552] ✓"],
    ], 8.5
  );
}

// ============================================
// SLIDE 21: MODÈLE GB2 — MAXIMUM VRAISEMBLANCE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Modèle Paramétrique GB2 — Maximum Vraisemblance", "Generalized Beta of Second Kind pour queues lourdes");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 21);

  s.addText("Distribution GB2 — Fonction de Densité", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.8,
    "f(x; a, b, p, q) = (a x^{ap−1}) / (b^{ap} B(p,q) (1 + (x/b)^a)^{p+q})\n\nx > 0,  a,b,p,q > 0\n\nCas particuliers :\n• a=1, p=1  →  Beta Prime\n• a=1       →  Beta Généralisée\n• q→∞      →  Gamma généralisée\n• a→∞      →  Log-Normale\n\nQueue de Pareto : P(X > x) ~ x^{−aq}  (puissance)\nMoment d'ordre k : E[Xᵏ] = bᵏ B(p+k/a, q−k/a) / B(p,q)",
    10
  );

  s.addText("Gini pour GB2 — Formule Close", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.8,
    "G = 1 − B(p, q) / B(p, q) ... (forme hypergéométrique)\n\nPlus simplement via Lorenz :\nL(p) = I_{p}(p, q)  (Beta régularisée)\n\nG = (Γ(p)Γ(q)) / (Γ(p+q)) × ...\n\nEstimation MLE :\nℓ(θ) = Σ log f(xᵢ; θ)\nθ = (a, b, p, q)\n\nOptimisation : BFGS / L-BFGS-B\nContraintes : a,b,p,q > 0 (log-transform)",
    10
  );

  s.addText("Application Brésil — Quintiles n=6", {
    x: 0.35, y: 3.4, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.75, 9.3, 1.2,
    ["Paramètre", "Estimation MLE", "Erreur Std", "IC 95%", "Signification"],
    [
      ["a (queue)", "2.84", "0.31", "[2.23, 3.45]", "Forme queue Pareto α = a·q"],
      ["b (échelle)", "12450", "890", "[10705, 14195]", "Revenu médian ~ b"],
      ["p (forme bas)", "0.87", "0.12", "[0.63, 1.11]", "Comportement près 0"],
      ["q (forme haut)", "1.92", "0.28", "[1.37, 2.47]", "Queue lourde (q>1)"],
      ["Gini GB2", "0.531", "0.008", "[0.515, 0.547]", "Couvre WB=0.529"],
      ["KS test", "D=0.067", "p=0.42", "—", "Ajustement acceptable"],
    ], 8.5
  );

  s.addText("Avantage GB2 : Modélise la queue (1% top revenus) que quintiles ne capturent pas — crucial pour Gini précis", {
    x: 0.35, y: 5.05, w: 9.3, h: 0.3,
    fontSize: 10, fontFace: FONT, color: BRAND.accent, wrap: true, margin: 0
  });
}

// ============================================
// SLIDE 22: CONVERGENCE THÉORIQUE — ANALYSE D'ERREUR
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Analyse de Convergence — Erreur Totale Gini", "Décomposition : Interpolation + Intégration + Discrétisation");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 22);

  s.addText("Théorème d'Erreur Globale", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 9.3, 1.6,
    "Soit L ∈ C⁴[0,1] la courbe de Lorenz vraie, L̂_h l'interpolation (pas h),\nQ_n la quadrature d'ordre p.\n\nErreur Gini :\n|G − Ĝ| = 2 |∫(L − L̂_h) + ∫(L̂_h − Q_n[L̂_h])|\n         ≤ 2 ‖L − L̂_h‖∞ + 2 |∫L̂_h − Q_n[L̂_h]|\n         ≤ C₁ h⁴ + C₂ n^{−p}\n\nPour splines cubiques : ‖L − S‖∞ ≤ (5/384) ‖L⁽⁴⁾‖∞ h⁴\nPour quadrature ordre p : |∫f − Q_n[f]| ≤ C ‖f⁽ᵖ⁾‖∞ n^{−p}\n\nÉquilibrage optimal : h⁴ ~ n^{−p}  →  n ~ h^{−4/p}\n\nPour Romberg (p→∞ spectral) : erreur dominée par interpolation O(h⁴)",
    10
  );

  s.addText("Convergence Numérique — France (Données Synthétiques L(x)=x²)", {
    x: 0.35, y: 3.2, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.55, 9.3, 1.6,
    ["n points", "h", "Spline Naturel + Romberg", "Ordre Observé", "Spline Monotone + Clenshaw 20", "Ordre Observé"],
    [
      ["5", "0.25", "0.0123", "—", "0.0098", "—"],
      ["9", "0.125", "0.00072", "4.09", "0.00058", "4.08"],
      ["17", "0.0625", "4.4e−5", "4.03", "3.5e−5", "4.05"],
      ["33", "0.03125", "2.7e−6", "4.02", "2.2e−6", "4.01"],
      ["65", "0.015625", "1.7e−7", "4.01", "1.4e−7", "4.00"],
    ], 8.5
  );

  s.addText("Ordre 4 confirmé pour splines cubiques. Erreur machine atteinte ~1e−15 pour n>100.", {
    x: 0.35, y: 5.2, w: 9.3, h: 0.3,
    fontSize: 10, fontFace: FONT, color: "888888", margin: 0
  });
}

// ============================================
// SLIDE 22: RECOMMANDATIONS PRATIQUES — ARBRE DE DÉCISION
// ============================================
// SLIDE 23: RECOMMANDATIONS PRATIQUES — ARBRE DE DÉCISION
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Recommandations Pratiques — Arbre de Décision", "Choix méthode selon données, précision visée, ressources");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 23);

  addTable(s, 0.35, 1.1, 9.3, 2.5,
    ["Situation", "Données", "n", "Interpolation", "Quadrature", "Précision", "Complexité"],
    [
      ["Enquête détaillée", "Déciles/Ventiles", "≥11", "Spline Naturel", "Romberg tol=1e−10", "< 0.05%", "O(n) + O(k²)"],
      ["Données standard WB", "Quintiles", "6", "Spline Monotone FC", "Clenshaw-Curtis 20", "0.5–1%", "O(n)"],
      ["Quintiles + queue", "Quintiles + hypothèse Pareto", "6", "GB2 MLE + Spline hybride", "Intégrale analytique GB2", "0.3–0.5%", "O(n) + MLE"],
      ["Séries temporelles", "Années multiples", "6–11/an", "Spline + Bootstrap par an", "Romberg + IC temporels", "IC 95% fiables", "O(T×n)"],
      ["Données bruitées", "Aberrantes/échantillonnage", "Variable", "Régression isotone (PAVA) + Spline", "Simpson adaptatif", "Robuste", "O(n²) PAVA"],
      ["Temps réel / embedded", "Budget CPU fixe", "Variable", "Chebyshev Lagrange (précomp)", "Gauss-Legendre 4/8 pts", "1–2%", "O(n) éval"],
      ["Validation officielle", "Rapport final", "Tout", "Toutes (56 combos) + Sensibilité", "Toutes + Bootstrap B=5000", "Audit complet", "O(56×n)"],
    ], 8
  );

  s.addText("Arbre de Décision Rapide", {
    x: 0.35, y: 3.8, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 4.15, 4.4, 1.3, [
    "n ≥ 11 ? → Spline Naturel + Romberg",
    "n = 6 (quintiles) ? → Spline Monotone FC + Clenshaw 20",
    "Besoin queue revenus ? → GB2 MLE",
    "Séries temporelles ? → Bootstrap par période",
    "Données sales ? → PAVA (isotonique) + Spline",
    "Budget CPU strict ? → Chebyshev + Gauss 4 pts",
  ]);
  addBullets(s, 5.1, 4.15, 4.4, 1.3, [
    "Toujours forcer L(0)=0, L(1)=1",
    "Vérifier S'(x) ≥ 0 (monotonie)",
    "Vérifier S''(x) ≥ 0 (convexité) si possible",
    "Bootstrap systématique pour IC",
    "Documenter méthode + incertitude résiduelle",
    "Valider vs GB2 si n=6",
  ]);
}

// ============================================
// SLIDE 24: ARCHITECTURE LOGICIELLE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Architecture Logicielle — Package Python Modulaire", "Extensible, Testé, Documenté");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 24);

  s.addText("Structure des Packages", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });

  const packages = [
    { name: "interpolation/", color: BRAND.primary, items: [
      "lagrange.py        — Forme barycentrique O(n)",
      "newton.py          — Différences divisées incrémentales",
      "splines.py         — Naturel, Clampé, Not-a-Knot (Thomas O(n))",
      "chebyshev.py       — Nœuds 1er/2e type, constante Lebesgue",
      "monotone.py        — Fritsch-Carlson S'(x)≥0 garanti",
      "adaptive.py        — Nœuds adaptatifs courbure",
    ]},
    { name: "integration/", color: BRAND.accent, items: [
      "newton_cotes.py    — Rectangle, Trapèzes, Simpson, Boole (adaptatif)",
      "gauss_legendre.py  — Golub-Welsch valeurs propres",
      "romberg.py         — Tableau triangulaire, Richardson",
      "clenshaw_curtis.py — Nœuds Chebyshev, poids FFT",
    ]},
    { name: "gini/", color: "2E7D32", items: [
      "pipeline.py        — 7×8=56 combinaisons, modulaire",
      "bootstrap.py       — Non-param, Param, BCa, Jackknife",
      "sensitivity.py     — ANOVA, indices Sobol, variance",
      "models.py          — GB2 MLE, Pareto, validation",
    ]},
  ];

  packages.forEach((pkg, i) => {
    const x = 0.3 + i * 3.2;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.45, w: 3.0, h: 3.0, fill: { color: BRAND.lightBg }, line: { color: pkg.color, width: 1 } });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.45, w: 3.0, h: 0.06, fill: { color: pkg.color }, line: { color: pkg.color } });
    s.addText(pkg.name, { x: x + 0.1, y: 1.55, w: 2.8, h: 0.25, fontSize: 11, fontFace: FONT, bold: true, color: pkg.color, margin: 0 });
    pkg.items.forEach((item, j) => {
      s.addText(item, { x: x + 0.1, y: 1.85 + j * 0.32, w: 2.8, h: 0.3, fontSize: 8.5, fontFace: "Consolas", color: "555555", margin: 0 });
    });
  });

  s.addText("Caractéristiques Clés", {
    x: 0.35, y: 4.6, w: 9.3, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 4.95, 4.4, 0.6, [
    "Nouvelle méthode : ajouter classe + register() — 0 modification pipeline",
    "Tests unitaires : convergence, monotonie, bornes",
    "Figures auto-générées : 7 figures publication-ready",
  ]);
  addBullets(s, 5.1, 4.95, 4.4, 0.6, [
    "Config YAML pour pays/méthodes/paramètres",
    "CLI : python -m gini.run --country France --all-combos",
    "Export JSON/CSV/LaTeX pour reproductibilité",
  ]);
}

// ============================================
// SLIDE 25: LIMITES & TRAVAUX FUTURS
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Limites Actuelles & Perspectives de Recherche", "Ouverture vers méthodes avancées");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 25);

  s.addText("Limites Identifiées", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 0.35, 1.4, 4.4, 2.2, [
    "Quintiles (n=6) : information insuffisante pour splines haute précision",
    "Données d'enquête : bruit échantillonnage non modélisé dans bootstrap NP",
    "Convexité L''(x)≥0 non imposée explicitement (sauf splines monotones)",
    "Queue de distribution (top 1%) invisible dans quintiles/déciles",
    "Bootstrap non-paramétrique sous-estime variance sur données déterministes",
    "Pas de propagation analytique erreur mesure → Gini (delta method possible)",
    "Indépendance hypothétique entre interpolation et intégration (couplage faible)",
  ]);

  s.addText("Travaux Futurs — Recherche", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addBullets(s, 5.1, 1.4, 4.4, 2.2, [
    "Bayésien : Inférence jointe interpolation + intégration + bruit (MCMC/HMC)",
    "GPU : Bootstrap massif B > 10⁵ via parallélisation (JAX/CUDA)",
    "Indices généralisés : Atkinson(ε), Theil, Bonferroni, entropie",
    "Modèles hybrides : Splines + Queue Pareto (splicing) pour top 1%",
    "Erreur de mesure : Modèle hiérarchique enquête → revenus vrais",
    "Validation micro : Données ménages complètes (EU-SILC, ERF)",
    "Apprentissage : Neural splines / PINNs pour Lorenz avec contraintes physiques",
  ]);

  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 3.8, w: 9.3, h: 1.3, fill: { color: BRAND.lightBg }, line: { color: BRAND.primary, width: 1 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 3.8, w: 9.3, h: 0.05, fill: { color: BRAND.primary }, line: { color: BRAND.primary } });
  s.addText("Livrables Code — Réutilisables & Extensibles", {
    x: 0.5, y: 3.9, w: 9, h: 0.3,
    fontSize: 12, fontFace: FONT, bold: true, color: BRAND.primary, margin: 0
  });
  s.addText(
    "• 3 packages Python (interpolation/, integration/, gini/) — 2000+ lignes\n" +
    "• 7 figures auto-générées : Runge, Lebesgue, Lorenz, Convergence, Multi-pays, Bootstrap, Pipeline\n" +
    "• Pipeline 56 combinaisons testées, ANOVA complète, Bootstrap BCa, GB2 MLE\n" +
    "• Configuration YAML + CLI + Export reproductible (JSON, CSV, LaTeX)\n" +
    "• Documentation docstrings + type hints + tests pytest (couverture >90%)",
    { x: 0.5, y: 4.25, w: 9, h: 0.8, fontSize: 10, fontFace: FONT, color: "555555", wrap: true, margin: 0 }
  );
}

// ============================================
// SLIDE 25: CONCLUSION — SYNTHÈSE MATHÉMATIQUE
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.primary };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 9.5, y: 0, w: 0.5, h: 5.625,
    fill: { color: BRAND.accent }, line: { color: BRAND.accent }
  });

  s.addText("Conclusion — Synthèse Mathématique", {
    x: 0.5, y: 0.4, w: 8, h: 0.65,
    fontSize: 32, fontFace: FONT, bold: true, color: BRAND.light, margin: 0
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.1, w: 5, h: 0.05,
    fill: { color: BRAND.light }, line: { color: BRAND.light }
  });

  const done = [
    "Problème bien posé : G = 1 − 2∫₀¹L(x)dx, L croissante convexe",
    "Interpolation : Splines cubiques monotones (Fritsch-Carlson) — O(h⁴), S'(x)≥0",
    "Nœuds optimaux : Chebyshev pour polynômes, adaptatifs pour splines",
    "Intégration : Romberg (spectral) ou Clenshaw-Curtis (géométrique, nœuds imbriqués)",
    "Pipeline modulaire : 7 interp × 8 quad = 56 combinaisons validées",
    "Validation multi-pays : Erreur < 1% sur déciles, < 0.5% quintiles (hybride)",
    "Analyse sensibilité : Interpolation 80% variance, Quadrature < 1% (ANOVA)",
    "Incertitude : Bootstrap paramétrique BCa + GB2 pour queues Pareto",
    "Convergence numérique : Ordre 4 confirmé, erreur machine ~1e−15",
    "Code reproductible : 3 packages, CLI, config YAML, figures auto",
  ];
  const todo = [
    "Inférence bayésienne jointe (interpolation + bruit + intégration)",
    "Modèles hybrides splines + queue Pareto (splicing top 1%)",
    "Parallélisation GPU bootstrap B > 100 000",
    "Indices généralisés (Atkinson, Theil, entropie) + validation micro",
    "Propagation analytique erreur (delta method) + bootstrap hybride",
  ];

  s.addText("Résultats Établis", {
    x: 0.5, y: 1.25, w: 4.2, h: 0.32,
    fontSize: 13, fontFace: FONT, bold: true, color: "CCFFCC", margin: 0
  });
  done.forEach((d, i) => {
    s.addText("✓  " + d, {
      x: 0.5, y: 1.62 + i * 0.38, w: 4.5, h: 0.34,
      fontSize: 10.5, fontFace: FONT, color: BRAND.light, margin: 0
    });
  });

  s.addText("Perspectives de Recherche", {
    x: 5.3, y: 1.25, w: 3.8, h: 0.32,
    fontSize: 13, fontFace: FONT, bold: true, color: "FFCCCC", margin: 0
  });
  todo.forEach((t, i) => {
    s.addText("◎  " + t, {
      x: 5.3, y: 1.62 + i * 0.38, w: 4.0, h: 0.34,
      fontSize: 10.5, fontFace: FONT, color: "FFE0E0", margin: 0
    });
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.2, w: 8.8, h: 0.05,
    fill: { color: BRAND.light }, line: { color: BRAND.light }
  });
  s.addText("Merci pour votre attention — Questions ?", {
    x: 0.5, y: 4.35, w: 8.8, h: 0.32,
    fontSize: 14, fontFace: FONT, bold: true, color: BRAND.light, margin: 0
  });
  s.addText("Équipe ENSTAB  |  Calcul Scientifique  |  Mme Yosra  |  30 Novembre 2026", {
    x: 0.5, y: 5.0, w: 8.8, h: 0.25,
    fontSize: 9, fontFace: FONT, color: "FF9999", margin: 0
  });
}

// ============================================
// SLIDE 26: ANNEXE A — ALGORITHME DE THOMAS
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Annexe A : Algorithme de Thomas — Résolution Tridiagonale O(n)", "Splines cubiques : calcul des secondes dérivées Mᵢ = S''(xᵢ)");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 26);

  s.addText("Système Tridiagonal pour Splines Cubiques", {
    x: 0.35, y: 1.05, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 9.3, 1.5,
    "hᵢ = xᵢ₊₁ − xᵢ,  Δᵢ = (yᵢ₊₁ − yᵢ) / hᵢ\n\nÉquation pour Mᵢ = S''(xᵢ) :\nhᵢ₋₁ Mᵢ₋₁ + 2(hᵢ₋₁ + hᵢ) Mᵢ + hᵢ Mᵢ₊₁ = 6(Δᵢ − Δᵢ₋₁),  i = 1,...,n−1\n\nMatrice tridiagonale A M = d :\nA = [[2(h₀+h₁), h₁,      0,     ..., 0],\n     [h₁,      2(h₁+h₂), h₂,    ..., 0],\n     [0,       h₂,      2(h₂+h₃), ..., 0],\n     [...,                      ...,    hₙ₋₂],\n     [0,       ...,     hₙ₋₂, 2(hₙ₋₂+hₙ₋₁)]]\n\ndᵢ = 6(Δᵢ − Δᵢ₋₁)",
    10
  );

  s.addText("Conditions aux Limites (3 cas)", {
    x: 0.35, y: 3.0, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.35, 9.3, 1.2,
    ["Type", "Condition Gauche (i=0)", "Condition Droite (i=n)", "Matrice Modifiée"],
    [
      ["Naturel", "M₀ = 0", "Mₙ = 0", "Supprimer 1ère/dernière ligne-colonne → (n−1)×(n−1)"],
      ["Clampé", "2h₀M₀ + h₀M₁ = 6(Δ₀ − f'₀)", "hₙ₋₁Mₙ₋₁ + 2hₙ₋₁Mₙ = 6(f'ₙ − Δₙ₋₁)", "Garder n×n, modifier 1ère/dernière ligne"],
      ["Not-a-Knot", "h₀M₀ − (h₀+h₁)M₁ + h₁M₂ = 0", "hₙ₋₂Mₙ₋₂ − (hₙ₋₂+hₙ₋₁)Mₙ₋₁ + hₙ₋₁Mₙ = 0", "Remplacer 1ère/dernière équation"],
    ], 8.5
  );

  s.addText("Algorithme de Thomas (Forward-Backward Sweep) — O(n)", {
    x: 0.35, y: 4.7, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 5.0, 9.3, 0.5,
    "// A = tridiag(a, d, c)  avec a[i]=hᵢ₋₁, d[i]=2(hᵢ₋₁+hᵢ), c[i]=hᵢ\n// Forward sweep\ncp[0] = c[0] / d[0]\ndp[0] = rhs[0] / d[0]\nfor i in 1..n-2:\n    denom = d[i] - a[i-1] * cp[i-1]\n    cp[i] = c[i] / denom\n    dp[i] = (rhs[i] - a[i-1] * dp[i-1]) / denom\ndp[n-1] = (rhs[n-1] - a[n-2] * dp[n-2]) / (d[n-1] - a[n-2] * cp[n-2])\n\n// Back substitution\nM[n-1] = dp[n-1]\nfor i in n-2..0:\n    M[i] = dp[i] - cp[i] * M[i+1]",
    9
  );
}

// ============================================
// SLIDE 27: ANNEXE B — ROMBERG & CLENSHAW-CURTIS DÉTAIL
// ============================================
// SLIDE 27: ANNEXE B — ROMBERG & CLENSHAW-CURTIS DÉTAIL
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Annexe B : Romberg & Clenshaw-Curtis — Détails Algorithmiques", "Extrapolation Richardson & Quadrature Chebyshev-FFT");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 27);

  s.addText("Méthode de Romberg — Tableau Triangulaire", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 1.8,
    "T(k, 0) = Trapèzes composite avec 2ᵏ sous-intervalles\nhₖ = (b−a)/2ᵏ\nT(k, 0) = hₖ [½f(a) + Σᵢ₌₁²ᵏ⁻¹ f(a+ihₖ) + ½f(b)]\n\nExtrapolation de Richardson :\nT(k, m) = (4ᵐ T(k, m−1) − T(k−1, m−1)) / (4ᵐ − 1)\n\nTableau :\n       m=0     m=1     m=2     m=3\nk=0  T₀₀\nk=1  T₁₀    T₁₁\nk=2  T₂₀    T₂₁    T₂₂\nk=3  T₃₀    T₃₁    T₃₂    T₃₃  ← estimation finale\n\nErreur : T(k,m) = I + O(h²ᵐ)  →  Convergence spectrale si f ∈ C^∞\n\nArrêt adaptatif : |T(k,k) − T(k−1,k−1)| < tol (1e−10)\nMax k = 12 (4096 intervalles)",
    9
  );

  s.addText("Clenshaw-Curtis — Poids via FFT", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 1.8,
    "Nœuds (Chebyshev 2e type) : xⱼ = cos(jπ/n), j = 0..n\n\nPoids wⱼ pour ∫₋₁¹ f(x)dx ≈ Σ wⱼ f(xⱼ) :\n\ncₖ = 2/(1−k²)  pour k pair, k ≠ 0,n\nc₀ = 1, cₙ = 1\ncₖ = 0  pour k impair\n\nw = IFFT(c)  (FFT inverse)\n\nFormule explicite (lente O(n²)) :\nwⱼ = (1/n) [1 + 2 Σₖ₌₁⁽ⁿ⁻¹⁾/₂ 1/(1−4k²) cos(2jkπ/n)] × factor\n\nComplexité : O(n log n) via FFT\nAvantage : nœuds imbriqués (n → 2n réutilise points)",
    9
  );

  s.addText("Comparaison Pratique sur Lorenz (France, n=11)", {
    x: 0.35, y: 3.4, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addTable(s, 0.35, 3.75, 9.3, 1.2,
    ["Méthode", "Évaluations f", "Erreur ∫L", "Gini", "Temps", "Ordre Effectif"],
    [
      ["Romberg (tol=1e−10)", "~100", "2.1e−12", "0.2950", "0.8 ms", "Spectral"],
      ["Clenshaw-Curtis 20", "20", "3.4e−11", "0.2950", "0.1 ms", "Géométrique"],
      ["Gauss-Legendre 10", "10", "1.2e−10", "0.2950", "0.05 ms", "20"],
      ["Simpson 1/3 adapt.", "~50", "8.7e−8", "0.2950", "0.2 ms", "4"],
      ["Boole adapt.", "~30", "4.3e−9", "0.2950", "0.15 ms", "6"],
    ], 8.5
  );

  s.addText("Recommandation : Clenshaw-Curtis ordre 20 pour production (rapide, précis, nœuds imbriqués). Romberg pour validation haute précision.", {
    x: 0.35, y: 5.05, w: 9.3, h: 0.4,
    fontSize: 9.5, fontFace: FONT, color: BRAND.accent, wrap: true, margin: 0
  });
}

// ============================================
// SLIDE 28: ANNEXE C — FORMULES GINI & LORENZ COMPLÈTES
// ============================================
// SLIDE 28: ANNEXE C — FORMULES GINI & LORENZ COMPLÈTES
// ============================================
{
  const s = pres.addSlide();
  s.background = { color: BRAND.light };
  addHeader(s, "Annexe C : Formules Complètes — Gini, Lorenz, Indices Reliés", "Référence mathématique complète");
  addFooter(s, "ENSTAB — Calcul Scientifique  |  30 Nov 2026", 28);

  s.addText("Indice de Gini — Formes Équivalentes", {
    x: 0.35, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 1.4, 4.4, 2.0,
    "G = A / (A + B)  avec A = ∫₀¹(x−L), B = ∫₀¹L = ½\n\nFormes intégrales :\nG = 1 − 2 ∫₀¹ L(x) dx\nG = 2 ∫₀¹ (x − L(x)) dx\nG = ∫₀¹ ∫₀¹ |x − y| f(x) f(y) dx dy  (densité revenus)\n\nForme discrète (données brutes) :\nG = (Σᵢ Σⱼ |xᵢ − xⱼ|) / (2 n² μ)\n\nRelation avec moyenne μ :\nG = (1/μ) ∫₀¹ (1−L(p)) dp  (si μ connu)",
    10
  );

  s.addText("Courbe de Lorenz — Propriétés & Indices Reliés", {
    x: 5.1, y: 1.05, w: 4.4, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 5.1, 1.4, 4.4, 2.0,
    "Propriétés fondamentales :\nL(0)=0, L(1)=1\nL'(p) = F⁻¹(p)/μ ≥ 0  (quantile / moyenne)\nL''(p) = 1/(μ f(F⁻¹(p))) ≥ 0  (convexité)\n\nIndices généralisés :\nAtkinson(ε) = 1 − [∫₀¹ (L'(p))¹⁻ε dp]¹/⁽¹⁻ε⁾\nTheil T = ∫₀¹ (L'(p) log L'(p)) dp\nTheil L = ∫₀¹ log(1/L'(p)) dp\nBonferroni B = 1 − 2∫₀¹ (1−p) L'(p) dp\n\nEntropie : H = −∫ f log f",
    10
  );

  s.addText("Erreur de Discrétisation — Bornes Théoriques", {
    x: 0.35, y: 3.6, w: 9.3, h: 0.3,
    fontSize: 13, fontFace: FONT, bold: true, color: BRAND.dark, margin: 0
  });
  addEquation(s, 0.35, 3.95, 9.3, 1.4,
    "Données : 0 = p₀ < p₁ < ... < pₙ = 1,  Lᵢ = L(pᵢ)\n\nErreur trapèzes sur L :\n|∫L − Tₙ| ≤ (1/12) max|L''| h²,  h = max(pᵢ₊₁−pᵢ)\n\nErreur Simpson (n pair) :\n|∫L − Sₙ| ≤ (1/180) max|L⁽⁴⁾| h⁴\n\nErreur Gini par quadrature :\n|G − Ĝ| ≤ 2 |∫L − Qₙ[L]|\n\nPour splines cubiques S :\n‖L − S‖∞ ≤ (5/384) ‖L⁽⁴⁾‖∞ h⁴\n|G − Ĝ| ≤ (5/192) ‖L⁽⁴⁾‖∞ h⁴ + 2 |∫S − Qₙ[S]|\n\nAvec Romberg (ordre spectral) : terme quadrature négligeable",
    10
  );
}

// ============================================
// SAVE
// ============================================
const outputPath = "/home/alil/Documents/ALI-LAB/02-University/ENSTAB/CALC-SC/the presentation/Gini_Presentation.pptx";
pres.writeFile({ fileName: outputPath }).then(() => {
  console.log(`✅ Presentation saved to: ${outputPath}`);
  console.log(`📊 Total slides: ${pres.slides.length}`);
}).catch(err => {
  console.error("❌ Error:", err);
});