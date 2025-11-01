"""
Core Physics Engine Components

Contains the fundamental building blocks for physics simulations including
vector mathematics, quaternion operations, and the main physics engines
for 2D, 3D, and 4D simulations.
"""

from .vector_math import Vector2D, Vector3D, Vector4D, Matrix3x3, Matrix4x4
from .quaternion import Quaternion
from .engine_2d import PhysicsEngine2D
from .engine_3d import PhysicsEngine3D
from .engine_4d import PhysicsEngine4D

__all__ = [
    'Vector2D',
    'Vector3D',
    'Vector4D',
    'Matrix3x3',
    'Matrix4x4',
    'Quaternion',
    'PhysicsEngine2D',
    'PhysicsEngine3D',
    'PhysicsEngine4D'
]
