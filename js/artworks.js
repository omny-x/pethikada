// Pethikada — shared artwork data (placeholder content; replace with real pieces/images later)

var ARTWORKS = [
  {
    id: "d1", title: "Untitled No. 1", category: "drawing",
    medium: "Graphite on paper", dimensions: "30 × 40cm", year: 2026,
    tags: ["Graphite", "Portrait"],
    images: [10, 11, 12],
    description: "A study in graphite exploring quiet gesture and the weight of a held pose. Placeholder description — replace with real notes on this piece.",
    forSale: false
  },
  {
    id: "d2", title: "Untitled No. 2", category: "drawing",
    medium: "Charcoal on paper", dimensions: "25 × 35cm", year: 2026,
    tags: ["Charcoal", "Landscape"],
    images: [20, 21, 22],
    description: "Charcoal study of an open horizon, built up in layers of smudge and erasure. Placeholder description.",
    forSale: false
  },
  {
    id: "d3", title: "Untitled No. 3", category: "drawing",
    medium: "Ink on paper", dimensions: "28 × 38cm", year: 2026,
    tags: ["Ink", "Still Life"],
    images: [30, 31, 32],
    description: "A small still life rendered in loose ink line work. Placeholder description.",
    forSale: false
  },
  {
    id: "d4", title: "Untitled No. 4", category: "drawing",
    medium: "Graphite on paper", dimensions: "30 × 42cm", year: 2025,
    tags: ["Graphite", "Abstract"],
    images: [40, 41, 42],
    description: "An abstract arrangement of form and negative space in soft graphite. Placeholder description.",
    forSale: false
  },
  {
    id: "d5", title: "Untitled No. 5", category: "drawing",
    medium: "Charcoal on paper", dimensions: "26 × 36cm", year: 2025,
    tags: ["Charcoal", "Portrait"],
    images: [50, 51, 52],
    description: "A charcoal portrait study focused on light across the face. Placeholder description.",
    forSale: false
  },
  {
    id: "d6", title: "Untitled No. 6", category: "drawing",
    medium: "Ink on paper", dimensions: "30 × 40cm", year: 2025,
    tags: ["Ink", "Landscape"],
    images: [60, 61, 62],
    description: "Ink landscape sketched quickly, favouring gesture over detail. Placeholder description.",
    forSale: false
  },
  {
    id: "d7", title: "Untitled No. 7", category: "drawing",
    medium: "Graphite on paper", dimensions: "24 × 32cm", year: 2025,
    tags: ["Graphite", "Still Life"],
    images: [70, 71, 72],
    description: "Still life study in graphite, built from careful tonal layering. Placeholder description.",
    forSale: false
  },
  {
    id: "d8", title: "Untitled No. 8", category: "drawing",
    medium: "Charcoal on paper", dimensions: "30 × 40cm", year: 2024,
    tags: ["Charcoal", "Abstract"],
    images: [80, 81, 82],
    description: "Abstract charcoal piece exploring texture and mark-making. Placeholder description.",
    forSale: false
  },
  {
    id: "d9", title: "Untitled No. 9", category: "drawing",
    medium: "Ink on paper", dimensions: "27 × 37cm", year: 2024,
    tags: ["Ink", "Portrait"],
    images: [90, 91, 92],
    description: "Portrait sketched in ink, loose and quick. Placeholder description.",
    forSale: false
  },
  {
    id: "s1", title: "Drifting", category: "store",
    medium: "Graphite on paper", dimensions: "30 × 40cm", year: 2026,
    tags: ["Graphite", "Landscape"],
    images: [25, 26, 27],
    description: "An original graphite landscape, framed and ready to hang. Placeholder description.",
    forSale: true, price: 320
  },
  {
    id: "s2", title: "Quiet Hour", category: "store",
    medium: "Charcoal on paper", dimensions: "25 × 35cm", year: 2025,
    tags: ["Charcoal", "Portrait"],
    images: [36, 37, 38],
    description: "A quiet charcoal portrait study, original and one of a kind. Placeholder description.",
    forSale: true, price: 280
  },
  {
    id: "s3", title: "Fold", category: "store",
    medium: "Ink on paper", dimensions: "30 × 42cm", year: 2025,
    tags: ["Ink", "Abstract"],
    images: [47, 48, 49],
    description: "An original abstract ink piece exploring folded form. Placeholder description.",
    forSale: true, price: 350
  },
  {
    id: "s4", title: "Low Light", category: "store",
    medium: "Graphite on paper", dimensions: "28 × 38cm", year: 2024,
    tags: ["Graphite", "Still Life"],
    images: [58, 59, 65],
    description: "A graphite still life rendered in low, even light. Placeholder description.",
    forSale: true, price: 310
  }
];

function getArtworkById(id) {
  for (var i = 0; i < ARTWORKS.length; i++) {
    if (ARTWORKS[i].id === id) return ARTWORKS[i];
  }
  return null;
}

function allTags(list) {
  var set = {};
  list.forEach(function (a) {
    a.tags.forEach(function (t) { set[t] = true; });
  });
  return Object.keys(set).sort();
}

function picsumUrl(id, w, h) {
  return "https://picsum.photos/id/" + id + "/" + w + "/" + h;
}
