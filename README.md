# MenuBook Recipes

Community recipe data for [MenuBook](https://github.com/techie-sp). Anyone can submit a recipe by opening a pull request — see [CONTRIBUTING.md](CONTRIBUTING.md).

The MenuBook app fetches `recipes/index.json` (a lightweight list) for browsing/searching, and fetches an individual `recipes/<id>.json` file only when a recipe is opened.

## Structure

```
recipes/
  index.json              # lightweight index: id, name, category, cuisine, tags, thumbnail, file
  <recipe-id>.json        # full recipe: ingredients, steps, etc.
images/
  <recipe-id>.jpg         # optional recipe photos, referenced by relative path
schema/
  recipe.schema.json      # JSON Schema for a single recipe file
  index.schema.json       # JSON Schema for index.json
```

See `recipes/spaghetti-carbonara.json` and its entry in `recipes/index.json` for a worked example.

## Validation

Every pull request is checked by CI against the JSON Schemas in `schema/`, and checked to confirm every recipe file has a matching entry in `index.json`.
