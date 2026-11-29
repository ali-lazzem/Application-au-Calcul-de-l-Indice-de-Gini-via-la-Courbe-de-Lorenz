# Répartition du Travail - Version Finale

**Projet :** Calcul de l'indice de Gini par interpolation et intégration numérique  
**Équipe :** 4 membres  
**Méthodes retenues :** 3 interpolations × 2 intégrations = 6 combinaisons  
- Interpolation : Lagrange, Newton, Chebyshev  
- Intégration : Trapèzes, Simpson 1/3  

---

## Membres et Responsabilités

| Membre | Rôle Principal | Livrables |
|--------|---------------|-----------|
| **Membre 1** | **Interpolation** | `interpolation/lagrange.py`, `interpolation/newton.py`, `interpolation/chebyshev.py` |
| **Membre 2** | **Intégration Numérique** | `integration/newton_cotes.py` |
| **Membre 3** | **Pipeline Gini & Validation** | `gini/pipeline.py`, tests multi-pays, figures |
| **Membre 4** | **Analyse, Rapport & Présentation** | `report.md`, `baby-steps.md`, `presentation.md`, figures finales |

---

## Détail des Tâches par Membre

### Membre 1 — Interpolation (Théorie & Implémentation)

**Fichiers à produire :**
- `the_final_version/interpolation/lagrange.py`
  - Classe `LagrangeInterpolator` : forme barycentrique O(n)
  - Fonctions : `lagrange_interpolate`, `lagrange_basis`, `lebesgue_constant`
  - Tests : Runge, données France, convergence
- `the_final_version/interpolation/newton.py`
  - Classe `NewtonInterpolator` : différences divisées, schéma de Horner
  - Fonctions : `newton_interpolate`, `divided_differences`
  - Tests : comparaison Lagrange, ajout incrémental, données France
- `the_final_version/interpolation/chebyshev.py`
  - `chebyshev_nodes_first_kind`, `chebyshev_nodes_second_kind`
  - `lebesgue_constant`, `runge_phenomenon_demo`
  - `chebyshev_interpolant`, `chebyshev_adaptive_nodes`
  - Tests : phénomène de Runge, constante de Lebesgue, comparaison équidistants

**Responsabilités théoriques :**
- Démontrer l'unicité du polynôme d'interpolation
- Expliquer la forme barycentrique et sa stabilité
- Analyser le phénomène de Runge et la solution Chebyshev
- Calculer la constante de Lebesgue pour les 3 types de nœuds

---

### Membre 2 — Intégration Numérique (Théorie & Implémentation)

**Fichiers à produire :**
- `the_final_version/integration/newton_cotes.py`
  - `trapezoidal(f, a, b, n)` — composite, ordre 2
  - `simpson(f, a, b, n)` — composite 1/3, ordre 4
  - `adaptive_trapezoidal`, `adaptive_simpson` — Richardson
  - Bornes d'erreur : `error_bound_trapezoidal`, `error_bound_simpson`
  - `integrate_poly_exact` pour validation

**Responsabilités théoriques :**
- Dériver les formules composées (Trapèzes, Simpson)
- Démontrer les ordres de convergence (2 et 4)
- Expliquer l'extrapolation de Richardson pour l'adaptatif
- Comparer coût/précision : évaluations de fonction vs erreur

---

### Membre 3 — Pipeline Gini & Validation Numérique

**Fichiers à produire :**
- `the_final_version/gini/pipeline.py`
  - `GiniPipeline` : classe unifiée 3×2 combinaisons
  - `InterpolationMethod` enum : LAGRANGE, NEWTON, CHEBYSHEV
  - `QuadratureMethod` enum : TRAPEZOIDAL, SIMPSON
  - `compare_all_methods` : test des 6 combinaisons
  - `print_comparison_table` : affichage formaté
- Génération des figures (dans `figures/`)

**Responsabilités techniques :**
- Assembler interpolation + intégration
- Valider sur 5 pays réels (France, USA, Brésil, Suède, Afrique du Sud)
- Calculer erreurs relatives vs valeurs officielles Banque Mondiale
- Produire tableaux de comparaison et figures de convergence

**Données de validation (officielles World Bank) :**
| Pays | Année | Gini Officiel | Points données |
|------|-------|---------------|----------------|
| France | 2021 | 0.293 | 11 (déciles) |
| USA | 2020 | 0.398 | 6 (quintiles) |
| Brésil | 2021 | 0.529 | 11 (déciles) |
| Suède | 2019 | 0.288 | 11 (déciles) |
| Afrique du Sud | 2014 | 0.630 | 6 (quintiles) |

---

### Membre 4 — Analyse, Rapport & Présentation

**Fichiers à produire :**
- `the_final_version/report.md` — Rapport final complet
- `the_final_version/baby-steps.md` — Guide pas-à-pas du workflow
- `the_final_version/presentation.md` — Structure présentation 10 min
- `the_final_version/figures/` — 7 figures finales

**Contenu du rapport (`report.md`) :**
1. Introduction : Gini, courbe de Lorenz, problématique
2. Interpolation : Lagrange, Newton, Chebyshev (théorèmes, preuves)
3. Intégration : Trapèzes, Simpson 1/3 (dérivation, bornes d'erreur)
4. Pipeline : 6 combinaisons, algorithme complet
5. Résultats : tableaux multi-pays, analyse d'erreur
6. Conclusion : meilleure combinaison, recommandations

**Contenu `baby-steps.md` :**
- Installation, dépendances
- Exécution pas à pas : interpolation → intégration → pipeline → figures
- Commandes exactes pour reproduire tous les résultats
- Dépannage courant

**Contenu `presentation.md` (10 min) :**
- Slide 1 : Titre, équipe, contexte
- Slides 2-3 : Problématique Gini & Lorenz (mathématiques)
- Slides 4-6 : 3 méthodes d'interpolation (théorème + figure)
- Slides 7-8 : 2 méthodes d'intégration (formules + convergence)
- Slide 9 : Pipeline 6 combinaisons
- Slide 10 : Résultats multi-pays (tableau + figure)
- Slide 11 : Analyse d'erreur, meilleure méthode
- Slide 12 : Conclusion & perspectives

**Figures à générer (7) :**
1. `runge_phenomenon.png` — Phénomène de Runge (équidistants vs Chebyshev)
2. `lorenz_interpolations.png` — Courbe de Lorenz France, 3 interpolations
3. `integration_convergence.png` — Convergence Trapèzes vs Simpson
4. `lebesgue_constant.png` — Constante de Lebesgue (équidistants vs Chebyshev)
5. `multi_country.png` — Comparaison 5 pays (barres + courbes Lorenz)
6. `bootstrap_uncertainty.png` — Bootstrap IC 95% (optionnel si temps)
7. `pipeline_comparison.png` — Heatmap 6 combinaisons (USA, n=6)

---

## Planning & Jalons

| Semaine | Membre 1 | Membre 2 | Membre 3 | Membre 4 |
|---------|----------|----------|----------|----------|
| 1 | Lagrange + tests | Trapèzes + tests | Pipeline structure | Plan rapport |
| 2 | Newton + Chebyshev | Simpson + adaptatif | Pipeline 6 combinaisons | Figures 1-3 |
| 3 | Validation Runge/Lebesgue | Bornes d'erreur | Tests multi-pays | Figures 4-7 |
| 4 | Intégration finale | Intégration finale | Figures + tableaux | Report + baby-steps + presentation.md |

---

## Règles de Collaboration

1. **Pas de duplication** : Chaque méthode implémentée une seule fois
2. **Tests partagés** : Données France/USA/Brésil/SWE/ZAF dans `pipeline.py`
3. **Interface commune** : Toutes les classes ont `fit(x,y)` et `__call__(x)`
4. **Documentation** : Docstrings complètes (mathématiques + complexité)
5. **Validation** : `python -m pytest` ou scripts `__main__` dans chaque fichier
6. **Git** : Commits atomiques par fonctionnalité, messages clairs

---

## Commandes de Validation Finales

```bash
# Test interpolation
cd the_final_version
python -m interpolation.lagrange
python -m interpolation.newton
python -m interpolation.chebyshev

# Test intégration
python -m integration.newton_cotes

# Test pipeline complet (6 combinaisons × 5 pays)
python -m gini.pipeline

# Générer figures
python generate_figures_final.py

# Vérifier rapport
cat report.md
cat baby-steps.md
cat presentation.md
```

---

**Signatures :**

- Membre 1 (Interpolation) : ________________
- Membre 2 (Intégration) : ________________
- Membre 3 (Pipeline) : ________________
- Membre 4 (Rapport/Présentation) : ________________

**Date :** ________________