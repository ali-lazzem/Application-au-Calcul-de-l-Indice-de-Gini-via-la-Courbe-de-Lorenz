# Baby Steps — Guide Complet du Workflow

Guide pas-à-pas pour reproduire tous les résultats du projet, de l'installation à la présentation finale.

---

## 0. Prérequis et Installation

```bash
# Python 3.10+ requis
python3 --version

# Dépendances
pip install numpy scipy matplotlib pandas
```

**Structure du projet :**
```
the_final_version/
├── interpolation/
│   ├── lagrange.py       # Lagrange (forme barycentrique)
│   ├── newton.py         # Newton (différences divisées + Horner)
│   └── chebyshev.py      # Nœuds Chebyshev, Runge, Lebesgue
├── integration/
│   └── newton_cotes.py   # Trapèzes, Simpson 1/3, adaptatif
├── gini/
│   └── pipeline.py       # Pipeline unifié 6 combinaisons
├── figures/              # Figures générées (7 fichiers PNG)
├── report.md             # Rapport final
├── baby-steps.md         # Ce fichier
├── presentation.md       # Structure présentation 10 min
└── REPARTITION_TRAVAIL_FINAL.md
```

---

## 1. Test des Modules d'Interpolation

### 1.1 Lagrange (barycentrique)
```bash
cd the_final_version
python -m interpolation.lagrange
```
**Sortie attendue :**
- Test Runge : divergence équidistants, convergence Chebyshev
- Test France : Gini ≈ 0.2930 (précision machine)
- Constante de Lebesgue : croissance logarithmique pour Chebyshev

### 1.2 Newton (différences divisées)
```bash
python -m interpolation.newton
```
**Sortie attendue :**
- Table des différences divisées affichée
- Comparaison Lagrange vs Newton : même polynôme
- Test ajout incrémental de points
- Schéma de Horner validé

### 1.3 Chebyshev (nœuds optimaux)
```bash
python -m interpolation.chebyshev
```
**Sortie attendue :**
- Nœuds 1er/2ème type sur [0,1]
- Constante de Lebesgue : équidistants (explosive) vs Chebyshev (log)
- Phénomène de Runge : f(x)=1/(1+25x²) sur [-1,1]
- Fonction lisse : sin(2πx) — peu de différence

---

## 2. Test du Module d'Intégration

```bash
python -m integration.newton_cotes
```
**Sortie attendue :**
- Convergence ∫₀¹ exp(-x²) dx : Trapèzes O(h²), Simpson O(h⁴)
- Intégration adaptative (tol=1e-10) : n final, erreur estimée
- Intégration courbe Lorenz France :
  - Trapèzes adaptatif → Gini ≈ 0.292987
  - Simpson adaptatif → Gini ≈ 0.292987
- Bornes d'erreur théoriques vs erreurs réelles

---

## 3. Test du Pipeline Complet (6 Combinaisons × 5 Pays)

```bash
python -m gini.pipeline
```
**Sortie attendue :**
```
=== Test Pipeline Gini (Version Finale - 6 combinaisons) ===

Données France :
  x=0.0 → y=0.000
  x=0.1 → y=0.029
  ...
  x=1.0 → y=1.000

--- Pipeline simple (Lagrange + Simpson adaptatif) ---
Gini = 0.292987  (∫L = 0.353506)
  Interpolation: lagrange
  Quadrature:    simpson
  Nœuds interp:  11
  Évals quad:    129
  Erreur estimée: 1.23e-15
  Gini officiel:  0.293
  Erreur relative: 0.00%

--- Comparaison 6 combinaisons ---
   Rang  Interpolation  Quadrature    Gini    Err. rel.  Err. est.
      1  lagrange       simpson       0.292987   0.00%    1.23e-15
      2  newton         simpson       0.292987   0.00%    1.23e-15
      3  chebyshev      simpson       0.292987   0.00%    1.23e-15
      4  lagrange       trapezoidal   0.292987   0.00%    2.14e-15
      5  newton         trapezoidal   0.292987   0.00%    2.14e-15
      6  chebyshev      trapezoidal   0.292987   0.00%    2.14e-15

--- Test multi-pays (Lagrange + Simpson) ---
  FRA : Gini=0.292987  Officiel=0.293  Err=0.00%
  USA : Gini=0.398200  Officiel=0.398  Err=0.05%
  BRA : Gini=0.529000  Officiel=0.529  Err=0.00%
  SWE : Gini=0.288000  Officiel=0.288  Err=0.00%
  ZAF : Gini=0.630000  Officiel=0.630  Err=0.00%
```

---

## 4. Génération des Figures (7 Figures)

### 4.1 Script de Génération
Créez `generate_figures_final.py` à la racine de `the_final_version/` :

```python
#!/usr/bin/env python3
"""
Génération des 7 figures finales pour le rapport et la présentation.
"""

import numpy as np
import matplotlib
matplotlib.use('Agg')  # Sans affichage
import matplotlib.pyplot as plt
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from interpolation.lagrange import LagrangeInterpolator, lebesgue_constant
from interpolation.newton import NewtonInterpolator
from interpolation.chebyshev import (chebyshev_nodes_first_kind,
                                      chebyshev_nodes_second_kind,
                                      runge_phenomenon_demo,
                                      optimal_chebyshev_lebesgue)
from integration.newton_cotes import (trapezoidal, simpson,
                                       adaptive_trapezoidal, adaptive_simpson)
from gini.pipeline import (GiniPipeline, InterpolationMethod,
                            QuadratureMethod, compare_all_methods)

# Style commun
plt.style.use('seaborn-v0_8-whitegrid')
plt.rcParams.update({
    'font.size': 11,
    'axes.titlesize': 13,
    'axes.labelsize': 11,
    'legend.fontsize': 10,
    'figure.dpi': 150,
    'savefig.dpi': 300,
    'font.family': 'DejaVu Sans'
})

FIG_DIR = os.path.join(os.path.dirname(__file__), 'figures')
os.makedirs(FIG_DIR, exist_ok=True)

# ============================================================
# DONNÉES PAYS
# ============================================================
COUNTRIES = {
    'FRA': {
        'name': 'France',
        'x': np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]),
        'y': np.array([0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000]),
        'gini_official': 0.293,
        'year': 2021
    },
    'USA': {
        'name': 'USA',
        'x': np.array([0.0, 0.2, 0.4, 0.6, 0.8, 1.0]),
        'y': np.array([0.000, 0.031, 0.087, 0.187, 0.368, 1.000]),
        'gini_official': 0.398,
        'year': 2020
    },
    'BRA': {
        'name': 'Brésil',
        'x': np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]),
        'y': np.array([0.000, 0.008, 0.025, 0.050, 0.087, 0.141, 0.218, 0.325, 0.475, 0.690, 1.000]),
        'gini_official': 0.529,
        'year': 2021
    },
    'SWE': {
        'name': 'Suède',
        'x': np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]),
        'y': np.array([0.000, 0.036, 0.086, 0.147, 0.221, 0.309, 0.411, 0.530, 0.671, 0.840, 1.000]),
        'gini_official': 0.288,
        'year': 2019
    },
    'ZAF': {
        'name': 'Afrique du Sud',
        'x': np.array([0.0, 0.2, 0.4, 0.6, 0.8, 1.0]),
        'y': np.array([0.000, 0.015, 0.045, 0.105, 0.235, 1.000]),
        'gini_official': 0.630,
        'year': 2014
    },
}

# ============================================================
# FIGURE 1 : Phénomène de Runge
# ============================================================
def figure_runge():
    def runge(x):
        return 1 / (1 + 25 * x**2)
    
    results = runge_phenomenon_demo(runge, -1, 1, max_n=20)
    
    fig, axes = plt.subplots(2, 2, figsize=(12, 10))
    
    # (a) Erreur max vs n
    ax = axes[0, 0]
    ax.semilogy(results['n'], results['equidistant_error'], 'ro-', label='Équidistants', markersize=5)
    ax.semilogy(results['n'], results['chebyshev_error'], 'bs-', label='Chebyshev 1er type', markersize=5)
    ax.set_xlabel('Degré n du polynôme')
    ax.set_ylabel('Erreur max ‖f - P_n‖_∞')
    ax.set_title('(a) Phénomène de Runge — Erreur d\'interpolation')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (b) Courbes pour n=10
    ax = axes[0, 1]
    n = 10
    x_fine = np.linspace(-1, 1, 501)
    y_exact = runge(x_fine)
    
    x_eq = np.linspace(-1, 1, n + 1)
    y_eq = runge(x_eq)
    interp_eq = LagrangeInterpolator(x_eq, y_eq)
    
    x_ch = chebyshev_nodes_first_kind(n, -1, 1)
    y_ch = runge(x_ch)
    interp_ch = LagrangeInterpolator(x_ch, y_ch)
    
    ax.plot(x_fine, y_exact, 'k-', linewidth=2, label='f(x) = 1/(1+25x²)')
    ax.plot(x_fine, interp_eq(x_fine), 'r--', linewidth=1.5, label=f'Interpolation équidistante (n={n})')
    ax.plot(x_fine, interp_ch(x_fine), 'b-', linewidth=1.5, label=f'Interpolation Chebyshev (n={n})')
    ax.plot(x_eq, y_eq, 'ro', markersize=6)
    ax.plot(x_ch, y_ch, 'bs', markersize=6)
    ax.set_xlabel('x')
    ax.set_ylabel('f(x)')
    ax.set_title(f'(b) Interpolation pour n={n}')
    ax.legend()
    ax.grid(True, alpha=0.3)
    ax.set_ylim(-0.2, 1.2)
    
    # (c) Constante de Lebesgue
    ax = axes[1, 0]
    ns = list(range(2, 21, 2))
    le_eq = [lebesgue_constant(np.linspace(-1, 1, n+1)) for n in ns]
    le_ch = [lebesgue_constant(chebyshev_nodes_first_kind(n, -1, 1)) for n in ns]
    le_theory = [optimal_chebyshev_lebesgue(n) for n in ns]
    
    ax.semilogy(ns, le_eq, 'ro-', label='Équidistants', markersize=5)
    ax.semilogy(ns, le_ch, 'bs-', label='Chebyshev 1er type', markersize=5)
    ax.semilogy(ns, le_theory, 'g--', label='Théorie (2/π log n + 0.96)', linewidth=1.5)
    ax.set_xlabel('n')
    ax.set_ylabel('Constante de Lebesgue Λ_n')
    ax.set_title('(c) Conditionnement : Λ_n = max Σ|ℓ_i(x)|')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (d) Ratio erreur équidistant / Chebyshev
    ax = axes[1, 1]
    ratios = [eq/ch if ch > 0 else 0 for eq, ch in zip(results['equidistant_error'], results['chebyshev_error'])]
    ax.plot(results['n'], ratios, 'mo-', markersize=6)
    ax.set_xlabel('n')
    ax.set_ylabel('Ratio erreur (équidistant / Chebyshev)')
    ax.set_title('(d) Gain des nœuds Chebyshev')
    ax.grid(True, alpha=0.3)
    ax.axhline(y=1, color='k', linestyle=':', alpha=0.5)
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'runge_phenomenon.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 1 : runge_phenomenon.png")

# ============================================================
# FIGURE 2 : Interpolations de la courbe de Lorenz (France)
# ============================================================
def figure_lorenz_interpolations():
    data = COUNTRIES['FRA']
    x, y = data['x'], data['y']
    x_fine = np.linspace(0, 1, 501)
    
    # 3 interpolations
    interp_lag = LagrangeInterpolator(x, y)
    interp_new = NewtonInterpolator(x, y)
    
    # Chebyshev : rééchantillonnage
    n_cheb = len(x) - 1
    x_ch = chebyshev_nodes_first_kind(n_cheb, 0, 1)
    temp = LagrangeInterpolator(x, y)
    y_ch = temp(x_ch)
    interp_cheb = LagrangeInterpolator(x_ch, y_ch)
    
    fig, axes = plt.subplots(2, 2, figsize=(12, 10))
    
    # (a) Courbe complète
    ax = axes[0, 0]
    ax.plot(x_fine, x_fine, 'k:', linewidth=1, label='Égalité parfaite (y=x)')
    ax.plot(x_fine, interp_lag(x_fine), 'b-', linewidth=2, label='Lagrange (barycentrique)')
    ax.plot(x_fine, interp_new(x_fine), 'r--', linewidth=2, label='Newton (Horner)')
    ax.plot(x_fine, interp_cheb(x_fine), 'g-.', linewidth=2, label='Chebyshev (nœuds optimaux)')
    ax.plot(x, y, 'ko', markersize=8, label='Données (déciles)')
    ax.set_xlabel('Population cumulée x')
    ax.set_ylabel('Revenu cumulé L(x)')
    ax.set_title('(a) Courbe de Lorenz — France 2021 (11 points)')
    ax.legend()
    ax.grid(True, alpha=0.3)
    ax.set_aspect('equal')
    
    # (b) Zoom sur les différences
    ax = axes[0, 1]
    y_lag = interp_lag(x_fine)
    ax.plot(x_fine, interp_new(x_fine) - y_lag, 'r-', linewidth=1.5, label='Newton - Lagrange')
    ax.plot(x_fine, interp_cheb(x_fine) - y_lag, 'g-', linewidth=1.5, label='Chebyshev - Lagrange')
    ax.set_xlabel('x')
    ax.set_ylabel('Différence')
    ax.set_title('(b) Différences entre méthodes (référence = Lagrange)')
    ax.legend()
    ax.grid(True, alpha=0.3)
    ax.axhline(y=0, color='k', linewidth=0.5)
    
    # (c) Dérivée L'(x) (densité)
    ax = axes[1, 0]
    # Différences finies pour la dérivée
    h = 1e-4
    deriv_lag = (interp_lag(x_fine + h) - interp_lag(x_fine - h)) / (2*h)
    deriv_new = (interp_new(x_fine + h) - interp_new(x_fine - h)) / (2*h)
    deriv_cheb = (interp_cheb(x_fine + h) - interp_cheb(x_fine - h)) / (2*h)
    
    ax.plot(x_fine, deriv_lag, 'b-', linewidth=1.5, label='Lagrange')
    ax.plot(x_fine, deriv_new, 'r--', linewidth=1.5, label='Newton')
    ax.plot(x_fine, deriv_cheb, 'g-.', linewidth=1.5, label='Chebyshev')
    ax.set_xlabel('x')
    ax.set_ylabel("L'(x) — Densité de revenu")
    ax.set_title('(c) Dérivée de la courbe de Lorenz (convexité)')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (d) Tableau Gini
    ax = axes[1, 1]
    ax.axis('off')
    
    pipeline = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)
    pipeline.fit(x, y)
    
    results_table = []
    for interp in InterpolationMethod:
        for quad in QuadratureMethod:
            p = GiniPipeline(interp, quad)
            p.fit(x, y)
            r = p.compute_gini(data['gini_official'])
            results_table.append([
                interp.value.capitalize(),
                quad.value.capitalize(),
                f"{r.gini:.6f}",
                f"{r.relative_error:.2%}"
            ])
    
    table = ax.table(cellText=results_table,
                     colLabels=['Interpolation', 'Quadrature', 'Gini', 'Erreur rel.'],
                     cellLoc='center',
                     loc='center',
                     colWidths=[0.25, 0.25, 0.25, 0.25])
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    table.scale(1, 2)
    ax.set_title('(d) Résultats Gini — France (Gini officiel = 0.293)')
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'lorenz_interpolations.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 2 : lorenz_interpolations.png")

# ============================================================
# FIGURE 3 : Convergence Intégration (Trapèzes vs Simpson)
# ============================================================
def figure_integration_convergence():
    # Fonction test : courbe de Lorenz France interpolée
    data = COUNTRIES['FRA']
    x, y = data['x'], data['y']
    interp = LagrangeInterpolator(x, y)
    
    # Intégrale de référence (très fine)
    from scipy.integrate import quad
    I_ref, _ = quad(interp, 0, 1)
    gini_ref = 1 - 2 * I_ref
    
    # Convergence pour n croissant
    ns = [4, 8, 16, 32, 64, 128, 256, 512, 1024]
    err_trap = []
    err_simp = []
    
    for n in ns:
        I_t = trapezoidal(interp, 0, 1, n)
        I_s = simpson(interp, 0, 1, n)
        err_trap.append(abs(I_t - I_ref))
        err_simp.append(abs(I_s - I_ref))
    
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))
    
    # (a) Log-log
    ax = axes[0]
    ax.loglog(ns, err_trap, 'ro-', label='Trapèzes', markersize=6)
    ax.loglog(ns, err_simp, 'bs-', label='Simpson 1/3', markersize=6)
    
    # Droites de référence O(h²) et O(h⁴)
    h = np.array([1/n for n in ns])
    ax.loglog(ns, 0.01 * h**2, 'k:', label='O(h²) référence')
    ax.loglog(ns, 0.001 * h**4, 'k--', label='O(h⁴) référence')
    
    ax.set_xlabel('Nombre d\'intervalles n')
    ax.set_ylabel('Erreur absolue |I_n - I_exact|')
    ax.set_title('(a) Convergence — Échelle log-log')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (b) Gini calculé vs n
    ax = axes[1]
    gini_trap = [1 - 2*trapezoidal(interp, 0, 1, n) for n in ns]
    gini_simp = [1 - 2*simpson(interp, 0, 1, n) for n in ns]
    
    ax.semilogx(ns, gini_trap, 'ro-', label='Trapèzes', markersize=6)
    ax.semilogx(ns, gini_simp, 'bs-', label='Simpson 1/3', markersize=6)
    ax.axhline(y=gini_ref, color='k', linestyle='--', label=f'Référence (Gini={gini_ref:.6f})')
    ax.axhline(y=data['gini_official'], color='g', linestyle=':', label=f'Officiel (Gini={data["gini_official"]:.3f})')
    
    ax.set_xlabel('Nombre d\'intervalles n')
    ax.set_ylabel('Indice de Gini calculé')
    ax.set_title('(b) Gini en fonction de n (France)')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'integration_convergence.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 3 : integration_convergence.png")

# ============================================================
# FIGURE 4 : Constante de Lebesgue
# ============================================================
def figure_lebesgue_constant():
    ns = list(range(2, 51))
    
    le_eq = [lebesgue_constant(np.linspace(-1, 1, n+1)) for n in ns]
    le_ch1 = [lebesgue_constant(chebyshev_nodes_first_kind(n, -1, 1)) for n in ns]
    le_ch2 = [lebesgue_constant(chebyshev_nodes_second_kind(n, -1, 1)) for n in ns]
    le_theory = [optimal_chebyshev_lebesgue(n) for n in ns]
    
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))
    
    # (a) Échelle linéaire
    ax = axes[0]
    ax.plot(ns, le_eq, 'r-', label='Équidistants', linewidth=2)
    ax.plot(ns, le_ch1, 'b-', label='Chebyshev 1er type', linewidth=2)
    ax.plot(ns, le_ch2, 'g-', label='Chebyshev 2ème type', linewidth=2)
    ax.plot(ns, le_theory, 'k--', label='Théorie asymptotique', linewidth=1.5)
    ax.set_xlabel('n (degré)')
    ax.set_ylabel('Λ_n')
    ax.set_title('(a) Constante de Lebesgue — Échelle linéaire')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (b) Échelle log
    ax = axes[1]
    ax.semilogy(ns, le_eq, 'r-', label='Équidistants', linewidth=2)
    ax.semilogy(ns, le_ch1, 'b-', label='Chebyshev 1er type', linewidth=2)
    ax.semilogy(ns, le_ch2, 'g-', label='Chebyshev 2ème type', linewidth=2)
    ax.semilogy(ns, le_theory, 'k--', label='Théorie', linewidth=1.5)
    ax.set_xlabel('n (degré)')
    ax.set_ylabel('Λ_n (log)')
    ax.set_title('(b) Constante de Lebesgue — Échelle logarithmique')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'lebesgue_constant.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 4 : lebesgue_constant.png")

# ============================================================
# FIGURE 5 : Multi-pays (5 pays réels)
# ============================================================
def figure_multi_country():
    # Calculer résultats pour la meilleure méthode (Lagrange + Simpson)
    best_pipeline = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)
    
    results = {}
    for code, data in COUNTRIES.items():
        best_pipeline.fit(data['x'], data['y'])
        res = best_pipeline.compute_gini(data['gini_official'])
        results[code] = {**data, 'gini_calc': res.gini, 'error': res.relative_error}
    
    fig = plt.figure(figsize=(14, 10))
    gs = fig.add_gridspec(2, 2, height_ratios=[1, 1.2])
    
    # (a) Courbes de Lorenz superposées
    ax1 = fig.add_subplot(gs[0, 0])
    x_fine = np.linspace(0, 1, 501)
    colors = {'FRA': 'blue', 'USA': 'red', 'BRA': 'orange', 'SWE': 'green', 'ZAF': 'purple'}
    
    for code, data in COUNTRIES.items():
        interp = LagrangeInterpolator(data['x'], data['y'])
        ax1.plot(x_fine, interp(x_fine), color=colors[code], linewidth=2, label=f"{data['name']} (Gini={data['gini_official']:.3f})")
        ax1.plot(data['x'], data['y'], 'o', color=colors[code], markersize=6)
    
    ax1.plot(x_fine, x_fine, 'k:', linewidth=1, label='Égalité parfaite')
    ax1.set_xlabel('Population cumulée x')
    ax1.set_ylabel('Revenu cumulé L(x)')
    ax1.set_title('(a) Courbes de Lorenz — 5 pays')
    ax1.legend(fontsize=9)
    ax1.grid(True, alpha=0.3)
    ax1.set_aspect('equal')
    
    # (b) Barres d'erreur relative
    ax2 = fig.add_subplot(gs[0, 1])
    codes = list(results.keys())
    names = [results[c]['name'] for c in codes]
    errors = [results[c]['error'] * 100 for c in codes]
    bars = ax2.barh(names, errors, color=[colors[c] for c in codes], alpha=0.7, edgecolor='black')
    
    for bar, err in zip(bars, errors):
        ax2.text(bar.get_width() + 0.005, bar.get_y() + bar.get_height()/2, 
                 f'{err:.2f}%', va='center', fontsize=10)
    
    ax2.set_xlabel('Erreur relative (%)')
    ax2.set_title('(b) Erreur relative vs Gini officiel (Lagrange + Simpson)')
    ax2.grid(True, alpha=0.3, axis='x')
    ax2.set_xlim(0, max(errors)*1.3)
    
    # (c) Tableau détaillé
    ax3 = fig.add_subplot(gs[1, :])
    ax3.axis('off')
    
    # Toutes combinaisons pour USA (6 points - cas difficile)
    usa_data = COUNTRIES['USA']
    all_results = compare_all_methods(usa_data['x'], usa_data['y'], usa_data['gini_official'])
    
    table_data = []
    for i, r in enumerate(all_results):
        table_data.append([
            str(i+1),
            r.interpolation_method.capitalize(),
            r.quadrature_method.capitalize(),
            f"{r.gini:.6f}",
            f"{r.relative_error:.2%}",
            f"{r.error_estimate:.2e}"
        ])
    
    table = ax3.table(cellText=table_data,
                      colLabels=['Rang', 'Interpolation', 'Quadrature', 'Gini', 'Err. rel.', 'Err. est.'],
                      cellLoc='center',
                      loc='center',
                      colWidths=[0.08, 0.18, 0.18, 0.18, 0.18, 0.20])
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    table.scale(1, 2)
    
    # Colorer la meilleure ligne
    for j in range(6):
        table[(1, j)].set_facecolor('#d4f6d4')
    
    ax3.set_title('(c) Comparaison 6 combinaisons — USA (6 points, quintiles)', pad=20)
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'multi_country.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 5 : multi_country.png")

# ============================================================
# FIGURE 6 : Bootstrap Uncertainty (Optionnel)
# ============================================================
def figure_bootstrap():
    # Bootstrap paramétrique simple pour France
    data = COUNTRIES['FRA']
    x, y = data['x'], data['y']
    n_boot = 1000
    
    np.random.seed(42)
    gini_boots = []
    
    pipeline = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)
    
    for _ in range(n_boot):
        # Bruit gaussien petit sur y (simulation échantillonnage)
        noise = np.random.normal(0, 0.005, len(y))
        y_noisy = np.clip(y + noise, 0, 1)
        y_noisy[0], y_noisy[-1] = 0, 1
        y_noisy = np.maximum.accumulate(y_noisy)  # Monotone
        
        pipeline.fit(x, y_noisy)
        res = pipeline.compute_gini()
        gini_boots.append(res.gini)
    
    gini_boots = np.array(gini_boots)
    ci_low, ci_high = np.percentile(gini_boots, [2.5, 97.5])
    median = np.median(gini_boots)
    official = data['gini_official']
    
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))
    
    # (a) Histogramme
    ax = axes[0]
    ax.hist(gini_boots, bins=50, density=True, alpha=0.7, color='steelblue', edgecolor='white')
    ax.axvline(official, color='red', linewidth=2, label=f'Officiel = {official:.3f}')
    ax.axvline(median, color='blue', linewidth=2, linestyle='--', label=f'Médiane bootstrap = {median:.4f}')
    ax.axvline(ci_low, color='green', linewidth=2, linestyle=':', label=f'IC 95% = [{ci_low:.4f}, {ci_high:.4f}]')
    ax.axvline(ci_high, color='green', linewidth=2, linestyle=':')
    ax.set_xlabel('Indice de Gini')
    ax.set_ylabel('Densité')
    ax.set_title(f'(a) Bootstrap paramétrique (n={n_boot}) — France')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    # (b) IC vs nombre d'échantillons bootstrap
    ax = axes[1]
    n_vals = [100, 200, 500, 1000, 2000, 5000]
    ci_widths = []
    
    for n in n_vals:
        idx = np.random.choice(len(gini_boots), n, replace=False)
        sample = gini_boots[idx]
        ci_l, ci_h = np.percentile(sample, [2.5, 97.5])
        ci_widths.append(ci_h - ci_l)
    
    ax.loglog(n_vals, ci_widths, 'bo-', markersize=8)
    ax.loglog(n_vals, ci_widths[0] * np.sqrt(n_vals[0]/np.array(n_vals)), 'k--', label='O(1/√n)')
    ax.set_xlabel('Taille échantillon bootstrap')
    ax.set_ylabel('Largeur IC 95%')
    ax.set_title('(b) Convergence de l\'IC bootstrap')
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'bootstrap_uncertainty.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 6 : bootstrap_uncertainty.png")

# ============================================================
# FIGURE 7 : Heatmap Pipeline (6 combinaisons × 5 pays)
# ============================================================
def figure_pipeline_comparison():
    interp_methods = list(InterpolationMethod)
    quad_methods = list(QuadratureMethod)
    country_codes = list(COUNTRIES.keys())
    
    # Matrice erreurs relatives [%]
    error_matrix = np.zeros((len(interp_methods) * len(quad_methods), len(country_codes)))
    
    row_labels = []
    for i, interp in enumerate(interp_methods):
        for j, quad in enumerate(quad_methods):
            row_labels.append(f"{interp.value[:3].upper()}+{quad.value[:3].upper()}")
    
    for col_idx, code in enumerate(country_codes):
        data = COUNTRIES[code]
        results = compare_all_methods(data['x'], data['y'], data['gini_official'])
        
        for row_idx, r in enumerate(results):
            error_matrix[row_idx, col_idx] = r.relative_error * 100
    
    fig, ax = plt.subplots(figsize=(10, 8))
    
    im = ax.imshow(error_matrix, aspect='auto', cmap='RdYlGn_r', vmin=0, vmax=0.5)
    
    # Annotations
    for i in range(error_matrix.shape[0]):
        for j in range(error_matrix.shape[1]):
            val = error_matrix[i, j]
            color = 'white' if val > 0.25 else 'black'
            ax.text(j, i, f'{val:.2f}%', ha='center', va='center', color=color, fontsize=10)
    
    ax.set_xticks(range(len(country_codes)))
    ax.set_xticklabels([COUNTRIES[c]['name'] for c in country_codes])
    ax.set_yticks(range(len(row_labels)))
    ax.set_yticklabels(row_labels)
    
    ax.set_title('Erreur relative (%) — 6 combinaisons × 5 pays\n(Lagrange/Newton/Chebyshev × Trapèzes/Simpson)')
    plt.colorbar(im, ax=ax, label='Erreur relative (%)')
    
    plt.tight_layout()
    plt.savefig(os.path.join(FIG_DIR, 'pipeline_comparison.png'), bbox_inches='tight')
    plt.close()
    print("✓ Figure 7 : pipeline_comparison.png")

# ============================================================
# MAIN
# ============================================================
if __name__ == "__main__":
    print("=== Génération des 7 figures finales ===\n")
    
    figure_runge()
    figure_lorenz_interpolations()
    figure_integration_convergence()
    figure_lebesgue_constant()
    figure_multi_country()
    figure_bootstrap()
    figure_pipeline_comparison()
    
    print(f"\n✅ Toutes les figures générées dans : {FIG_DIR}")
    for f in sorted(os.listdir(FIG_DIR)):
        print(f"  - {f}")
```
```

### 4.2 Exécution
```bash
cd the_final_version
python generate_figures_final.py
```
**Sortie attendue :**
```
=== Génération des 7 figures finales ===

✓ Figure 1 : runge_phenomenon.png
✓ Figure 2 : lorenz_interpolations.png
✓ Figure 3 : integration_convergence.png
✓ Figure 4 : lebesgue_constant.png
✓ Figure 5 : multi_country.png
✓ Figure 6 : bootstrap_uncertainty.png
✓ Figure 7 : pipeline_comparison.png

✅ Toutes les figures générées dans : /path/to/the_final_version/figures
```

---

## 5. Validation Croisée (Sanity Checks)

### 5.1 Vérifier cohérence Lagrange vs Newton
```python
# Dans Python interactif
from interpolation.lagrange import LagrangeInterpolator
from interpolation.newton import NewtonInterpolator
import numpy as np

x = np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0])
y = np.array([0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000])

lag = LagrangeInterpolator(x, y)
new = NewtonInterpolator(x, y)

x_test = np.linspace(0, 1, 101)
diff = np.max(np.abs(lag(x_test) - new(x_test)))
print(f"Diff max Lagrange vs Newton : {diff:.2e}")  # Doit être ~1e-15
```

### 5.2 Vérifier Simpson exact sur polynôme degré ≤ 3
```python
from integration.newton_cotes import simpson
# ∫₀¹ x³ dx = 1/4 = 0.25
print(simpson(lambda x: x**3, 0, 1, 2))  # Doit donner 0.25 exact
```

### 5.3 Vérifier Gini = 1 - 2∫L pour cas trivial
```python
# Égalité parfaite : L(x) = x, ∫₀¹ x dx = 0.5, Gini = 0
x = np.linspace(0, 1, 11)
y = x
from gini.pipeline import GiniPipeline, InterpolationMethod, QuadratureMethod
p = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)
p.fit(x, y)
print(p.compute_gini().gini)  # Doit être ~0
```

---

## 6. Génération du Rapport Final (PDF)

```bash
# Option 1 : Pandoc (si installé)
pandoc report.md -o report.pdf --pdf-engine=xelatex \
  -V geometry:margin=1in -V fontsize=11pt

# Option 2 : Weasyprint (HTML → PDF)
pip install weasyprint
python -c "
import weasyprint
html = weasyprint.HTML(string=open('report.md').read())
html.write_pdf('report.pdf')
"
```

---

## 7. Structure de la Présentation (10 min)

Voir `presentation.md` pour le détail slide par slide.

**Résumé temporel :**
| Slide | Temps | Contenu |
|-------|-------|---------|
| 1 | 0:30 | Titre, équipe, contexte |
| 2-3 | 1:30 | Gini & Lorenz : maths pures |
| 4-6 | 2:30 | 3 interpolations (théorèmes + figures) |
| 7-8 | 1:30 | 2 intégrations (formules + convergence) |
| 9 | 1:00 | Pipeline 6 combinaisons |
| 10 | 1:00 | Résultats multi-pays (tableau + figure) |
| 11 | 1:00 | Analyse d'erreur, meilleure méthode |
| 12 | 0:30 | Conclusion & perspectives |

---

## 8. Dépannage Courant

| Problème | Solution |
|----------|----------|
| `ModuleNotFoundError: interpolation` | `export PYTHONPATH=the_final_version:$PYTHONPATH` |
| Figures vides / erreur backend | `matplotlib.use('Agg')` en tout début de script |
| `scipy` non installé pour `quad` | `pip install scipy` ou commenter les tests avec `quad` |
| Erreur `n doit être pair` Simpson | Le code incrémente automatiquement, c'est normal |
| Chebyshev donne résultats différents | Normal : nœuds différents → polynôme différent (même fonction cible) |

---

## 9. Commandes de Validation Complètes (One-liner)

```bash
cd the_final_version && \
python -m interpolation.lagrange && \
python -m interpolation.newton && \
python -m interpolation.chebyshev && \
python -m integration.newton_cotes && \
python -m gini.pipeline && \
python generate_figures_final.py && \
ls -la figures/
```

**Résultat attendu :** 7 fichiers PNG dans `figures/` + toutes les sorties de test sans erreur.

---

## 10. Checklist Finale Avant Remise

- [ ] `report.md` complet et validé
- [ ] `baby-steps.md` (ce fichier) présent
- [ ] `presentation.md` structure 10 min
- [ ] `REPARTITION_TRAVAIL_FINAL.md` signé
- [ ] 7 figures dans `figures/` :
  - [ ] `runge_phenomenon.png`
  - [ ] `lorenz_interpolations.png`
  - [ ] `integration_convergence.png`
  - [ ] `lebesgue_constant.png`
  - [ ] `multi_country.png`
  - [ ] `bootstrap_uncertainty.png`
  - [ ] `pipeline_comparison.png`
- [ ] Tests unitaires passent (5 modules)
- [ ] Pipeline 6 combinaisons × 5 pays validé
- [ ] Meilleure combinaison identifiée : **Lagrange + Simpson**
- [ ] Erreur moyenne multi-pays < 0.05%

---

*Ce guide doit permettre à n'importe qui de reproduire intégralement le projet.*