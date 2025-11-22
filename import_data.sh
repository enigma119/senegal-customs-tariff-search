#!/bin/bash

# Script pour importer toutes les données du TEC dans Meilisearch
# Usage: ./import_data.sh [MEILI_URL] [INDEX_NAME]

MEILI_URL="${1:-http://localhost:7700}"
INDEX_NAME="${2:-tec-senegal}"

echo "========================================="
echo "Import des données TEC dans Meilisearch"
echo "========================================="
echo "URL Meilisearch: $MEILI_URL"
echo "Nom de l'index: $INDEX_NAME"
echo ""

# Créer l'index si il n'existe pas
echo "Création de l'index '$INDEX_NAME'..."
CREATE_RESPONSE=$(curl -s -X POST "${MEILI_URL}/indexes" \
  -H 'Content-Type: application/json' \
  --data-binary "{
    \"uid\": \"${INDEX_NAME}\",
    \"primaryKey\": \"id\"
  }")

# Vérifier si l'index existe déjà
if echo "$CREATE_RESPONSE" | grep -q "index_already_exists"; then
  echo "L'index existe déjà, on continue..."
elif echo "$CREATE_RESPONSE" | grep -q "index_created"; then
  echo "✓ Index créé avec succès"
else
  echo "Erreur lors de la création de l'index: $CREATE_RESPONSE"
  exit 1
fi

echo ""
echo "Import des sections..."

# Compter les fichiers
TOTAL_FILES=$(find sections -name "sec*.json" | wc -l | tr -d ' ')
CURRENT=0

# Importer toutes les sections
for file in sections/sec*.json; do
  CURRENT=$((CURRENT + 1))
  filename=$(basename "$file")
  echo "[$CURRENT/$TOTAL_FILES] Import de $filename..."
  
  RESPONSE=$(curl -s -X POST "${MEILI_URL}/indexes/${INDEX_NAME}/documents" \
    -H 'Content-Type: application/json' \
    --data-binary @"$file")
  
  if echo "$RESPONSE" | grep -q "enqueued\|processed"; then
    echo "  ✓ $filename importé"
  else
    echo "  ✗ Erreur lors de l'import de $filename: $RESPONSE"
  fi
done

echo ""
echo "========================================="
echo "Import terminé!"
echo "========================================="
echo ""
echo "Vérification du statut de l'index..."

# Attendre un peu pour que l'indexation soit terminée
sleep 2

# Afficher les statistiques
curl -s "${MEILI_URL}/indexes/${INDEX_NAME}/stats" | python3 -m json.tool 2>/dev/null || curl -s "${MEILI_URL}/indexes/${INDEX_NAME}/stats"

echo ""
echo "Interface web: ${MEILI_URL}"
echo "Recherche test: curl '${MEILI_URL}/indexes/${INDEX_NAME}/search' --data '{\"q\":\"riz\"}'"

