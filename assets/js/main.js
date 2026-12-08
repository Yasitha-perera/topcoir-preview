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

  // Sticky header: after 20px of scrolling, add .scrolled (solid background,
  // shadow, slightly shorter bar and smaller logo).
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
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

  // Review modal (home page): opens on button click, closes on the close
  // button, clicking the overlay, or Escape.
  var reviewModal = document.getElementById('reviewModal');
  if (reviewModal) {
    var openReview = document.getElementById('openReviewModal');
    var closeReview = document.getElementById('closeReviewModal');
    var openModal = function () { reviewModal.hidden = false; };
    var closeModal = function () { reviewModal.hidden = true; };
    if (openReview) openReview.addEventListener('click', openModal);
    if (closeReview) closeReview.addEventListener('click', closeModal);
    reviewModal.addEventListener('click', function (e) {
      if (e.target === reviewModal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !reviewModal.hidden) closeModal();
    });
  }

  // Product image zoom (solution pages): clicking a [data-zoom] link opens its
  // image full-screen; closes on the button, clicking anywhere, or Escape.
  var zoomLinks = document.querySelectorAll('[data-zoom]');
  if (zoomLinks.length) {
    var overlay = document.createElement('div');
    overlay.className = 'zoom-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = '<button type="button" class="zoom-close" aria-label="Close">&times;</button><img alt="">';
    document.body.appendChild(overlay);
    var zoomImg = overlay.querySelector('img');
    var closeZoom = function () {
      overlay.hidden = true;
      zoomImg.removeAttribute('src');
      document.body.style.overflow = '';
    };
    zoomLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var img = link.querySelector('img');
        zoomImg.src = link.getAttribute('href');
        // No <img> inside (e.g. the brochure button): use the link's aria-label.
        zoomImg.alt = img ? img.alt : (link.getAttribute('aria-label') || '');
        overlay.hidden = false;
        overlay.scrollTop = 0;
        document.body.style.overflow = 'hidden';
      });
    });
    overlay.addEventListener('click', closeZoom);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) closeZoom();
    });
  }
})();
