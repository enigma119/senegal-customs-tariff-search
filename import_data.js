#!/usr/bin/env node

/**
 * Script pour importer toutes les données du TEC dans Meilisearch
 * Usage: node import_data.js [MEILI_URL] [INDEX_NAME]
 */

const MeiliSearch = require('meilisearch');
const fs = require('fs');
const path = require('path');

// Configuration par défaut
const MEILI_URL = process.argv[2] || 'http://localhost:7700';
const INDEX_NAME = process.argv[3] || 'tec-senegal';

console.log('=========================================');
console.log('Import des données TEC dans Meilisearch');
console.log('=========================================');
console.log(`URL Meilisearch: ${MEILI_URL}`);
console.log(`Nom de l'index: ${INDEX_NAME}`);
console.log();

// Initialiser le client Meilisearch
const client = new MeiliSearch({
  host: MEILI_URL,
});

async function importData() {
  try {
    // Créer l'index
    try {
      await client.createIndex(INDEX_NAME, { primaryKey: 'id' });
      console.log('✓ Index créé avec succès');
    } catch (error) {
      if (error.errorCode === 'index_already_exists') {
        console.log('L\'index existe déjà, on continue...');
      } else {
        throw error;
      }
    }

    const index = client.index(INDEX_NAME);

    console.log();
    console.log('Import des sections...');

    // Lire tous les fichiers JSON du dossier sections
    const sectionsDir = path.join(__dirname, 'sections');
    const files = fs.readdirSync(sectionsDir)
      .filter(file => file.match(/^sec\d+\.json$/))
      .sort((a, b) => {
        const numA = parseInt(a.match(/sec(\d+)/)[1]);
        const numB = parseInt(b.match(/sec(\d+)/)[1]);
        return numA - numB;
      });

    if (files.length === 0) {
      console.log("Aucun fichier JSON trouvé dans le dossier 'sections/'");
      process.exit(1);
    }

    // Importer chaque fichier
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const filePath = path.join(sectionsDir, file);
      console.log(`[${i + 1}/${files.length}] Import de ${file}...`);

      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        await index.addDocuments(data);
        console.log(`  ✓ ${file} importé (${data.length} documents)`);
      } catch (error) {
        console.error(`  ✗ Erreur lors de l'import de ${file}:`, error.message);
      }
    }

    console.log();
    console.log('=========================================');
    console.log('Import terminé!');
    console.log('=========================================');
    console.log();

    // Attendre un peu pour que l'indexation soit terminée
    console.log('Attente de la fin de l\'indexation...');
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Afficher les statistiques
    try {
      const stats = await index.getStats();
      console.log(`Nombre total de documents: ${stats.numberOfDocuments || 'N/A'}`);
      console.log(`Statut: ${stats.status || 'N/A'}`);
    } catch (error) {
      console.log(`Impossible de récupérer les statistiques: ${error.message}`);
    }

    console.log();
    console.log(`Interface web: ${MEILI_URL}`);
    console.log(`Recherche test: curl '${MEILI_URL}/indexes/${INDEX_NAME}/search' --data '{"q":"riz"}'`);
  } catch (error) {
    console.error('Erreur:', error.message);
    process.exit(1);
  }
}

importData();

