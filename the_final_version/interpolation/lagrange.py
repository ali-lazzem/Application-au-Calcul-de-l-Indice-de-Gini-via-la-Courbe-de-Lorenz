#!/usr/bin/env python3
"""
Interpolation de Lagrange - Forme standard et forme barycentrique.
Méthode 1/3 pour le projet final (Lagrange, Newton, Chebyshev).
"""

import numpy as np
from typing import Union


class LagrangeInterpolator:
    """
    Interpolation de Lagrange avec évaluation efficace (forme barycentrique).

    Pour n+1 points (x_i, y_i), le polynôme est :
    P(x) = Σ y_i * ℓ_i(x) où ℓ_i(x) = Π_{j≠i} (x - x_j) / (x_i - x_j)

    Forme barycentrique (stable, O(n) évaluation) :
    P(x) = [Σ w_i * y_i / (x - x_i)] / [Σ w_i / (x - x_i)]
    où w_i = 1 / Π_{j≠i} (x_i - x_j)

    Propriétés théoriques :
    - Polynôme unique de degré ≤ n passant par les n+1 points
    - Erreur : f(x) - P_n(x) = f^{(n+1)}(ξ) / (n+1)! * Π(x - x_i)
    - Conditionnement : constante de Lebesgue Λ_n = max_x Σ|ℓ_i(x)|
    """

    def __init__(self, x_nodes: np.ndarray, y_values: np.ndarray):
        """
        Initialise l'interpolateur.

        Args:
            x_nodes: Nœuds d'interpolation (doivent être distincts)
            y_values: Valeurs aux nœuds
        """
        self.x_nodes = np.asarray(x_nodes, dtype=float)
        self.y_values = np.asarray(y_values, dtype=float)
        self.n = len(self.x_nodes)

        if len(self.y_values) != self.n:
            raise ValueError("x_nodes et y_values doivent avoir la même longueur")

        # Vérifier unicité des nœuds
        if len(np.unique(self.x_nodes)) != self.n:
            raise ValueError("Les nœuds d'interpolation doivent être distincts")

        # Calculer les poids barycentriques
        self.weights = self._compute_barycentric_weights()

    def _compute_barycentric_weights(self) -> np.ndarray:
        """Calcule les poids barycentriques w_i = 1/Π_{j≠i}(x_i - x_j)."""
        w = np.ones(self.n)
        for i in range(self.n):
            for j in range(self.n):
                if i != j:
                    w[i] *= (self.x_nodes[i] - self.x_nodes[j])
        return 1.0 / w

    def evaluate(self, x: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
        """
        Évalue le polynôme d'interpolation en x (forme barycentrique).

        Args:
            x: Point(s) d'évaluation

        Returns:
            Valeur(s) interpolée(s)
        """
        x = np.asarray(x)
        scalar_input = x.ndim == 0
        if scalar_input:
            x = x.reshape(1)

        result = np.zeros_like(x)

        for k, xk in enumerate(x):
            # Vérifier si xk coïncide avec un nœud
            diff = xk - self.x_nodes
            exact_match = np.where(np.abs(diff) < 1e-14)[0]

            if len(exact_match) > 0:
                # Évaluation exacte en un nœud
                result[k] = self.y_values[exact_match[0]]
            else:
                # Forme barycentrique
                weights_div = self.weights / diff
                numerator = np.sum(weights_div * self.y_values)
                denominator = np.sum(weights_div)
                result[k] = numerator / denominator

        return result.item() if scalar_input else result

    def __call__(self, x: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
        """Appel direct : interpolator(x)."""
        return self.evaluate(x)


def lagrange_interpolate(x_nodes: np.ndarray, y_values: np.ndarray,
                         x_eval: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
    """Fonction utilitaire pour interpolation de Lagrange ponctuelle."""
    interpolator = LagrangeInterpolator(x_nodes, y_values)
    return interpolator.evaluate(x_eval)


def lagrange_basis(x_nodes: np.ndarray, i: int,
                   x_eval: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
    """Évalue le i-ème polynôme de base de Lagrange ℓ_i(x)."""
    x_nodes = np.asarray(x_nodes)
    n = len(x_nodes)
    x_eval = np.asarray(x_eval)

    result = np.ones_like(x_eval, dtype=float)
    xi = x_nodes[i]

    for j in range(n):
        if j != i:
            result *= (x_eval - x_nodes[j]) / (xi - x_nodes[j])

    return result


def lebesgue_constant(x_nodes: np.ndarray, n_samples: int = 1000) -> float:
    """
    Estime la constante de Lebesgue Λ_n = max_x Σ|ℓ_i(x)|.

    Pour nœuds équidistants : Λ_n ~ 2^{n+1}/(e n log n) (explosive)
    Pour nœuds de Chebyshev : Λ_n ~ (2/π) log n + O(1)
    """
    x_nodes = np.asarray(x_nodes)
    x_test = np.linspace(x_nodes[0], x_nodes[-1], n_samples)
    lambda_max = 0.0

    for x in x_test:
        basis_sum = 0.0
        for i in range(len(x_nodes)):
            basis_sum += abs(lagrange_basis(x_nodes, i, x))
        lambda_max = max(lambda_max, basis_sum)

    return lambda_max


# === Tests ===
if __name__ == "__main__":
    print("=== Test Interpolation de Lagrange ===\n")

    # Test 1 : Fonction simple
    def f_test(x):
        return np.sin(2 * np.pi * x)

    n = 10
    x_eq = np.linspace(0, 1, n + 1)
    y_eq = f_test(x_eq)

    interp_eq = LagrangeInterpolator(x_eq, y_eq)

    x_fine = np.linspace(0, 1, 201)
    y_exact = f_test(x_fine)
    y_eq_eval = interp_eq(x_fine)

    err_eq = np.max(np.abs(y_exact - y_eq_eval))
    print(f"n = {n}")
    print(f"  Erreur max (équidistants) : {err_eq:.2e}")

    # Test 2 : Données France (Gini)
    print("\n--- Test données France (Lorenz) ---")
    x_fra = np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0])
    y_fra = np.array([0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000])

    interp_fra = LagrangeInterpolator(x_fra, y_fra)
    x_test = np.linspace(0, 1, 11)
    print("  Évaluation aux nœuds :", np.round(interp_fra(x_test), 6))

    x_fine = np.linspace(0, 1, 1001)
    y_interp = interp_fra(x_fine)
    gini = 1 - 2 * np.trapezoid(y_interp, x_fine)
    print(f"  Gini calculé (Lagrange + trapèzes) : {gini:.6f}")
    print(f"  Gini officiel World Bank : 0.293")