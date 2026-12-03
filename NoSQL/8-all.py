#!/usr/bin/env python3
"""Module that lists all documents of a MongoDB collection."""

def list_all(mongo_collection):
    """Return a list of all documents in mongo_collection.

    Return an empty list if the collection has no document.
    """
    return list(mongo_collection.find())