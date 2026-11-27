"""Integration package for numerical analysis."""

from .newton_cotes import (NewtonCotesMethod, rectangle_left, rectangle_right, rectangle_midpoint,
                           trapezoidal, simpson, simpson_3_8, boole, newton_cotes_composite,
                           adaptive_newton_cotes)
from .gauss_legendre import (gauss_legendre_quadrature, composite_gauss_legendre,
                              adaptive_gauss_legendre)
from .romberg import (romberg_integrate, romberg_tableau)

__all__ = [
    'NewtonCotesMethod',
    'rectangle_left',
    'rectangle_right',
    'rectangle_midpoint',
    'trapezoidal',
    'simpson',
    'simpson_3_8',
    'boole',
    'newton_cotes_composite',
    'adaptive_newton_cotes',
    'gauss_legendre_quadrature',
    'composite_gauss_legendre',
    'adaptive_gauss_legendre',
    'romberg_integrate',
    'romberg_tableau',
]