(function () {
  const cfg = window.STORE_CONFIG;
  if (!cfg) return;

  let selectedFormat = (cfg.formats && cfg.formats[0] && cfg.formats[0].id) || "PDF";

  function buildCheckoutUrl(baseUrl) {
    if (!baseUrl || baseUrl.startsWith("#")) return baseUrl;
    const sep = baseUrl.includes("?") ? "&" : "?";
    const note = encodeURIComponent(`Preferred Format: ${selectedFormat}`);
    const attr = encodeURIComponent(selectedFormat);
    return `${baseUrl}${sep}attributes[Digital+Format]=${attr}&note=${note}`;
  }

  // 1. Announcement Bar
  const bar = document.getElementById("announcement-bar");
  if (cfg.announcement && cfg.announcement.enabled) {
    document.getElementById("announcement-text").textContent = cfg.announcement.text;
    const cta = document.getElementById("announcement-cta");
    cta.textContent = cfg.announcement.ctaLabel;
    cta.href = cfg.announcement.ctaHref;
  } else if (bar) {
    bar.hidden = true;
  }

  // 2. Digital Format Selector (PDF / EPUB / Both)
  const formatPills = document.getElementById("format-pills");
  if (formatPills && cfg.formats) {
    cfg.formats.forEach((fmt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "format-pill" + (idx === 0 ? " active" : "");
      btn.textContent = fmt.label;
      btn.addEventListener("click", () => {
        selectedFormat = fmt.id;
        formatPills.querySelectorAll(".format-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        refreshAllCheckoutLinks();
      });
      formatPills.appendChild(btn);
    });
  }

  // 3. 5-eBook Bundle Card
  const bundle = cfg.bundleDeal;
  document.getElementById("bundle-badge").textContent = bundle.badge;
  document.getElementById("bundle-title").textContent = bundle.title;
  document.getElementById("bundle-subtitle").textContent = bundle.subtitle;
  document.getElementById("bundle-price").textContent = `$${bundle.price}`;
  document.getElementById("bundle-original").textContent = `$${bundle.originalPrice}`;

  const bundleCovers = document.getElementById("bundle-covers");
  const checklist = document.getElementById("bundle-checklist");
  cfg.ebooks.forEach((book) => {
    if (bundleCovers && book.image) {
      const wrap = document.createElement("div");
      wrap.className = "bundle-cover-thumb";
      wrap.innerHTML = `<img src="${book.image}" alt="${book.shortTitle || book.title}" loading="lazy" />`;
      bundleCovers.appendChild(wrap);
    }
    const li = document.createElement("li");
    li.textContent = `${book.shortTitle || book.title} — ${book.pages}`;
    checklist.appendChild(li);
  });

  const bundleCta = document.getElementById("bundle-cta");
  bundleCta.textContent = bundle.ctaLabel;
  attachCheckoutHandler(bundleCta, () => `Selected: ${bundle.title} ($${bundle.price}) — Format: ${selectedFormat}`);

  // 4. BOGO Card & Visual Pair Preview
  const bogo = cfg.bogoDeal;
  document.getElementById("bogo-badge").textContent = bogo.badge;
  document.getElementById("bogo-title").textContent = bogo.title;
  document.getElementById("bogo-subtitle").textContent = bogo.subtitle;
  document.getElementById("bogo-price").textContent = `$${bogo.price}`;
  document.getElementById("bogo-original").textContent = `$${bogo.originalPrice}`;

  const select1 = document.getElementById("bogo-book-1");
  const select2 = document.getElementById("bogo-book-2");
  const summary = document.getElementById("bogo-summary");
  const bogoImg1 = document.getElementById("bogo-img-1");
  const bogoImg2 = document.getElementById("bogo-img-2");
  const bogoName1 = document.getElementById("bogo-name-1");
  const bogoName2 = document.getElementById("bogo-name-2");
  const bogoCta = document.getElementById("bogo-cta");

  cfg.ebooks.forEach((book, idx) => {
    const label = `${book.number}. ${book.shortTitle || book.title}`;
    select1.add(new Option(label, book.id));
    select2.add(new Option(label, book.id));
    if (idx === 0) select1.value = book.id;
    if (idx === 1) select2.value = book.id;
  });

  function updateBogoPreview() {
    const b1 = cfg.ebooks.find((b) => b.id === select1.value);
    const b2 = cfg.ebooks.find((b) => b.id === select2.value);
    const paidPrice = Math.max(b1.price, b2.price).toFixed(2);

    if (bogoImg1) {
      bogoImg1.src = b1.image;
      bogoImg1.alt = b1.title;
    }
    if (bogoImg2) {
      bogoImg2.src = b2.image;
      bogoImg2.alt = b2.title;
    }
    if (bogoName1) bogoName1.textContent = b1.shortTitle || b1.title;
    if (bogoName2) bogoName2.textContent = b2.shortTitle || b2.title;

    summary.textContent = `Selected: "${b1.shortTitle || b1.title}" + FREE "${b2.shortTitle || b2.title}" (${selectedFormat}) — Total: $${paidPrice}`;

    if (cfg.shopifyDomain && b1.variantId && b2.variantId) {
      const cartItems = b1.variantId === b2.variantId
        ? `${b1.variantId}:2`
        : `${b1.variantId}:1,${b2.variantId}:1`;
      const code = cfg.bogoDeal.discountCode || "BOGO";
      bogoCta.href = buildCheckoutUrl(`https://${cfg.shopifyDomain}/cart/${cartItems}?discount=${encodeURIComponent(code)}`);
    }
  }

  select1.addEventListener("change", updateBogoPreview);
  select2.addEventListener("change", updateBogoPreview);

  bogoCta.textContent = bogo.ctaLabel;
  attachCheckoutHandler(bogoCta, () => summary.textContent);

  // 5. Individual eBooks Grid with Cover Images
  const grid = document.getElementById("ebooks-grid");
  const ebookLinks = [];
  cfg.ebooks.forEach((book) => {
    const card = document.createElement("article");
    card.className = "ebook-card";
    card.innerHTML = `
      <div>
        <div class="ebook-cover-wrap">
          <img src="${book.image}" alt="${book.title}" loading="lazy" />
        </div>
        <span class="ebook-num">GUIDE ${book.number}</span>
        <h3>${book.title}</h3>
        <p class="ebook-tagline">${book.tagline}</p>
        <p class="ebook-meta">${book.pages}</p>
      </div>
      <div class="ebook-footer">
        <span class="ebook-price">$${book.price.toFixed(2)}</span>
        <a href="${buildCheckoutUrl(book.checkoutUrl)}" class="btn btn-secondary btn-sm">Checkout</a>
      </div>
    `;
    const link = card.querySelector("a");
    ebookLinks.push({ link, book });
    attachCheckoutHandler(link, () => `Selected: ${book.title} ($${book.price}) — Format: ${selectedFormat}`);
    grid.appendChild(card);
  });

  function refreshAllCheckoutLinks() {
    bundleCta.href = buildCheckoutUrl(bundle.checkoutUrl);
    updateBogoPreview();
    ebookLinks.forEach(({ link, book }) => {
      link.href = buildCheckoutUrl(book.checkoutUrl);
    });
  }

  refreshAllCheckoutLinks();

  // 6. Footer Year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 7. Modal fallback for placeholder links
  const modal = document.getElementById("demo-modal");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close-btn");
  const backdrop = document.getElementById("modal-close-backdrop");

  function attachCheckoutHandler(el, getText) {
    el.addEventListener("click", function (e) {
      const href = el.getAttribute("href") || "";
      if (href.startsWith("#checkout")) {
        e.preventDefault();
        modalBody.textContent = getText();
        modal.hidden = false;
      }
    });
  }

  if (modal && closeBtn && backdrop) {
    const closeModal = () => { modal.hidden = true; };
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
  }
})();
