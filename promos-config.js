/**
 * MenopauseAndBrain.com — Store & Promo Configuration
 * Edit this file to update offers, prices, bundles, or checkout links.
 */
window.STORE_CONFIG = {
  brandName: "Menopause & Brain",
  domain: "MenopauseAndBrain.com",
  supportEmail: "support@menopauseandbrain.com",

  announcement: {
    enabled: true,
    text: "Limited-Time Bundle: Get all 5 Menopause & Brain eBooks for just $29 (Save 70%)",
    ctaLabel: "Claim $29 Bundle",
    ctaHref: "#bundles"
  },

  bundleDeal: {
    id: "five-ebook-bundle",
    badge: "Best Value · 70% Off",
    title: "The Complete 5-eBook Brain Clarity Bundle",
    subtitle: "Everything you need to clear brain fog, restore deep sleep, and feel sharp again.",
    price: 29,
    originalPrice: 95,
    ctaLabel: "Get All 5 eBooks for $29",
    // Replace with your Shopify / Gumroad / Payhip / Stripe checkout URL:
    checkoutUrl: "#checkout-bundle-29"
  },

  bogoDeal: {
    id: "bogo-offer",
    badge: "Buy 1, Get 1 Free",
    title: "Mix & Match Any 2 eBooks",
    subtitle: "Choose your primary guide and pick a second eBook completely free at checkout.",
    price: 19,
    originalPrice: 38,
    ctaLabel: "Claim Buy 1 Get 1 Free — $19",
    // Replace with your BOGO checkout URL:
    checkoutUrl: "#checkout-bogo-19"
  },

  ebooks: [
    {
      id: "clearing-the-fog",
      number: "01",
      title: "Clearing the Fog",
      tagline: "A 21-day practical plan to restore focus, word recall, and daily mental clarity.",
      pages: "68 pages · PDF & EPUB",
      price: 19,
      checkoutUrl: "#checkout-01"
    },
    {
      id: "estrogen-brain",
      number: "02",
      title: "The Estrogen–Brain Connection",
      tagline: "Understand what is happening in your brain during perimenopause and menopause—in plain language.",
      pages: "54 pages · PDF & EPUB",
      price: 19,
      checkoutUrl: "#checkout-02"
    },
    {
      id: "deep-rest-reset",
      number: "03",
      title: "Deep Rest & Cortisol Reset",
      tagline: "Calm 3 a.m. wake-ups, night sweats, and racing thoughts with gentle evening routines.",
      pages: "62 pages · PDF & EPUB",
      price: 19,
      checkoutUrl: "#checkout-03"
    },
    {
      id: "nutrition-sharp-focus",
      number: "04",
      title: "Nutrition for Sharp Focus",
      tagline: "Brain-fueling meals, protein timing, and key nutrients that support midlife cognition.",
      pages: "72 pages · PDF & EPUB",
      price: 19,
      checkoutUrl: "#checkout-04"
    },
    {
      id: "calm-nervous-system",
      number: "05",
      title: "Calm Nervous System Daily",
      tagline: "5-minute breathwork, boundary scripts, and stress resets for steadier mood and energy.",
      pages: "50 pages · PDF & EPUB",
      price: 19,
      checkoutUrl: "#checkout-05"
    }
  ]
};
