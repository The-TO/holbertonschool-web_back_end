# Pagination

Projet Holberton School : paginer un jeu de données (Popular_Baby_Names.csv).

## Notions
- Pagination simple avec `page` et `page_size`
- Pagination hypermedia (métadonnées `next_page`, `prev_page`, `total_pages`)
- Pagination résistante aux suppressions (`index` / `next_index`)

## Fichiers
| Fichier | Description |
|---|---|
| `0-simple_helper_function.py` | `index_range` : convertit page/page_size en index de début et de fin |
| `1-simple_pagination.py` | `Server.get_page` : renvoie une page du dataset |
| `2-hypermedia_pagination.py` | `Server.get_hyper` : page + métadonnées de navigation |
| `3-hypermedia_del_pagination.py` | `Server.get_hyper_index` : pagination par index résistante aux suppressions |