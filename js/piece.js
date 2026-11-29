document.addEventListener("DOMContentLoaded", function () {
  var id = new URLSearchParams(window.location.search).get("id");
  var piece = getArtworkById(id);

  if (!piece) {
    document.querySelector(".piece-detail").innerHTML = "<p>Piece not found.</p>";
    return;
  }

  var backLink = document.getElementById("back-link");
  var backHref = piece.category === "store" ? "store.html" : "index.html";
  backLink.href = backHref;
  backLink.textContent = "← Back to " + (piece.category === "store" ? "Store" : "Art");
  document.getElementById(piece.category === "store" ? "nav-store" : "nav-drawings").classList.add("active");

  document.title = piece.title + " — Pethikada";

  var mainImg = document.getElementById("piece-main-image");
  mainImg.src = picsumUrl(piece.images[0], 1200, 1500);
  mainImg.alt = piece.title;

  var thumbs = document.getElementById("piece-thumbs");
  thumbs.innerHTML = piece.images.map(function (imgId, i) {
    return '<div class="piece-thumb' + (i === 0 ? " active" : "") + '" data-full="' + picsumUrl(imgId, 1200, 1500) + '">' +
      '<img src="' + picsumUrl(imgId, 240, 300) + '" alt="' + piece.title + ' view ' + (i + 1) + '">' +
    '</div>';
  }).join("");

  thumbs.querySelectorAll(".piece-thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      thumbs.querySelectorAll(".piece-thumb").forEach(function (t) { t.classList.remove("active"); });
      thumb.classList.add("active");
      mainImg.src = thumb.dataset.full;
    });
  });

  document.getElementById("piece-title").textContent = piece.title;

  document.getElementById("piece-tags").innerHTML = piece.tags.map(function (t) {
    return '<span class="tag-chip">' + t + '</span>';
  }).join("");

  document.getElementById("piece-meta").innerHTML =
    '<li>' + piece.medium + '</li>' +
    '<li>' + piece.dimensions + '</li>' +
    '<li>' + piece.year + '</li>';

  document.getElementById("piece-description").textContent = piece.description;

  var purchase = document.getElementById("piece-purchase");
  if (piece.forSale) {
    purchase.innerHTML =
      '<div class="price">£' + piece.price + '</div>' +
      '<a class="inquire-btn" href=\'mailto:hello@pethikada.com?subject=Inquiry about "' + piece.title + '"\'>Inquire</a>';
  }

  var related = ARTWORKS.filter(function (a) {
    return a.id !== piece.id && a.tags.some(function (t) { return piece.tags.indexOf(t) !== -1; });
  }).slice(0, 4);

  if (related.length < 4) {
    ARTWORKS.filter(function (a) {
      return a.id !== piece.id && related.indexOf(a) === -1;
    }).forEach(function (a) {
      if (related.length < 4) related.push(a);
    });
  }

  document.getElementById("related-grid").innerHTML = related.map(function (a) {
    var metaRight = a.forSale ? "£" + a.price : a.medium.split(" on ")[0] + ", " + a.year;
    return (
      '<a class="gallery-item" href="piece.html?id=' + a.id + '">' +
        '<div class="frame"><img src="' + picsumUrl(a.images[0], 600, 750) + '" alt="' + a.title + '"></div>' +
        '<div class="caption"><span class="title">' + a.title + '</span><span class="meta">' + metaRight + '</span></div>' +
      '</a>'
    );
  }).join("");
});
