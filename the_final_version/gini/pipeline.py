#!/usr/bin/env python3
"""
Pipeline complet pour le calcul de l'indice de Gini.
Version finale : 3 interpolations × 2 intégrations = 6 combinaisons.

Interpolation : Lagrange, Newton, Chebyshev (nœuds optimaux)
Intégration   : Trapèzes, Simpson 1/3
"""

import numpy as np
from typing import Callable, Dict, List, Tuple, Optional, Union
from dataclasses import dataclass
from enum import Enum
import warnings
import sys
import os

# Add parent directory to path for absolute imports
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Imports des méthodes restreintes (absolute imports)
from interpolation.lagrange import LagrangeInterpolator, lagrange_interpolate
from interpolation.newton import NewtonInterpolator, newton_interpolate
from interpolation.chebyshev import (chebyshev_nodes_first_kind,
                                      chebyshev_interpolant)
from integration.newton_cotes import (trapezoidal, simpson,
                                       adaptive_trapezoidal, adaptive_simpson)


class InterpolationMethod(Enum):
    LAGRANGE = "lagrange"
    NEWTON = "newton"
    CHEBYSHEV = "chebyshev"


class QuadratureMethod(Enum):
    TRAPEZOIDAL = "trapezoidal"
    SIMPSON = "simpson"


@dataclass
class GiniResult:
    """Résultat du calcul de Gini avec métadonnées."""
    gini: float
    integral_L: float
    interpolation_method: str
    quadrature_method: str
    error_estimate: float
    n_interp_nodes: int
    n_quad_evals: int
    gini_official: Optional[float] = None
    relative_error: Optional[float] = None

    def __str__(self):
        s = (f"Gini = {self.gini:.6f}  (∫L = {self.integral_L:.6f})\n"
             f"  Interpolation: {self.interpolation_method}\n"
             f"  Quadrature:    {self.quadrature_method}\n"
             f"  Nœuds interp:  {self.n_interp_nodes}\n"
             f"  Évals quad:    {self.n_quad_evals}\n"
             f"  Erreur estimée: {self.error_estimate:.2e}")
        if self.gini_official is not None:
            s += f"\n  Gini officiel:  {self.gini_official:.3f}"
            s += f"\n  Erreur relative: {self.relative_error:.2%}"
        return s


class GiniPipeline:
    """
    Pipeline complet pour calculer l'indice de Gini à partir de données discrètes.

    Pipeline (version finale) :
    1. Données brutes (x_i, y_i) - points de la courbe de Lorenz
    2. Interpolation → fonction continue L(x) [Lagrange | Newton | Chebyshev]
    3. Intégration numérique → ∫₀¹ L(x) dx [Trapèzes | Simpson 1/3]
    4. Gini = 1 - 2 ∫₀¹ L(x) dx
    """

    def __init__(self,
                 interpolation: InterpolationMethod = InterpolationMethod.LAGRANGE,
                 quadrature: QuadratureMethod = QuadratureMethod.SIMPSON,
                 adaptive: bool = True,
                 quad_tol: float = 1e-12):
        """
        Args:
            interpolation: Méthode d'interpolation (LAGRANGE, NEWTON, CHEBYSHEV)
            quadrature: Méthode d'intégration (TRAPEZOIDAL, SIMPSON)
            adaptive: Utiliser la version adaptative (Richardson)
            quad_tol: Tolérance pour méthodes adaptatives
        """
        self.interpolation_method = interpolation
        self.quadrature_method = quadrature
        self.adaptive = adaptive
        self.quad_tol = quad_tol

        self._interpolator = None
        self._x_data = None
        self._y_data = None

    def fit(self, x_data: np.ndarray, y_data: np.ndarray) -> 'GiniPipeline':
        """
        Construit l'interpolateur à partir des données discrètes.

        Args:
            x_data: Abscisses (parts cumulées de population) - doit commencer à 0, finir à 1
            y_data: Ordonnées (parts cumulées de revenu) - doit commencer à 0, finir à 1

        Returns:
            self (pour chaînage)
        """
        x_data = np.asarray(x_data, dtype=float)
        y_data = np.asarray(y_data, dtype=float)

        if len(x_data) != len(y_data):
            raise ValueError("x_data et y_data doivent avoir la même longueur")
        if x_data[0] != 0 or x_data[-1] != 1:
            raise ValueError("x_data doit commencer à 0 et finir à 1")
        if y_data[0] != 0 or y_data[-1] != 1:
            raise ValueError("y_data doit commencer à 0 et finir à 1")
        if not np.all(np.diff(x_data) > 0):
            raise ValueError("x_data doit être strictement croissant")
        if not np.all(np.diff(y_data) >= -1e-10):
            warnings.warn("y_data non monotone - la courbe de Lorenz doit être croissante")

        self._x_data = x_data
        self._y_data = y_data

        # Construire l'interpolateur
        self._interpolator = self._build_interpolator(x_data, y_data)

        return self

    def _build_interpolator(self, x: np.ndarray, y: np.ndarray) -> Callable:
        """Construit l'interpolateur selon la méthode choisie."""
        method = self.interpolation_method

        if method == InterpolationMethod.LAGRANGE:
            return LagrangeInterpolator(x, y)

        elif method == InterpolationMethod.NEWTON:
            return NewtonInterpolator(x, y)

        elif method == InterpolationMethod.CHEBYSHEV:
            # Interpolation de Lagrange sur nœuds de Chebyshev
            # On utilise un spline naturel pour évaluer aux nœuds Chebyshev
            n_cheb = len(x) - 1
            x_cheb = chebyshev_nodes_first_kind(n_cheb, 0, 1)

            # Interpolation intermédiaire par Lagrange (stable)
            temp_interp = LagrangeInterpolator(x, y)
            y_cheb = temp_interp(x_cheb)

            return LagrangeInterpolator(x_cheb, y_cheb)

        else:
            raise ValueError(f"Méthode d'interpolation inconnue : {method}")

    def compute_gini(self, gini_official: float = None) -> GiniResult:
        """
        Calcule l'indice de Gini.

        Returns:
            GiniResult avec toutes les métadonnées
        """
        if self._interpolator is None:
            raise RuntimeError("Appelez fit() d'abord")

        # Intégration
        integral_L, error_est, n_evals = self._integrate()

        # Gini = 1 - 2 ∫ L(x) dx
        gini = 1 - 2 * integral_L

        # Calculer métadonnées
        result = GiniResult(
            gini=gini,
            integral_L=integral_L,
            interpolation_method=self.interpolation_method.value,
            quadrature_method=self.quadrature_method.value,
            error_estimate=error_est,
            n_interp_nodes=len(self._x_data),
            n_quad_evals=n_evals,
            gini_official=gini_official
        )

        if gini_official is not None:
            result.relative_error = abs(gini - gini_official) / gini_official

        return result

    def _integrate(self) -> Tuple[float, float, int]:
        """Effectue l'intégration numérique selon la méthode choisie."""
        f = self._interpolator
        method = self.quadrature_method

        if method == QuadratureMethod.TRAPEZOIDAL:
            if self.adaptive:
                I, n, err = adaptive_trapezoidal(f, 0, 1, tol=self.quad_tol)
                return I, err, n + 1
            else:
                # Composite avec n fixe (heuristique)
                n = 1000
                I = trapezoidal(f, 0, 1, n)
                return I, 0.0, n + 1

        elif method == QuadratureMethod.SIMPSON:
            if self.adaptive:
                I, n, err = adaptive_simpson(f, 0, 1, tol=self.quad_tol)
                return I, err, n + 1
            else:
                n = 1000
                if n % 2 != 0:
                    n += 1
                I = simpson(f, 0, 1, n)
                return I, 0.0, n + 1

        else:
            raise ValueError(f"Méthode de quadrature inconnue : {method}")

    def __call__(self, x: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
        """Évalue l'interpolateur L(x)."""
        if self._interpolator is None:
            raise RuntimeError("Appelez fit() d'abord")
        return self._interpolator(x)


def compare_all_methods(x_data: np.ndarray,
                         y_data: np.ndarray,
                         gini_official: float = None) -> List[GiniResult]:
    """
    Teste les 6 combinaisons (3 interp × 2 quad).

    Returns:
        Liste de GiniResult triée par erreur relative
    """
    results = []

    interp_methods = list(InterpolationMethod)
    quad_methods = list(QuadratureMethod)

    for interp in interp_methods:
        for quad in quad_methods:
            try:
                pipeline = GiniPipeline(interpolation=interp, quadrature=quad)
                pipeline.fit(x_data, y_data)
                result = pipeline.compute_gini(gini_official)
                results.append(result)
            except Exception as e:
                print(f"  ⚠️ {interp.value} × {quad.value} : {e}")

    # Trier par erreur relative si dispo, sinon par erreur estimée
    if gini_official is not None:
        results.sort(key=lambda r: r.relative_error if r.relative_error else 1)
    else:
        results.sort(key=lambda r: r.error_estimate)

    return results


def print_comparison_table(results: List[GiniResult], top_n: int = 10) -> None:
    """Affiche un tableau comparatif formaté."""
    print(f"\n{'Rang':>4}  {'Interpolation':<12}  {'Quadrature':<12}  {'Gini':>8}  {'Err. rel.':>10}  {'Err. est.':>10}")
    print("-" * 80)

    for i, r in enumerate(results[:top_n]):
        err_rel = f"{r.relative_error:.2%}" if r.relative_error else "N/A"
        print(f"{i+1:>4}  {r.interpolation_method:<12}  {r.quadrature_method:<12}  "
              f"{r.gini:.6f}  {err_rel:>10}  {r.error_estimate:.2e}")


# === Démonstration ===
if __name__ == "__main__":
    print("=== Test Pipeline Gini (Version Finale - 6 combinaisons) ===\n")

    # Données France (Lorenz)
    x_fra = np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0])
    y_fra = np.array([0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000])
    gini_official = 0.293

    print("Données France :")
    for xi, yi in zip(x_fra, y_fra):
        print(f"  x={xi:.1f} → y={yi:.3f}")

    # Test pipeline simple
    print("\n--- Pipeline simple (Lagrange + Simpson adaptatif) ---")
    pipeline = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)
    pipeline.fit(x_fra, y_fra)
    result = pipeline.compute_gini(gini_official)
    print(result)

    # Test toutes combinaisons
    print("\n--- Comparaison 6 combinaisons ---")
    results = compare_all_methods(x_fra, y_fra, gini_official)
    print_comparison_table(results, top_n=6)

    # Test autres pays - utilisant la forme paramétrique L(x) = x^beta
    print("\n--- Test multi-pays (Lagrange + Simpson) ---")
    G_official = {
        'FRA': 0.293,
        'USA': 0.398,
        'BRA': 0.529,
        'SWE': 0.288,
        'ZAF': 0.630,
    }
    countries = {}
    for code, G in G_official.items():
        beta = (1 + G) / (1 - G)
        # France, Brésil, Suède: déciles (11 points), USA, ZAF: quintiles (6 points)
        n = 11 if code in ['FRA', 'BRA', 'SWE'] else 6
        x = np.linspace(0, 1, n)
        y = x ** beta
        countries[code] = (x, y, G)

    best_pipeline = GiniPipeline(InterpolationMethod.LAGRANGE, QuadratureMethod.SIMPSON)

    for code, (x, y, gini_wb) in countries.items():
        best_pipeline.fit(x, y)
        res = best_pipeline.compute_gini(gini_wb)
        print(f"  {code:3s} : Gini={res.gini:.6f}  Officiel={gini_wb:.3f}  Err={res.relative_error:.2%}")