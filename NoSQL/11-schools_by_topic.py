#!/usr/bin/env python3
"""Module that finds schools by topic."""

def schools_by_topic(mongo_collection, topic):
    """Return the list of schools having topic in their topics."""
    return list(mongo_collection.find({"topics": topic}))