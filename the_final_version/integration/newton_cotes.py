#!/usr/bin/env python3
"""
Méthodes de Newton-Cotes composites : Trapèzes et Simpson 1/3.
Méthodes 1/2 et 2/2 pour le projet final (Trapezoidal, Simpson 1/3).
"""

import numpy as np
from typing import Callable, Union, Tuple, Optional
import warnings


def trapezoidal(f: Callable, a: float, b: float, n: int) -> float:
    """
    Règle des trapèzes composite. Ordre 2.

    Formule : ∫_a^b f(x) dx ≈ h * [f(x_0)/2 + Σ_{i=1}^{n-1} f(x_i) + f(x_n)/2]
    où h = (b-a)/n, x_i = a + i*h

    Erreur : -(b-a)h²/12 f''(ξ), ξ ∈ (a,b)
    """
    if n <= 0:
        raise ValueError("n doit être > 0")
    h = (b - a) / n
    x = np.linspace(a, b, n + 1)
    y = f(x)
    return h * (0.5 * y[0] + np.sum(y[1:-1]) + 0.5 * y[-1])


def simpson(f: Callable, a: float, b: float, n: int) -> float:
    """
    Règle de Simpson 1/3 composite. Ordre 4.
    Nécessite n pair (nombre d'intervalles pairs).

    Formule : ∫_a^b f(x) dx ≈ h/3 * [f(x_0) + 4*f(x_1) + 2*f(x_2) + 4*f(x_3) + ... + 2*f(x_{n-2}) + 4*f(x_{n-1}) + f(x_n)]
    où h = (b-a)/n, x_i = a + i*h

    Erreur : -(b-a)h⁴/180 f⁽⁴⁾(ξ), ξ ∈ (a,b)
    """
    if n <= 0:
        raise ValueError("n doit être > 0")
    if n % 2 != 0:
        n += 1
        warnings.warn(f"n impair → incrémenté à {n} pour Simpson")
    h = (b - a) / n
    x = np.linspace(a, b, n + 1)
    y = f(x)

    # Simpson: h/3 * [y0 + 4*y1 + 2*y2 + 4*y3 + ... + 2*y_{n-2} + 4*y_{n-1} + yn]
    result = y[0] + y[-1]
    result += 4 * np.sum(y[1:-1:2])   # indices impairs
    result += 2 * np.sum(y[2:-2:2])   # indices pairs (sauf 0 et n)
    return h / 3 * result


def trapezoidal_simple(f: Callable, a: float, b: float) -> float:
    """Trapèze simple sur [a,b] (1 intervalle)."""
    return (b - a) * (f(a) + f(b)) / 2


def simpson_simple(f: Callable, a: float, b: float) -> float:
    """Simpson simple sur [a,b] (1 intervalle)."""
    m = (a + b) / 2
    return (b - a) / 6 * (f(a) + 4*f(m) + f(b))


# === Bornes d'erreur théoriques ===
def error_bound_trapezoidal(f_second_deriv_max: float, a: float, b: float, n: int) -> float:
    """
    Borne d'erreur trapèzes : |E| ≤ (b-a)³ / (12 n²) * max|f''|
    """
    h = (b - a) / n
    return (b - a) * h**2 / 12 * f_second_deriv_max


def error_bound_simpson(f_fourth_deriv_max: float, a: float, b: float, n: int) -> float:
    """
    Borne d'erreur Simpson : |E| ≤ (b-a)⁵ / (180 n⁴) * max|f⁽⁴⁾|
    """
    h = (b - a) / n
    return (b - a) * h**4 / 180 * f_fourth_deriv_max


# === Convergence adaptative (Richardson) ===
def adaptive_trapezoidal(f: Callable,
                         a: float,
                         b: float,
                         tol: float = 1e-10,
                         max_n: int = 10000) -> Tuple[float, int, float]:
    """
    Intégration adaptative trapèzes par doublement de n.
    Returns: (integral, n_used, error_estimate)
    """
    n = 2
    I_prev = trapezoidal(f, a, b, n)

    while n < max_n:
        n *= 2
        I_curr = trapezoidal(f, a, b, n)
        # Pour trapèzes (ordre 2) : erreur ≈ (I_curr - I_prev) / (2² - 1) = (I_curr - I_prev) / 3
        error_est = abs(I_curr - I_prev) / 3.0

        if error_est < tol:
            return I_curr, n, error_est

        I_prev = I_curr

    warnings.warn(f"Tolérance non atteinte après n={n}")
    return I_curr, n, error_est


def adaptive_simpson(f: Callable,
                     a: float,
                     b: float,
                     tol: float = 1e-10,
                     max_n: int = 10000) -> Tuple[float, int, float]:
    """
    Intégration adaptative Simpson par doublement de n.
    Returns: (integral, n_used, error_estimate)
    """
    n = 4
    I_prev = simpson(f, a, b, n)

    while n < max_n:
        n *= 2
        I_curr = simpson(f, a, b, n)
        # Pour Simpson (ordre 4) : erreur ≈ (I_curr - I_prev) / (2⁴ - 1) = (I_curr - I_prev) / 15
        error_est = abs(I_curr - I_prev) / 15.0

        if error_est < tol:
            return I_curr, n, error_est

        I_prev = I_curr

    warnings.warn(f"Tolérance non atteinte après n={n}")
    return I_curr, n, error_est


# === Intégration exacte de polynômes pour test ===
def integrate_poly_exact(coeffs: np.ndarray, a: float, b: float) -> float:
    """
    Intègre exactement un polynôme P(x) = Σ c_i x^i sur [a,b].

    Args:
        coeffs: Coefficients [c_0, c_1, ..., c_n] (ordre croissant)
        a, b: Bornes d'intégration

    Returns:
        ∫_a^b P(x) dx
    """
    total = 0.0
    for i, c in enumerate(coeffs):
        total += c * (b**(i+1) - a**(i+1)) / (i + 1)
    return total


# === Tests et démonstration ===
if __name__ == "__main__":
    print("=== Test Intégration Newton-Cotes (Trapèzes, Simpson) ===\n")

    # Fonctions test
    def f1(x):
        return np.sin(2 * np.pi * x)

    def f2(x):
        return 1 / (1 + 25 * x**2)  # Runge

    def f3(x):
        return np.exp(-x**2)

    # Intégrales exactes
    from scipy.integrate import quad
    I1_exact = 0.0  # sin sur [0,1] période complète
    I2_exact, _ = quad(f2, -1, 1)
    I3_exact, _ = quad(f3, 0, 1)

    print(f"Intégrales exactes :")
    print(f"  ∫₀¹ sin(2πx) dx = {I1_exact:.10f}")
    print(f"  ∫₋₁¹ 1/(1+25x²) dx = {I2_exact:.10f}")
    print(f"  ∫₀¹ exp(-x²) dx = {I3_exact:.10f}")

    # Test convergence pour f3
    print("\n--- Convergence ∫₀¹ exp(-x²) dx ---")
    for n in [2, 4, 8, 16, 32, 64, 128]:
        I_trap = trapezoidal(f3, 0, 1, n)
        I_simp = simpson(f3, 0, 1, n)

        err_trap = abs(I_trap - I3_exact)
        err_simp = abs(I_simp - I3_exact)

        print(f"n={n:3d} : Trapèzes={err_trap:.2e}  Simpson={err_simp:.2e}")

    # Test adaptatif
    print("\n--- Intégration adaptative (tol=1e-10) ---")
    for method_name, method_func in [("Trapèzes", adaptive_trapezoidal), ("Simpson", adaptive_simpson)]:
        I, n, err = method_func(f3, 0, 1, tol=1e-10)
        print(f"  {method_name:20s} : I={I:.10f}  n={n:5d}  err_est={err:.2e}")

    # Test sur données discrètes (Lorenz France)
    print("\n--- Intégration courbe de Lorenz (France) ---")
    x_fra = np.array([0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0])
    y_fra = np.array([0.000, 0.029, 0.071, 0.124, 0.190, 0.271, 0.369, 0.491, 0.646, 0.843, 1.000])

    # Créer une fonction par interpolation (spline naturel simple)
    from ..interpolation.lagrange import LagrangeInterpolator
    spline = LagrangeInterpolator(x_fra, y_fra)  # Pour test simple

    for method_name, method_func in [("Trapèzes adaptatif", adaptive_trapezoidal),
                                     ("Simpson adaptatif", adaptive_simpson)]:
        I, n, err = method_func(spline, 0, 1, tol=1e-12)
        gini = 1 - 2 * I
        print(f"  {method_name:20s} : ∫L={I:.8f}  Gini={gini:.6f}  (n={n}, err_est={err:.2e})")

    # Comparaison avec trapèzes numpy
    I_exact = np.trapezoid(y_fra, x_fra)
    gini_exact = 1 - 2 * I_exact
    print(f"  {'Trapèzes numpy':20s} : ∫L={I_exact:.8f}  Gini={gini_exact:.6f}")

    # Test bornes d'erreur
    print("\n--- Bornes d'erreur théoriques (f = exp(-x²)) ---")
    # f''(x) = (4x²-2)e^{-x²}, max sur [0,1] ≈ 2
    # f⁽⁴⁾(x) = (16x⁴-48x²+12)e^{-x²}, max ≈ 12
    f2_max = 2.0
    f4_max = 12.0

    for n in [4, 8, 16]:
        e_trap = error_bound_trapezoidal(f2_max, 0, 1, n)
        e_simp = error_bound_simpson(f4_max, 0, 1, n)
        print(f"n={n:2d} : Trapèzes ≤ {e_trap:.2e}  Simpson ≤ {e_simp:.2e}")