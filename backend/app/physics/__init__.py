"""
Physics Simulation Module

A comprehensive physics simulation system supporting 2D, 3D, and 4D simulations
with various specialized simulation types including particle systems, fluid dynamics,
rigid bodies, soft bodies, electromagnetic fields, and more.
"""

__version__ = "1.0.0"
__author__ = "Physics Simulation Team"

from .core import engine_2d, engine_3d, engine_4d
from .simulations import (
    particle_system,
    fluid_dynamics,
    rigid_body,
    soft_body,
    double_pendulum,
    nbody,
    electromagnetic,
    wave,
    thermodynamics,
    quantum
)

__all__ = [
    'engine_2d',
    'engine_3d',
    'engine_4d',
    'particle_system',
    'fluid_dynamics',
    'rigid_body',
    'soft_body',
    'double_pendulum',
    'nbody',
    'electromagnetic',
    'wave',
    'thermodynamics',
    'quantum'
]
