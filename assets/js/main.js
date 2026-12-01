/* TopCoir — small UI behaviours */
(function () {
  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var links  = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }

  // Blog category filter chips: filters the article grid by data-cat.
  var blogFilterRow = document.querySelector('[data-blog-filter]');
  if (blogFilterRow) {
    var blogChips = blogFilterRow.querySelectorAll('.chip');
    var articleCards = document.querySelectorAll('.article-grid .article-card');
    var emptyMsg = document.querySelector('[data-blog-empty]');
    blogChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        blogChips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var cat = chip.getAttribute('data-cat');
        var visible = 0;
        articleCards.forEach(function (card) {
          var match = (cat === 'all' || card.getAttribute('data-cat') === cat);
          card.style.display = match ? '' : 'none';
          if (match) visible++;
        });
        if (emptyMsg) emptyMsg.hidden = visible !== 0;
      });
    });
  }
})();
