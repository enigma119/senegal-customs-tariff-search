#!/usr/bin/env python3
"""
Script pour importer toutes les données du TEC dans Meilisearch
Usage: python import_data.py [MEILI_URL] [INDEX_NAME]
"""

import json
import glob
import sys
import time
from meilisearch import Client

# Configuration par défaut
MEILI_URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:7700'
INDEX_NAME = sys.argv[2] if len(sys.argv) > 2 else 'tec-senegal'

print("=========================================")
print("Import des données TEC dans Meilisearch")
print("=========================================")
print(f"URL Meilisearch: {MEILI_URL}")
print(f"Nom de l'index: {INDEX_NAME}")
print()

# Initialiser le client Meilisearch
try:
    client = Client(MEILI_URL, '')
except Exception as e:
    print(f"Erreur de connexion à Meilisearch: {e}")
    sys.exit(1)

# Créer l'index
try:
    index = client.index(INDEX_NAME)
    # Essayer de créer l'index (ne lèvera pas d'erreur s'il existe déjà)
    try:
        client.create_index(INDEX_NAME, {'primaryKey': 'id'})
        print("✓ Index créé avec succès")
    except Exception as e:
        if 'index_already_exists' in str(e):
            print("L'index existe déjà, on continue...")
        else:
            raise
except Exception as e:
    print(f"Erreur lors de la création de l'index: {e}")
    sys.exit(1)

print()
print("Import des sections...")

# Lire tous les fichiers JSON du dossier sections
json_files = sorted(glob.glob('sections/sec*.json'))
total_files = len(json_files)

if total_files == 0:
    print("Aucun fichier JSON trouvé dans le dossier 'sections/'")
    sys.exit(1)

# Importer chaque fichier
for current, json_file in enumerate(json_files, 1):
    filename = json_file.split('/')[-1]
    print(f"[{current}/{total_files}] Import de {filename}...")
    
    try:
        with open(json_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        # Ajouter les documents
        index.add_documents(data)
        print(f"  ✓ {filename} importé ({len(data)} documents)")
    except Exception as e:
        print(f"  ✗ Erreur lors de l'import de {filename}: {e}")

print()
print("=========================================")
print("Import terminé!")
print("=========================================")
print()

# Attendre un peu pour que l'indexation soit terminée
print("Attente de la fin de l'indexation...")
time.sleep(3)

# Afficher les statistiques
try:
    stats = index.get_stats()
    print(f"Nombre total de documents: {stats.get('numberOfDocuments', 'N/A')}")
    print(f"Statut: {stats.get('status', 'N/A')}")
except Exception as e:
    print(f"Impossible de récupérer les statistiques: {e}")

print()
print(f"Interface web: {MEILI_URL}")
print(f"Recherche test: curl '{MEILI_URL}/indexes/{INDEX_NAME}/search' --data '{{\"q\":\"riz\"}}'")

