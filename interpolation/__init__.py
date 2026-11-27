"""Interpolation package for numerical analysis."""

from .lagrange import LagrangeInterpolator
from .newton import NewtonInterpolator
from .splines import (CubicSpline, SplineType, natural_cubic_spline,
                      clamped_cubic_spline, not_a_knot_spline,
                      monotone_cubic_spline)
from .chebyshev import (chebyshev_nodes_first_kind, chebyshev_nodes_second_kind,
                        chebyshev_interpolant, lebesgue_constant)

__all__ = [
    'LagrangeInterpolator',
    'NewtonInterpolator',
    'CubicSpline',
    'SplineType',
    'natural_cubic_spline',
    'clamped_cubic_spline',
    'not_a_knot_spline',
    'monotone_cubic_spline',
    'chebyshev_nodes_first_kind',
    'chebyshev_nodes_second_kind',
    'chebyshev_interpolant',
    'lebesgue_constant',
]