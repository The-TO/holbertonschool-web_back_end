#!/usr/bin/env python3
"""Module that changes the topics of a school document."""

def update_topics(mongo_collection, name, topics):
    """Replace the topics of every school document matching name."""
    result = mongo_collection.update_many(
        { name: "name" }, 
        { $set: {"topics": topics}},
        { mutli: true}
    )