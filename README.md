# Tarif Extérieur Commun (TEC) du Sénégal - Meilisearch

Ce projet contient les données du **Tarif Extérieur Commun (TEC)** de la CEDEAO pour le Sénégal, formatées en JSON et indexées dans [Meilisearch](https://www.meilisearch.com/) pour permettre une recherche rapide et efficace.

## 📋 Description

Les données proviennent du site officiel de la Direction Générale des Douanes du Sénégal : [https://www.douanes.sn/ndn723/](https://www.douanes.sn/ndn723/)

Le TEC (Tarif Extérieur Commun) est un système de classification des marchandises utilisé par les pays de la CEDEAO pour l'application des droits de douane et taxes. Ce projet organise ces données en **21 sections** couvrant l'ensemble des produits commercialisables.

### Sections disponibles

1. **SECTION I** : Animaux vivants et produits du règne animal
2. **SECTION II** : Produits du règne végétal
3. **SECTION III** : Graisses et huiles animales ou végétales; produits de leur dissociation; graisses alimentaires élaborées; cires d'origine animale ou végétale
4. **SECTION IV** : Produits des industries alimentaires; boissons, liquides alcooliques et vinaigres; tabacs et succédanés de tabac fabriqués
5. **SECTION V** : Produits minéraux
6. **SECTION VI** : Produits des industries chimiques ou des industries connexes
7. **SECTION VII** : Matières plastiques et ouvrages en ces matières; caoutchouc et ouvrages en caoutchouc
8. **SECTION VIII** : Peaux, cuirs, pelleteries et ouvrages en ces matières; articles de bourrellerie ou de sellerie; articles de voyage, sacs à main et contenants similaires; ouvrages en boyaux
9. **SECTION IX** : Bois, charbon de bois et ouvrages en bois; liège et ouvrages en liège; ouvrages de sparterie ou de vannerie
10. **SECTION X** : Pâtes de bois ou d'autres matières fibreuses cellulosiques; papier ou carton à recycler (déchets et rebuts); papier et ses applications
11. **SECTION XI** : Matières textiles et ouvrages en ces matières
12. **SECTION XII** : Chaussures, coiffures, parapluies, parasols, cannes, fouets, cravaches et leurs parties; plumes apprêtées et articles en plumes; fleurs artificielles; ouvrages en cheveux
13. **SECTION XIII** : Ouvrages en pierres, plâtre, ciment, amiante, mica ou matières analogues; produits céramiques; verre et ouvrages en verre
14. **SECTION XIV** : Perles fines ou de culture, pierres gemmes ou similaires, métaux précieux, plaqués ou doublés de métaux précieux et ouvrages en ces matières; bijouterie de fantaisie; monnaies
15. **SECTION XVII** : Matériel de transport
16. **SECTION XVIII** : Instruments et appareils d'optique, de photographie ou de cinématographie, de mesure, de contrôle ou de précision; instruments et appareils médico-chirurgicaux; horlogerie; instruments de musique; parties et accessoires de ces instruments ou appareils
17. **SECTION XIX** : Armes, munitions et leurs parties et accessoires
18. **SECTION XX** : Marchandises et produits divers
19. **SECTION XXI** : Objets d'art, de collection ou d'antiquité

*(Note : Les sections XV et XVI ne sont pas présentes dans les données)*

## 📁 Structure du projet

```
meilisearch/
├── sections/           # Données JSON formatées par section
│   ├── sec1.json
│   ├── sec2.json
│   └── ...
├── inputs/            # Données intermédiaires (JSON et CSV)
├── meili_data/        # Données persistantes de Meilisearch
├── meilisearch.yml    # Configuration Docker Compose pour développement
├── meilisearch-traefik.yml  # Configuration Docker Compose pour production
├── addIncrementalIds.js  # Script pour ajouter des IDs incrémentaux
└── README.md          # Ce fichier
```

## ⚡ Démarrage rapide

1. **Lancer Meilisearch :**
   ```bash
   docker-compose -f meilisearch.yml up -d
   ```

2. **Importer les données** (choisissez une méthode) :
   
   **Option A - Script Bash :**
   ```bash
   ./import_data.sh
   ```
   
   **Option B - Script Python :**
   ```bash
   pip install -r requirements.txt
   python import_data.py
   ```
   
   **Option C - Script Node.js :**
   ```bash
   npm install
   node import_data.js
   ```

3. **Tester la recherche :**
   ```bash
   curl 'http://localhost:7700/indexes/tec-senegal/search' \
     --data '{"q":"riz"}'
   ```

4. **Accéder à l'interface web :**
   Ouvrez votre navigateur sur : `http://localhost:7700`

## 🔧 Prérequis

- [Docker](https://www.docker.com/get-started) et Docker Compose
- [Node.js](https://nodejs.org/) (optionnel, pour les scripts JavaScript)
- [Python 3](https://www.python.org/) (optionnel, pour les scripts Python)

### Installation des dépendances

**Pour les scripts Python :**
```bash
pip install -r requirements.txt
```

**Pour les scripts Node.js :**
```bash
npm install
```

## 🚀 Installation et configuration

### 1. Lancer Meilisearch avec Docker Compose

#### Développement local

```bash
docker-compose -f meilisearch.yml up -d
```

Meilisearch sera accessible sur : `http://localhost:7700`

#### Production avec Traefik

Modifiez le fichier `meilisearch-traefik.yml` selon vos besoins :

```bash
docker-compose -f meilisearch-traefik.yml up -d
```

### 2. Vérifier que Meilisearch fonctionne

Ouvrez votre navigateur et allez sur :
- Interface web : `http://localhost:7700`
- Documentation API : `http://localhost:7700/docs`

## 📊 Format des données

Chaque enregistrement dans les fichiers JSON contient les informations suivantes :

```json
{
  "id": 1,
  "section_name": "ANIMAUX VIVANTS ET PRODUITS DU REGNE ANIMAL",
  "chapter_name": "Animaux vivants",
  "chapter_number": "01",
  "designation_position": "01.01",
  "designation_name": "Chevaux, ânes, mulets et bardots, vivants",
  "product_groupname": "Chevaux",
  "product_hscode": "0101.21.00.00",
  "product_name": "Reproducteurs de race pure",
  "u.s": "u",
  "d.d": "5",
  "r.s": "1",
  "p.c.i": "1,5"
}
```

### Champs expliqués

- **id** : Identifiant unique du produit
- **section_name** : Nom de la section du TEC
- **chapter_name** : Nom du chapitre
- **chapter_number** : Numéro du chapitre
- **designation_position** : Position de la désignation
- **designation_name** : Nom de la désignation
- **product_groupname** : Nom du groupe de produits
- **product_hscode** : Code HS (Harmonized System) du produit
- **product_name** : Nom du produit
- **u.s** : Unité statistique
- **d.d** : Droit de douane (%)
- **r.s** : Redevance statistique (%)
- **p.c.i** : Précompte à l'importation (%)

## 🔍 Importation des données dans Meilisearch

### Méthode 1 : Utilisation de l'API Meilisearch (recommandé)

#### Créer un index

```bash
curl -X POST 'http://localhost:7700/indexes' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "uid": "tec-senegal",
    "primaryKey": "id"
  }'
```

#### Importer les données d'une section

```bash
curl -X POST 'http://localhost:7700/indexes/tec-senegal/documents' \
  -H 'Content-Type: application/json' \
  --data-binary @sections/sec1.json
```

#### Importer toutes les sections

Vous pouvez utiliser le script suivant pour importer toutes les sections automatiquement :

```bash
#!/bin/bash
INDEX_NAME="tec-senegal"
MEILI_URL="http://localhost:7700"

# Créer l'index
curl -X POST "${MEILI_URL}/indexes" \
  -H 'Content-Type: application/json' \
  --data-binary "{
    \"uid\": \"${INDEX_NAME}\",
    \"primaryKey\": \"id\"
  }"

# Importer toutes les sections
for file in sections/sec*.json; do
  echo "Importing $file..."
  curl -X POST "${MEILI_URL}/indexes/${INDEX_NAME}/documents" \
    -H 'Content-Type: application/json' \
    --data-binary @"$file"
done

echo "Import completed!"
```

### Méthode 2 : Utilisation du script Python (recommandé)

Un script `import_data.py` est fourni dans le projet :

```bash
# Installer les dépendances
pip install -r requirements.txt

# Exécuter le script
python import_data.py
```

Vous pouvez également spécifier l'URL et le nom de l'index :
```bash
python import_data.py http://localhost:7700 tec-senegal
```

### Méthode 3 : Utilisation du script JavaScript/Node.js

Un script `import_data.js` est fourni dans le projet :

```bash
# Installer les dépendances
npm install

# Exécuter le script
node import_data.js
# ou
npm run import
```

Vous pouvez également spécifier l'URL et le nom de l'index :
```bash
node import_data.js http://localhost:7700 tec-senegal
```

### Méthode 4 : Utilisation du script Bash

Un script `import_data.sh` est également fourni :

```bash
# Rendre le script exécutable (si ce n'est pas déjà fait)
chmod +x import_data.sh

# Exécuter le script
./import_data.sh
```

Vous pouvez également spécifier l'URL et le nom de l'index :
```bash
./import_data.sh http://localhost:7700 tec-senegal
```

## 🔎 Utilisation de l'API Meilisearch

### Recherche basique

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{"q": "riz"}'
```

### Recherche avec filtres

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{
    "q": "véhicule",
    "filter": ["section_name=\"MATERIEL DE TRANSPORT\""]
  }'
```

### Recherche par code HS

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{
    "q": "0101.21.00.00"
  }'
```

### Configuration de la recherche (facettes, filtres, etc.)

```bash
curl -X PATCH 'http://localhost:7700/indexes/tec-senegal/settings' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "searchableAttributes": [
      "product_name",
      "product_hscode",
      "designation_name",
      "product_groupname"
    ],
    "filterableAttributes": [
      "section_name",
      "chapter_number",
      "d.d",
      "r.s",
      "p.c.i"
    ],
    "sortableAttributes": [
      "product_hscode",
      "d.d"
    ]
  }'
```

## 📖 Exemples d'utilisation

### Rechercher des produits de riz

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{"q": "riz"}'
```

### Trouver tous les produits d'une section

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{
    "q": "",
    "filter": ["section_name=\"PRODUITS DU REGNE VEGETAL\""],
    "limit": 100
  }'
```

### Rechercher par taux de droit de douane

```bash
curl 'http://localhost:7700/indexes/tec-senegal/search' \
  --data '{
    "q": "",
    "filter": ["d.d >= 10"],
    "limit": 50
  }'
```

## 🛠️ Scripts utilitaires

### addIncrementalIds.js

Ce script ajoute des IDs incrémentaux aux données JSON :

```bash
node addIncrementalIds.js <inputFile.json> <startNumber>
```

Exemple :
```bash
node addIncrementalIds.js sections/sec1.json 1
```

### json2csv.py

Convertit les fichiers JSON en CSV :

```bash
cd inputs
python json2csv.py
```

## 📝 Notes importantes

- **Clé primaire** : L'index utilise `id` comme clé primaire. Assurez-vous que les IDs sont uniques.
- **Indexation** : Après l'importation, Meilisearch indexe automatiquement les données. Vous pouvez vérifier le statut avec :

```bash
curl 'http://localhost:7700/indexes/tec-senegal/stats'
```

- **Mise à jour des données** : Pour mettre à jour un document, utilisez `add_documents` avec le même ID. Meilisearch remplacera automatiquement le document existant.

## 🌐 Interface web

Meilisearch fournit une interface web intégrée accessible sur `http://localhost:7700`. Vous pouvez :
- Tester les recherches
- Configurer les index
- Voir les statistiques
- Gérer les documents

## 📚 Ressources

- [Documentation Meilisearch](https://docs.meilisearch.com/)
- [API Reference](https://docs.meilisearch.com/reference/api/)
- [Site de la Douane Sénégalaise](https://www.douanes.sn/)
- [TEC CEDEAO](https://www.douanes.sn/ndn723/)

## 🤝 Contribution

Ce projet est destiné à faciliter l'accès aux données du TEC du Sénégal. N'hésitez pas à contribuer en améliorant la documentation ou en ajoutant de nouvelles fonctionnalités.

## 📄 Licence

Les données proviennent du site officiel de la Direction Générale des Douanes du Sénégal. Vérifiez les conditions d'utilisation sur leur site web.

---

**Note** : Assurez-vous de respecter les conditions d'utilisation des données officielles lors de l'utilisation de ce projet.

