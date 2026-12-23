# Artwork License

All artwork in `assets/` is original artwork for the theme.

The artwork is distributed with the plugin under the MIT License (see `../LICENSE`).
Commercial use, copying, modification, and redistribution are permitted under the MIT terms.

## If you change the art

Files are loaded as images, so no build is needed. After replacing an SVG under the same
name, increase `ART_VERSION` in `client.js`: the browser caches assets, and without a new
version in the URL the page may show the old image.
