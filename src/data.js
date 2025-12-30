 const offerData = [
  {
    id: 1,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87",
    badgeText: "OFFER VALID ONLY ON 1ST ORDER",
    title: "FREE CLASSIC ZINGER",
    minOrderValue: 499,
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 2,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=76.63",
    badgeText: "ON 2ND AND 3RD ORDER",
    title: "2 PC HOT & CRISPY CHICKEN @ RS 99",
    minOrderValue: 499,
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 3,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=76.63",
    badgeText: "APPLICABLE ON 4TH ORDER ONWARDS",
    title: "UPTO RS 100 OFF",
    minOrderValue: 699,
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 4,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=76.63",
    badgeText: "LIMITED PERIOD OFFER",
    title: "RS 75 OFF",
    minOrderValue: 399,
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  }
]; 

 const footerData = {
  brand: {
    img:"https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill",
    name: "KFC",
    logo: "kfc-logo.png"
  },

  columns: [
    {
      heading: "Legal",
      links: [
        "Terms and Conditions",
        "Privacy Center",
        "Disclaimer",
        "Caution Notice"
      ]
    },
    {
      heading: "KFC India",
      links: [
        "About KFC",
        "KFC Care",
        "Careers",
        "Our Golden Past",
        "Responsible Disclosure"
      ]
    },
    {
      heading: "KFC Food",
      links: [
        "Menu",
        "Order Lookup",
        "Gift Card",
        "Nutrition & Allergen"
      ]
    },
    {
      heading: "Support",
      links: [
        "Get Help",
        "Contact Us",
        "KFC Feedback",
        "Privacy Center"
      ]
    }
  ],

  extras: {
    findStore: {
      text: "Find a KFC",
      icon:"fa-solid fa-location-dot"
    },
    appLinks: [
      {
        name: "Google Play",
        icon: "google-play",
        url: "#"
      },
      {
        name: "App Store",
        icon: "apple",
        url: "#"
      }
    ]
  },

  socialLinks: [
    { name: "Instagram", icon: "fab fa-instagram", url: "#" },
    { name: "Facebook", icon: "fab fa-facebook", url: "#" },
    { name: "Twitter", icon: "fab fa-twitter", url: "#" }
  ],

  copyright:
    "Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423"
}; 
export {offerData,footerData};