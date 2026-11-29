// Pethikada — renders a tag-filterable artwork grid into #gallery-grid.
// Expects a global PAGE_CATEGORY ("drawing" or "store") set by the page.

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("gallery-grid");
  var filterBar = document.getElementById("tag-filter");
  if (!grid) return;

  var items = ARTWORKS.filter(function (a) { return a.category === PAGE_CATEGORY; });
  var tags = allTags(items);
  var activeTag = null;

  function cardHtml(a) {
    var metaRight = a.forSale
      ? "£" + a.price
      : a.medium.split(" on ")[0] + ", " + a.year;
    return (
      '<a class="gallery-item" href="piece.html?id=' + a.id + '">' +
        '<div class="frame"><img src="' + picsumUrl(a.images[0], 600, 750) + '" alt="' + a.title + '"></div>' +
        '<div class="caption"><span class="title">' + a.title + '</span><span class="meta">' + metaRight + '</span></div>' +
      '</a>'
    );
  }

  function render() {
    var visible = activeTag
      ? items.filter(function (a) { return a.tags.indexOf(activeTag) !== -1; })
      : items;
    grid.innerHTML = visible.map(cardHtml).join("");
  }

  function renderFilters() {
    if (!filterBar) return;
    var buttons = ['<button type="button" class="tag-btn' + (!activeTag ? " active" : "") + '" data-tag="">All</button>'];
    tags.forEach(function (t) {
      buttons.push('<button type="button" class="tag-btn' + (activeTag === t ? " active" : "") + '" data-tag="' + t + '">' + t + '</button>');
    });
    filterBar.innerHTML = buttons.join("");

    filterBar.querySelectorAll(".tag-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tag = btn.dataset.tag;
        activeTag = tag === "" ? null : (activeTag === tag ? null : tag);
        renderFilters();
        render();
      });
    });
  }

  renderFilters();
  render();
});
