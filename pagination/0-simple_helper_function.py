#!/usr/bin/env python3
"""
Helper module that converts pagination parameters into list indexes.
"""

from typing import Tuple


def index_range(page: int, page_size: int) -> Tuple[int, int]:
    """
    Return a tuple (start, end) containing the start index and the end
    index of the items to return for a given page and page size.
    Pages are 1-indexed, so page 1 starts at index 0.
    """
    start = (page - 1) * page_size
    end = start + page_size
    return (start, end)
