# Developer portrait

`portrait.png` is the owner-supplied `dev-pp.png`, copied unchanged for the hero
and About portrait. Existing image detection and initials-on-error behavior apply.

Add an owner-approved image named `portrait.webp` (preferred), `portrait.avif`,
`portrait.jpg`, `portrait.jpeg`, or `portrait.png` here. Vite detects the first
matching filename in that order at startup/build time. Restart Vite and rebuild
or redeploy after adding it. Until then, an NCA initials mark is displayed in the circular hero frame.
The previous robot was decorative artwork, not a chatbot or a portrait placeholder;
it is no longer rendered in the hero. Its reusable source remains in the repository.

Use a sharp square crop of your real portrait, ideally 400–800px wide and below
150KB. The site crops it with object-fit: cover. Remove embedded location/private
metadata before publishing. Files here are public; include only approved assets.
The image has explicit dimensions and falls back to initials if loading fails.
