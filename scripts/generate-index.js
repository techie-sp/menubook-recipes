#!/usr/bin/env node
// Regenerates recipes/index.json from every recipes/*.json file.
const fs = require('fs');
const path = require('path');

const RECIPES_DIR = path.join(__dirname, '..', 'recipes');
const INDEX_PATH = path.join(RECIPES_DIR, 'index.json');

const files = fs
  .readdirSync(RECIPES_DIR)
  .filter(f => f.endsWith('.json') && f !== 'index.json')
  .sort();

const index = files.map(file => {
  const recipe = JSON.parse(fs.readFileSync(path.join(RECIPES_DIR, file), 'utf8'));
  return {
    id: recipe.id,
    name: recipe.name,
    category: recipe.category ?? null,
    cuisine: recipe.cuisine ?? null,
    tags: recipe.tags ?? [],
    thumbnail: recipe.image ?? null,
    file: `recipes/${file}`,
  };
});

fs.writeFileSync(INDEX_PATH, `${JSON.stringify(index, null, 2)}\n`);
console.log(`Wrote ${index.length} entries to recipes/index.json`);
