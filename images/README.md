# Bilder

Legg bildene her i WebP-format med disse filnavnene. Siden viser en grå flate der et bilde mangler.

| Fil | Hva | Bredde |
|---|---|---|
| `logo-sportscenteret.webp` | Sportscenteret-logoen (header) | ca. 272 px (vises 44 px høy) |
| `logo-jaktia.webp` | Jaktia Svalbard-logoen (header) | ca. 172 px (vises 44 px høy) |
| `hero-800.webp`, `hero-1600.webp`, `hero-2400.webp` | Bygget med fjellene bak | 800 / 1600 / 2400 px |
| `binoculars-800.webp`, `binoculars-1600.webp` | Kikkert | 800 / 1600 px |
| `outdoors-800.webp`, `outdoors-1600.webp` | Skikjører i snøen | 800 / 1600 px |
| `bicycles-800.webp`, `bicycles-1600.webp` | Elsykkel-display | 800 / 1600 px |
| `polar-bear-800.webp`, `polar-bear-1600.webp` | Isbjørn | 800 / 1600 px |
| `ammo-800.webp`, `ammo-1600.webp` | Magasin og patroner | 800 / 1600 px |
| `skiing-800.webp`, `skiing-1600.webp` | Alpinkjører | 800 / 1600 px |
| `facebook-800.webp` | Et bilde fra Facebook-siden (kvadratisk) | 800 px |
| `map-800.webp` | Skjermbilde av kartet (erstatter Google Maps-iframen) | 800 px |
| `brands/leatherman.webp`, `nocpix.webp`, `helly-hansen.webp`, `alfa.webp`, `black-diamond.webp`, `swarovski-optik.webp`, `brynje.webp` | Merkelogoer | høyde ca. 120 px |
| `brands/brand-7.webp`, `brands/brand-8.webp` | Den blå logoen og skjoldlogoen («1936»). Gi dem riktig navn og alt-tekst i `index.html` | høyde ca. 120 px |

Konvertere et bilde til WebP i to bredder (med ImageMagick):

```bash
magick original.jpg -resize 800x -quality 80 binoculars-800.webp
magick original.jpg -resize 1600x -quality 80 binoculars-1600.webp
```
