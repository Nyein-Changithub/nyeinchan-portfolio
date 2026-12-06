# Developer portrait

`portrait.png` is the owner-supplied `dev-pp.png`, copied unchanged for the hero
and About portrait. Existing image detection and initials-on-error behavior apply.

The profile links directly to `/profile/portrait.png`; replacing that file updates
both Hero and About. If you use a different filename, update `profile.portraitUrl`
in `src/data/portfolio.ts`. Failed loads show initials instead of a broken image.
The previous robot was decorative artwork, not a chatbot or a portrait placeholder;
it is no longer rendered in the hero. Its reusable source remains in the repository.

Use a sharp square crop of your real portrait, ideally 400–800px wide and below
150KB. The site crops it with object-fit: cover. Remove embedded location/private
metadata before publishing. Files here are public; include only approved assets.
The image has explicit dimensions and falls back to initials if loading fails.
