(function () {
  const cfg = window.STORE_CONFIG;
  if (!cfg) return;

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

  // 2. 5-eBook Bundle Card
  const bundle = cfg.bundleDeal;
  document.getElementById("bundle-badge").textContent = bundle.badge;
  document.getElementById("bundle-title").textContent = bundle.title;
  document.getElementById("bundle-subtitle").textContent = bundle.subtitle;
  document.getElementById("bundle-price").textContent = `$${bundle.price}`;
  document.getElementById("bundle-original").textContent = `$${bundle.originalPrice}`;

  const checklist = document.getElementById("bundle-checklist");
  cfg.ebooks.forEach((book) => {
    const li = document.createElement("li");
    li.textContent = `${book.title} (${book.pages})`;
    checklist.appendChild(li);
  });

  const bundleCta = document.getElementById("bundle-cta");
  bundleCta.textContent = bundle.ctaLabel;
  bundleCta.href = bundle.checkoutUrl;
  attachCheckoutHandler(bundleCta, () => `Selected: ${bundle.title} ($${bundle.price})`);

  // 3. BOGO Card & Interactive Selector
  const bogo = cfg.bogoDeal;
  document.getElementById("bogo-badge").textContent = bogo.badge;
  document.getElementById("bogo-title").textContent = bogo.title;
  document.getElementById("bogo-subtitle").textContent = bogo.subtitle;
  document.getElementById("bogo-price").textContent = `$${bogo.price}`;
  document.getElementById("bogo-original").textContent = `$${bogo.originalPrice}`;

  const select1 = document.getElementById("bogo-book-1");
  const select2 = document.getElementById("bogo-book-2");
  const summary = document.getElementById("bogo-summary");

  cfg.ebooks.forEach((book, idx) => {
    const opt1 = new Option(`${book.number}. ${book.title}`, book.id);
    const opt2 = new Option(`${book.number}. ${book.title}`, book.id);
    select1.add(opt1);
    select2.add(opt2);
    if (idx === 0) select1.value = book.id;
    if (idx === 1) select2.value = book.id;
  });

  const bogoCta = document.getElementById("bogo-cta");

  function updateBogoSummary() {
    const b1 = cfg.ebooks.find((b) => b.id === select1.value);
    const b2 = cfg.ebooks.find((b) => b.id === select2.value);
    const paidPrice = Math.max(b1.price, b2.price).toFixed(2);
    summary.textContent = `Your BOGO Pair: "${b1.title}" + FREE "${b2.title}" — Total: $${paidPrice}`;

    if (cfg.shopifyDomain && b1.variantId && b2.variantId) {
      const cartItems = b1.variantId === b2.variantId
        ? `${b1.variantId}:2`
        : `${b1.variantId}:1,${b2.variantId}:1`;
      const code = cfg.bogoDeal.discountCode || "BOGO";
      bogoCta.href = `https://${cfg.shopifyDomain}/cart/${cartItems}?discount=${encodeURIComponent(code)}`;
    }
  }

  select1.addEventListener("change", updateBogoSummary);
  select2.addEventListener("change", updateBogoSummary);
  updateBogoSummary();

  bogoCta.textContent = bogo.ctaLabel;
  attachCheckoutHandler(bogoCta, () => summary.textContent);

  // 4. Individual eBooks Grid
  const grid = document.getElementById("ebooks-grid");
  cfg.ebooks.forEach((book) => {
    const card = document.createElement("article");
    card.className = "ebook-card";
    card.innerHTML = `
      <div>
        <span class="ebook-num">GUIDE ${book.number}</span>
        <h3>${book.title}</h3>
        <p class="ebook-tagline">${book.tagline}</p>
        <p class="ebook-meta">${book.pages}</p>
      </div>
      <div class="ebook-footer">
        <span class="ebook-price">$${book.price}</span>
        <a href="${book.checkoutUrl}" class="btn btn-secondary btn-sm">Buy Guide</a>
      </div>
    `;
    const link = card.querySelector("a");
    attachCheckoutHandler(link, () => `Selected single guide: ${book.title} ($${book.price})`);
    grid.appendChild(card);
  });

  // 5. Footer Year
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  // 6. Demo Modal for placeholder "#checkout-..." links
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

  function closeModal() {
    modal.hidden = true;
  }

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
})();
