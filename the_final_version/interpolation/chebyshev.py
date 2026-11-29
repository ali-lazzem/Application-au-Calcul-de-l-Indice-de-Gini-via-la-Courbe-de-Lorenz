#!/usr/bin/env python3
"""
Nœuds de Chebyshev et interpolation adaptée.
Méthode 3/3 pour le projet final (Lagrange, Newton, Chebyshev).

Minimisation du phénomène de Runge pour l'interpolation polynomiale.
"""

import numpy as np
from typing import Union, Tuple
import warnings


def chebyshev_nodes_first_kind(n: int, a: float = -1.0, b: float = 1.0) -> np.ndarray:
    """
    Génère n+1 nœuds de Chebyshev du 1er type sur [a, b].

    x_k = (a+b)/2 + (b-a)/2 * cos((2k+1)π/(2n+2)), k=0,...,n

    Ces nœuds minimisent max|Π(x-x_i)| sur [-1,1] et évitent le phénomène de Runge.
    Propriété : constante de Lebesgue Λ_n ~ (2/π) log(n+1) + O(1)
    """
    if n < 0:
        raise ValueError("n doit être >= 0")

    k = np.arange(n + 1)
    nodes_canonical = np.cos((2 * k + 1) * np.pi / (2 * n + 2))

    # Transformation [-1, 1] → [a, b]
    return (a + b) / 2 + (b - a) / 2 * nodes_canonical


def chebyshev_nodes_second_kind(n: int, a: float = -1.0, b: float = 1.0) -> np.ndarray:
    """
    Génère n+1 nœuds de Chebyshev du 2ème type (extrémités incluses) sur [a, b].

    x_k = (a+b)/2 + (b-a)/2 * cos(kπ/n), k=0,...,n

    Utile pour Clenshaw-Curtis et quand les bornes doivent être incluses.
    """
    if n < 1:
        raise ValueError("n doit être >= 1")

    k = np.arange(n + 1)
    nodes_canonical = np.cos(k * np.pi / n)

    return (a + b) / 2 + (b - a) / 2 * nodes_canonical


def lebesgue_constant(x_nodes: np.ndarray, n_samples: int = 10000) -> float:
    """
    Estime la constante de Lebesgue Λ_n = max_x Σ|ℓ_i(x)|.

    Pour nœuds équidistants : Λ_n ~ 2^{n+1}/(e n log n)  (explosive)
    Pour nœuds de Chebyshev (1er type) : Λ_n ~ (2/π) log(n+1) + O(1)
    Pour nœuds de Chebyshev (2ème type) : Λ_n ~ (2/π) log n + O(1)
    """
    from .lagrange import lagrange_basis
    x_nodes = np.asarray(x_nodes)
    n = len(x_nodes)

    x_test = np.linspace(x_nodes[0], x_nodes[-1], n_samples)
    lambda_max = 0.0

    for x in x_test:
        basis_sum = 0.0
        for i in range(n):
            basis_sum += abs(lagrange_basis(x_nodes, i, x))
        lambda_max = max(lambda_max, basis_sum)

    return lambda_max


def optimal_chebyshev_lebesgue(n: int) -> float:
    """
    Valeur théorique asymptotique de la constante de Lebesgue pour nœuds Chebyshev 1er type.

    Λ_n ~ (2/π) * log(n+1) + 0.9625 + o(1)
    """
    return (2 / np.pi) * np.log(n + 1) + 0.9625


def runge_phenomenon_demo(f: callable,
                           a: float, b: float,
                           max_n: int = 20) -> dict:
    """
    Démontre le phénomène de Runge pour une fonction donnée.

    Retourne un dict avec les erreurs max pour nœuds équidistants vs Chebyshev.
    """
    from .lagrange import LagrangeInterpolator
    x_fine = np.linspace(a, b, 2001)
    y_exact = f(x_fine)

    results = {
        'n': [],
        'equidistant_error': [],
        'chebyshev_error': [],
        'lebesgue_equidistant': [],
        'lebesgue_chebyshev': []
    }

    for n in range(2, max_n + 1, 2):
        # Nœuds équidistants
        x_eq = np.linspace(a, b, n + 1)
        y_eq = f(x_eq)
        interp_eq = LagrangeInterpolator(x_eq, y_eq)
        y_interp_eq = interp_eq(x_fine)
        err_eq = np.max(np.abs(y_exact - y_interp_eq))

        # Nœuds Chebyshev
        x_cheb = chebyshev_nodes_first_kind(n, a, b)
        y_cheb = f(x_cheb)
        interp_cheb = LagrangeInterpolator(x_cheb, y_cheb)
        y_interp_cheb = interp_cheb(x_fine)
        err_cheb = np.max(np.abs(y_exact - y_interp_cheb))

        results['n'].append(n)
        results['equidistant_error'].append(err_eq)
        results['chebyshev_error'].append(err_cheb)
        results['lebesgue_equidistant'].append(lebesgue_constant(x_eq, n_samples=500))
        results['lebesgue_chebyshev'].append(lebesgue_constant(x_cheb, n_samples=500))

    return results


def chebyshev_interpolant(x_nodes: np.ndarray, y_values: np.ndarray,
                          x_eval: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
    """
    Interpolation de Lagrange sur nœuds de Chebyshev (wrapper pratique).
    """
    from .lagrange import LagrangeInterpolator
    interp = LagrangeInterpolator(x_nodes, y_values)
    return interp(x_eval)


def chebyshev_fit_error_bound(f_max_deriv: float, n: int, a: float, b: float) -> float:
    """
    Borne d'erreur théorique pour interpolation sur nœuds Chebyshev.

    |f(x) - P_n(x)| ≤ (b-a)^{n+1} / (2^{2n+1} (n+1)!) * max|f^{(n+1)}|

    Pour Chebyshev, le facteur d'amplification est bien meilleur qu'équidistant.
    """
    h = b - a
    # Facteur pour Chebyshev : 1/2^n vs 1 pour équidistant (en norme sup)
    factor = h**(n+1) / (2**(2*n+1) * np.math.factorial(n+1))
    return factor * f_max_deriv


def chebyshev_adaptive_nodes(f: callable, a: float, b: float,
                             tol: float = 1e-10,
                             max_n: int = 100) -> Tuple[np.ndarray, np.ndarray]:
    """
    Sélection adaptative du nombre de nœuds Chebyshev basé sur la convergence.

    Augmente n jusqu'à ce que l'erreur estimée < tol.
    """
    from .lagrange import LagrangeInterpolator
    x_fine = np.linspace(a, b, 2001)
    y_exact = f(x_fine)

    for n in range(2, max_n + 1, 2):
        x_cheb = chebyshev_nodes_first_kind(n, a, b)
        y_cheb = f(x_cheb)

        interp = LagrangeInterpolator(x_cheb, y_cheb)
        y_interp = interp(x_fine)

        err = np.max(np.abs(y_exact - y_interp))

        if err < tol:
            return x_cheb, y_cheb

    warnings.warn(f"Tolérance non atteinte après n={max_n}")
    return chebyshev_nodes_first_kind(max_n, a, b), f(chebyshev_nodes_first_kind(max_n, a, b))


def clenshaw_curtis_nodes(n: int, a: float = -1.0, b: float = 1.0) -> np.ndarray:
    """
    Nœuds de Clenshaw-Curtis = nœuds de Chebyshev du 2ème type.
    Utilisés pour quadrature de Clenshaw-Curtis.
    """
    return chebyshev_nodes_second_kind(n, a, b)


# === Tests ===
if __name__ == "__main__":
    print("=== Test Nœuds de Chebyshev et Lebesgue ===\n")

    # Test 1 : Nœuds 1er et 2ème type
    print("--- Nœuds sur [0, 1] ---")
    for n in [4, 8]:
        x1 = chebyshev_nodes_first_kind(n, 0, 1)
        x2 = chebyshev_nodes_second_kind(n, 0, 1)
        print(f"n={n}: 1er type = {np.round(x1, 4)}")
        print(f"    2ème type = {np.round(x2, 4)}")

    # Test 2 : Constante de Lebesgue
    print("\n--- Constante de Lebesgue ---")
    for n in [4, 8, 16, 32]:
        x_eq = np.linspace(-1, 1, n + 1)
        x_ch1 = chebyshev_nodes_first_kind(n, -1, 1)
        x_ch2 = chebyshev_nodes_second_kind(n, -1, 1)

        le_eq = lebesgue_constant(x_eq)
        le_ch1 = lebesgue_constant(x_ch1)
        le_ch2 = lebesgue_constant(x_ch2)
        le_theory = optimal_chebyshev_lebesgue(n)

        print(f"n={n:2d} : équidist={le_eq:6.2f}  Cheb1={le_ch1:6.2f}  Cheb2={le_ch2:6.2f}  Théorie={le_theory:6.2f}")

    # Test 3 : Phénomène de Runge
    print("\n--- Phénomène de Runge : f(x) = 1/(1+25x²) sur [-1,1] ---")
    def runge(x):
        return 1 / (1 + 25 * x**2)

    results = runge_phenomenon_demo(runge, -1, 1, max_n=20)
    for n, err_eq, err_ch in zip(results['n'], results['equidistant_error'], results['chebyshev_error']):
        print(f"n={n:2d} : équidistant={err_eq:.2e}  Chebyshev={err_ch:.2e}  ratio={err_eq/err_ch:.1f}x")

    # Test 4 : Fonction lisse (sin)
    print("\n--- Fonction lisse : sin(2πx) sur [0,1] ---")
    def smooth(x):
        return np.sin(2 * np.pi * x)

    results_smooth = runge_phenomenon_demo(smooth, 0, 1, max_n=20)
    for n, err_eq, err_ch in zip(results_smooth['n'], results_smooth['equidistant_error'], results_smooth['chebyshev_error']):
        print(f"n={n:2d} : équidistant={err_eq:.2e}  Chebyshev={err_ch:.2e}")