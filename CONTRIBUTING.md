# Contributing a recipe

From the MenuBook app: open a recipe → **⋮ → Share to Community**. It picks a
unique id for you, opens GitHub with the file pre-filled, and you just submit
the pull request.

By hand:

1. Fork this repo.
2. Pick an id for your recipe: lowercase letters, numbers and hyphens only, e.g. `chicken-tikka-masala`. It must not already exist as `recipes/<id>.json`.
3. Copy `recipes/spaghetti-carbonara.json` to `recipes/<your-id>.json` and fill it in, keeping its `id` field equal to `<your-id>`. Field reference is in `schema/recipe.schema.json`.
   - `unit` must be one of: `tsp, tbsp, cup, g, kg, ml, l, oz, lb, pinch, piece, clove, handful, inch, sprig, bunch, nos` (or `null` if using `qtyText` instead, e.g. "to taste").
   - Use `isHeading: true` entries in `ingredients`/`steps` to add section headings (e.g. "For the sauce").
4. (Optional) Add a photo under `images/<your-id>.jpg` and reference it via the `image` field using that relative path.
5. Open a pull request using the PR template. CI validates your JSON and checks your id doesn't collide with an existing recipe.

`recipes/index.json` is generated automatically from the recipe files after a pull request merges — don't edit it by hand.

## Guidelines

- Only submit recipes you have the rights to share.
- No real personal information beyond what belongs in a recipe (name, source link, notes).
- Keep `notes`/`tweaks` relevant to cooking the recipe.
