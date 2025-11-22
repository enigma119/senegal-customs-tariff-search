const fs = require('fs');

function addIncrementalIds(jsonArray, startNumber) {
  return jsonArray.map((item, index) => ({
    id: startNumber + index,
    ...item
  }));
}

// Get command line arguments
const [,, inputFile, startNumber] = process.argv;

// Check if required arguments are provided
if (!inputFile || !startNumber) {
  console.error('Usage: node addIncrementalIds.js <inputFile.json> <startNumber>');
  process.exit(1);
}

// Read the input JSON file
fs.readFile(inputFile, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  try {
    // Parse the JSON data
    const jsonData = JSON.parse(data);

    // Add incremental IDs
    const jsonWithIds = addIncrementalIds(jsonData, parseInt(startNumber));

    // Create output filename
    const outputFile = inputFile.replace('.json', 'sec2.json');

    // Write the result to a new file
    fs.writeFile(outputFile, JSON.stringify(jsonWithIds, null, 2), (err) => {
      if (err) {
        console.error('Error writing file:', err);
      } else {
        console.log(`File processed successfully. Output saved to ${outputFile}`);
      }
    });
  } catch (error) {
    console.error('Error processing JSON:', error);
  }
});