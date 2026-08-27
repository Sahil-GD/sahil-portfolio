import vatoShopCover from '../assets/projects/vato-shop/Vato.png'
import namasteCafeCover from '../assets/projects/namaste-cafe/01-poster-bigbites.jpg'

// Each image entry is { src, fit }.
// fit: 'cover'   -> full-bleed ad compositions, crops to fill the frame
// fit: 'contain' -> logos / marks with negative space, never cropped or stretched
const img = (src, fit = 'cover') => ({ src, fit })

// `ratio` is the cover image's true width/height, applied as CSS aspect-ratio
// on the grid tile so `cover` never has to crop — the box shape already
// matches the artwork's real proportions.
//
// NOTE: this list is mid-rebuild. Nordvale Magnesium (product photography /
// e-commerce) and Streetwear Drop Campaign (fashion advertising) are queued
// to join once their real image files are saved into
// src/assets/projects/nordvale-magnesium/ and src/assets/projects/streetwear-drop/ —
// no placeholders used in the meantime, per project rules.
export const projects = [
  {
    slug: 'vato-shop',
    name: 'Vato Shop',
    category: 'Fashion & Brand Identity',
    gridSpan: 7,
    ratio: '1 / 1',
    cover: img(vatoShopCover),
    images: [img(vatoShopCover)],
  },
  {
    slug: 'namaste-cafe',
    name: 'Namaste Cafe',
    category: 'Restaurant Branding & Advertising',
    gridSpan: 5,
    ratio: '921 / 1152',
    cover: img(namasteCafeCover),
    images: [img(namasteCafeCover)],
  },
]
