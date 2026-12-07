# Contributing a recipe

1. Fork this repo.
2. Pick an id for your recipe: lowercase letters, numbers and hyphens only, e.g. `chicken-tikka-masala`.
3. Copy `recipes/spaghetti-carbonara.json` to `recipes/<your-id>.json` and fill it in. Field reference is in `schema/recipe.schema.json`.
   - `unit` must be one of: `tsp, tbsp, cup, g, kg, ml, l, oz, lb, pinch, piece, clove, handful, inch, sprig, bunch, nos` (or `null` if using `qtyText` instead, e.g. "to taste").
   - Use `isHeading: true` entries in `ingredients`/`steps` to add section headings (e.g. "For the sauce").
4. Add a matching entry for your recipe to `recipes/index.json`.
5. (Optional) Add a photo under `images/<your-id>.jpg` and reference it via the `image`/`thumbnail` fields using that relative path.
6. Open a pull request using the PR template. CI will validate your JSON automatically.

## Guidelines

- Only submit recipes you have the rights to share.
- No real personal information beyond what belongs in a recipe (name, source link, notes).
- Keep `notes`/`tweaks` relevant to cooking the recipe.
