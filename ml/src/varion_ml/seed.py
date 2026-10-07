"""
Global seeding utility to ensure complete determinism across all ML components.
"""

import os
import random

import numpy as np


def seed_everything(seed: int = 42) -> None:
    """
    Set seeds for python random, numpy, os environment, and hash seed.
    """
    os.environ["PYTHONHASHSEED"] = str(seed)
    random.seed(seed)
    np.random.seed(seed)
