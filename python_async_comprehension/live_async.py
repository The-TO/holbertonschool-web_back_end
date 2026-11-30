#!/usr/bin/python3

import asyncio
import random
import time
from typing import List, AsyncGenerator

async def download_file(name: str) -> float:
    print(f"Debut du telechargement de {name}....")

    delay = random.uniform(delay)

    print(f"{name} terminé en {delay: .2f}s")
    return delay

async def  main_concurrency() -> None:
    print("---Test de concurrence---")
    strat_time = time.perf_counter()

    results = await asyncio.gather(
        download_file("Film_A.mp4"),
        download_file("Film_B.mp4"),
        download_file("Film_C.mp4")
    )

    end_time = time.perf_counter()
    total_time = end_time - strat_time

    print(f"Tous les fichier sont telechargés! Temp total réel: {total_time:.2f}s")
    print(f"Somme des temps individuels de telechargement: {sum(results):.2f}s")

async def stream_data(file_name: str) -> AsyncGenerator[float, None]:
    print(f"--- Debut du streaming de {file_name}")
    for i in range(1, 5):
        await asyncio.sleep(0.5)
        chunk_size = random.inuform(0,1, 0,5)
        print(f"Morceau {i} recu")
        yield chunk_size

async def main_comprehension() -> None:
    print("Lancement de la lecture")
    chunks: List[float] = [chunk async for chunk in stream_data("saison_1_episode_1")]
    print(f"Streaming terminé voici la taille de chauqe morceaux :")
    print([round(c,2) for c in chunks])


if __name__ == "__main__":
    asyncio.run(main_comprehension)