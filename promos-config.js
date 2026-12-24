/**
 * MenopauseAndBrain.com — Store & Promo Configuration
 * Connected to Shopify store: b1ippz-8h.myshopify.com
 */
window.STORE_CONFIG = {
  brandName: "Menopause & Brain",
  domain: "MenopauseAndBrain.com",
  shopifyDomain: "b1ippz-8h.myshopify.com",
  supportEmail: "support@menopauseandbrain.com",

  announcement: {
    enabled: true,
    text: "Limited-Time Bundle: Get all 5 Menopause & Brain eBooks for just $29 (Save 71%)",
    ctaLabel: "Claim $29 Bundle",
    ctaHref: "#bundles"
  },

  formats: [
    { id: "PDF", label: "PDF (Phone, Tablet & Print)" },
    { id: "EPUB", label: "EPUB (Kindle, Apple Books & Kobo)" },
    { id: "PDF + EPUB", label: "Both PDF & EPUB" }
  ],

  bundleDeal: {
    id: "five-ebook-bundle",
    badge: "Best Value · 71% Off",
    title: "The Complete 5-eBook Brain Clarity Bundle",
    subtitle: "All 5 guides in one instant digital bundle—automatically discounted to $29 at checkout.",
    price: 29,
    originalPrice: 99.92,
    discountCode: "BUNDLE29",
    ctaLabel: "Get All 5 eBooks for $29 — Checkout",
    checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41258925719681:1,41258933813377:1,41259408752769:1,41259460329601:1,41259481825409:1?discount=BUNDLE29"
  },

  bogoDeal: {
    id: "bogo-offer",
    badge: "Buy 1, Get 1 Free",
    title: "Mix & Match Any 2 eBooks",
    subtitle: "Pick your first eBook and choose a second eBook completely FREE—discount applied automatically at checkout.",
    price: 19.99,
    originalPrice: 39.97,
    discountCode: "BOGO",
    ctaLabel: "Claim Buy 1 Get 1 Free — Checkout",
    checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41258925719681:1,41258933813377:1?discount=BOGO"
  },

  ebooks: [
    {
      id: "dare-i-say-it",
      variantId: "41258925719681",
      number: "01",
      title: "Dare I Say It: Everything I Wish I’d Known About Menopause",
      shortTitle: "Dare I Say It",
      tagline: "By Naomi Watts — candid stories, practical wisdom, and real-life guidance through menopause.",
      pages: "Digital eBook · Instant Download",
      price: 19.98,
      image: "https://cdn.shopify.com/s/files/1/0618/4212/9025/files/DareISayItEverything.jpg?v=1798039327",
      checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41258925719681:1"
    },
    {
      id: "next-level",
      variantId: "41258933813377",
      number: "02",
      title: "Next Level: Feeling Great & Crushing Goals Through Menopause",
      shortTitle: "Next Level",
      tagline: "By Stacy T. Sims, PhD & Selene Yeager — science-backed strategies for energy, strength, and focus.",
      pages: "Digital eBook · Instant Download",
      price: 19.98,
      image: "https://cdn.shopify.com/s/files/1/0618/4212/9025/files/NextLevelYourGuide.jpg?v=1798039216",
      checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41258933813377:1"
    },
    {
      id: "the-hormone-loop",
      variantId: "41259408752769",
      number: "03",
      title: "The Hormone Loop: Understanding Your Body from Puberty to Menopause",
      shortTitle: "The Hormone Loop",
      tagline: "Clear, accessible guidance on how hormonal shifts shape mood, sleep, and daily clarity.",
      pages: "Digital eBook · Instant Download",
      price: 19.98,
      image: "https://cdn.shopify.com/s/files/1/0618/4212/9025/files/The_Hormone_Loop_Understanding.jpg?v=1798039131",
      checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41259408752769:1"
    },
    {
      id: "the-menopause-brain",
      variantId: "41259460329601",
      number: "04",
      title: "The Menopause Brain: The New Science to Optimise Brain Health",
      shortTitle: "The Menopause Brain",
      tagline: "Understand brain fog, memory shifts, and how to protect cognitive sharpness for later years.",
      pages: "Digital eBook · Instant Download",
      price: 19.99,
      image: "https://cdn.shopify.com/s/files/1/0618/4212/9025/files/TheMenopauseBrain.jpg?v=1798039508",
      checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41259460329601:1"
    },
    {
      id: "the-menopause-gut",
      variantId: "41259481825409",
      number: "05",
      title: "The Menopause Gut: Balance Your Microbiome to Reclaim Your Health",
      shortTitle: "The Menopause Gut",
      tagline: "Support the gut-brain connection, digestion, and steady energy in midlife and beyond.",
      pages: "Digital eBook · Instant Download",
      price: 19.99,
      image: "https://cdn.shopify.com/s/files/1/0618/4212/9025/files/The_Menopause_Gut_Balance.jpg?v=1798039596",
      checkoutUrl: "https://b1ippz-8h.myshopify.com/cart/41259481825409:1"
    }
  ]
};
