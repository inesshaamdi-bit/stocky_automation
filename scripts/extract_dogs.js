const fs = require('fs');
const path = require('path');

const input = path.join(__dirname, '..', 'cypress', 'fixtures', 'dog-breeds.csv');
const output = path.join(__dirname, '..', 'results', 'dog_table.csv');

const text = fs.readFileSync(input, 'utf8');
const lines = text.split(/\r?\n/).filter(Boolean);
if (lines.length === 0) {
  console.error('Fichier vide');
  process.exit(1);
}

const header = 'id,name,description,life_min,life_max,male_weight_min,male_weight_max,female_weight_min,female_weight_max,hypoallergenic';
const out = [header];

for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  const parts = line.split(',');
  if (parts.length < 10) continue;
  const last7 = parts.slice(-7);
  const id = parts[0];
  const name = parts[1];
  const descParts = parts.slice(2, parts.length - 7);
  const description = descParts.join(',').replace(/"/g, '""');
  const quotedDesc = '"' + description + '"';
  const row = [id, name, quotedDesc, ...last7].join(',');
  out.push(row);
}

fs.writeFileSync(output, out.join('\n'));
console.log('Wrote', output);
