/* -------------------------------------------------------------
   Siri Beauty Spot & Makeover - Classic Modern Salon Data Models
   ------------------------------------------------------------- */

const salonData = {
  // Service categories metadata
  categories: {
    hair: {
      name: "Hair Styling & Couture Cut",
      tagline: "Precision Haircuts, Balayage Highlights, Keratin Smoothing & Hair Spa",
      description: "Step into our hair studio for signature cuts, hand-painted balayage, keratin smoothing, and deep restorative hair spa treatments.",
      bannerImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
    },
    draping: {
      name: "Couture Draping & Styling",
      tagline: "Bridal Saree Draping, Dupatta Pinning & Pre-Draped Couture",
      description: "Flawless saree pleating and dupatta draping with zero-shift safety pinning for bridal silk sarees, heavy lehengas, and modern fusion drapes.",
      bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80"
    },
    nails: {
      name: "Nails & Spa Treatments",
      tagline: "Gel Extensions, Acrylic Art, Chrome Nails & Botanical Mani-Pedi",
      description: "Custom gel extensions adorned with rose gold foil, 3D art accents, and high-gloss topcoats paired with luxurious botanical spa mani-pedi treatments.",
      bannerImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80"
    },
    makeup: {
      name: "Makeup Services & HD Glam",
      tagline: "Bridal HD Airbrush Makeup, Engagement Soft Glam & Party Makeup",
      description: "Waterproof, 24-hour transfer-proof airbrush makeup tailored for bridal occasions, celebrations, and high-definition photography.",
      bannerImage: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&q=80"
    },
    skin: {
      name: "Skin Spa & Facials",
      tagline: "Medical HydraFacial, Instant Glow Therapy & Anti-Aging Collagen Spa",
      description: "Rejuvenating skin spa treatments featuring medical-grade HydraFacial pore extraction, hyaluronic acid hydration, and anti-aging collagen therapy.",
      bannerImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
    },
    home: {
      name: "Doorstep Home Services",
      tagline: "Waxing (Hand, Leg, Full Body), Threading, Herbal Facials & Mani-Pedi",
      description: "Experience private luxury salon pampering in the comfort of your home with sanitized medical-grade tools, organic Rica wax, gentle facial threading, herbal facials, and relaxing spa mani-pedi treatments.",
      bannerImage: "/images/ghibli_waxing.png"
    }
  },

  // Detailed services items
  services: {
    hair: [
      {
        id: 'h1',
        title: 'Balayage & Dimensional Highlights',
        price: '₹5,499',
        desc: 'Hand-painted seamless sun-kissed hair coloring with rich gloss seal treatment & customized tone.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
        features: ['Bespoke Color Matching', 'Olaplex Bond Protection', 'Blowdry & Wave Finish']
      },
      {
        id: 'h2',
        title: 'Precision Cut & Couture Style',
        price: '₹1,499',
        desc: 'Face-framing signature haircut tailored to your hair texture, completed with hot tool styling.',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
        features: ['Deep Cleansing Wash', 'Scalp Refresh Massage', 'Thermal Heat Styling']
      },
      {
        id: 'h3',
        title: 'Keratin Smoothing & Frizz Renewal',
        price: '₹6,499',
        desc: 'Infuse pure keratin proteins to eliminate 95% frizz and achieve silky, luminous hair for 4+ months.',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
        features: ['Formaldehyde-Free Formula', 'Intense Moisture Seal', 'Includes Take-Home Care Guide']
      },
      {
        id: 'h4',
        title: 'Restorative Organic Hair Spa',
        price: '₹2,199',
        desc: 'Deep nourishing scalp detox with steam infusion, essential oils & extended neck relaxation massage.',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
        features: ['Argan & Rosehip Elixir', 'Aromatherapy Steam', 'Blowdry Finish']
      }
    ],

    draping: [
      {
        id: 'd1',
        title: 'Royal Bridal Saree Draping',
        price: '₹1,499',
        desc: 'Flawless pleating & heavy silk saree draping with non-slip safety pinning and waist accentuation.',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
        features: ['Zero-Shift Pleat Pinning', 'Includes Shapewear Setup', 'Traditional & Modern Pleats']
      },
      {
        id: 'd2',
        title: 'Lehenga & Double Dupatta Styling',
        price: '₹1,999',
        desc: 'Couture double dupatta draping for brides (head veil + shoulder drape) crafted for photogenic movement.',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
        features: ['Veil Weight Balance', 'Crown Pinning Security', 'Custom Fold Sculpting']
      },
      {
        id: 'd3',
        title: 'Modern Pre-Draped Saree Styling',
        price: '₹1,299',
        desc: 'Contemporary quick drape for cocktail parties, fusion Indo-western gowns, and dhoti saree styles.',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
        features: ['Experimental Pleat Styles', 'Belted Accentuation', 'Fast Execution']
      }
    ],

    nails: [
      {
        id: 'n1',
        title: 'Gel Nail Extensions & Art',
        price: '₹2,799',
        desc: 'Full set of lightweight gel extensions customized with ombre, 3D floral art or rose gold foils.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        features: ['Non-Damaging Gel Formula', 'LED Cure Shield', 'Includes Free Cuticle Treatment']
      },
      {
        id: 'n2',
        title: 'Chrome & Mirror Polish Finish',
        price: '₹1,699',
        desc: 'Ultra-luminous reflective chrome powders buffed over long-wearing gel polish base.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        features: ['Rose Gold / Silver Mirror', 'High-Gloss Topcoat', '3-Week Chip Guarantee']
      },
      {
        id: 'n3',
        title: 'Luxury Botanical Mani-Pedi Spa',
        price: '₹2,199',
        desc: 'Rose petal bath soak, Dead Sea salt scrub, callus softening, mask, and hot stone massage.',
        image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
        features: ['Organic Himalayan Salt Soak', 'Paraffin Wax Deep Moisture', 'Full Polish Finish']
      }
    ],

    makeup: [
      {
        id: 'm1',
        title: 'Bridal HD Airbrush Glam',
        price: '₹14,999',
        desc: 'Waterproof, 24-hour transfer-proof airbrush makeup for high-definition photography with mink lashes.',
        image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
        features: ['Includes Skin Prep Therapy', 'Custom Lash Extensions', 'Touch-Up Kit Provided']
      },
      {
        id: 'm2',
        title: 'Engagement & Reception Makeup',
        price: '₹7,999',
        desc: 'Radiant soft-glam focus on luminous skin, sculpted cheekbones, and soft dusky rose tones.',
        image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
        features: ['Premium Luxury Products', 'Hair Styling Included', 'Jewelry Pinning']
      },
      {
        id: 'm3',
        title: 'Celebration & Party Glam',
        price: '₹3,999',
        desc: 'Chic event makeup tailored to your outfit and occasion with flawless base and eye enhancement.',
        image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
        features: ['Long-Wear Base', 'Eye Accentuation', 'Lip Color Customization']
      }
    ],

    skin: [
      {
        id: 's1',
        title: 'Medical-Grade HydraFacial Glow',
        price: '₹4,299',
        desc: '6-in-1 vortex extraction, hyaluronic infusion, LED light therapy & cold hammer pore tightening.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        features: ['Deep Pore Extraction', 'Hyaluronic Acid Hydration', 'Red Light Collagen Stimulation']
      },
      {
        id: 's2',
        title: 'Instant Glow & De-Tan Therapy',
        price: '₹2,199',
        desc: 'Gentle fruit enzyme exfoliation, licorice root de-tan pack & oxygen boost for clear complexion.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        features: ['Even Skin Tone Correction', 'Soothing Aloe Massage', 'Sun Block Protection']
      },
      {
        id: 's3',
        title: '24K Gold & Rose Anti-Aging Spa',
        price: '₹3,999',
        desc: 'Luxury anti-oxidant facial featuring 24K nano gold leaf massage & damask rose firming mask.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        features: ['Skin Elasticity Restore', 'Lymphatic Drainage Massage', 'Luminous Radiance']
      }
    ],

    home: [
      {
        id: 'hm1',
        title: 'Full Body, Hand & Leg Waxing at Home',
        price: '₹2,499',
        desc: 'Complete painless Rica/Honey waxing for full body, arms, and legs performed at your home by senior female beauticians.',
        image: '/images/ghibli_waxing.png',
        features: ['Organic Rica / Chocolate Wax', 'Full Body + Arm & Leg Smoothness', 'Post-Wax Soothing Lavender Oil']
      },
      {
        id: 'hm2',
        title: 'Gentle Eyebrow & Full Face Threading',
        price: '₹499',
        desc: 'Precision eyebrow sculpting, upper lip, chin & full face threading with anti-septic cooling gel at doorstep.',
        image: '/images/ghibli_threading.png',
        features: ['Zero-Irritation Threading', 'Custom Eyebrow Arch Sculpting', 'Cooling Aloe Vera Massage']
      },
      {
        id: 'hm3',
        title: 'Doorstep Hair Styling & Hot Tool Blowdry',
        price: '₹1,499',
        desc: 'Professional blowdry, curling iron styling, and locks volume setting done at your home for parties and events.',
        image: '/images/ghibli_hair_styling.png',
        features: ['Thermal Heat Protection', 'Volumizing Blowdry', 'Long-Lasting Waves']
      },
      {
        id: 'hm4',
        title: 'Luxury Home Manicure & Pedicure Spa',
        price: '₹1,899',
        desc: 'Doorstep manicure & pedicure bath featuring herbal rose soak, Dead Sea salt scrub, callus softening & gel nail polish.',
        image: '/images/ghibli_mani_pedi.png',
        features: ['Aromatherapy Rose Foot Soak', 'Deep Cuticle & Heel Softening', 'Long-Wear Nail Polish Included']
      },
      {
        id: 'hm5',
        title: 'Doorstep Glam Makeup Service',
        price: '₹3,499',
        desc: 'Radiant event makeup tailored to your outfit with flawless long-wear base and eye accentuation done at home.',
        image: '/images/ghibli_makeup.png',
        features: ['HD Photo-Ready Base', 'Custom Lash Extensions', 'Long-Wearing Lip Color']
      },
      {
        id: 'hm6',
        title: 'All-In-One Home Pamper Deluxe Package',
        price: '₹3,999',
        desc: 'Ultimate home salon experience combining Full Body Waxing, Eyebrow Threading, Glam Makeup & Luxe Mani-Pedi.',
        image: '/images/ghibli_waxing.png',
        features: ['Complete Head-To-Toe Care', 'Sanitised Disposable Kits', 'Save ₹1,500 Bundled Savings']
      }
    ]
  },

  // Work Gallery Portfolio (Real Human Results)
  gallery: [
    { id: 'g1', category: 'hair', title: 'Honey Balayage Waves', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80' },
    { id: 'g2', category: 'draping', title: 'Royal Silk Saree Drape', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80' },
    { id: 'g3', category: 'nails', title: 'Rose Gold Chrome Gel Nails', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80' },
    { id: 'g4', category: 'makeup', title: 'Bridal HD Soft Glam Look', image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80' },
    { id: 'g5', category: 'skin', title: 'Post-HydraFacial Glow', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80' },
    { id: 'g6', category: 'draping', title: 'Couture Double Dupatta Drape', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80' },
    { id: 'g7', category: 'hair', title: 'Keratin Silk Finish Hair', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80' },
    { id: 'g8', category: 'nails', title: '3D Floral Gel Extension Art', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80' },
    { id: 'g9', category: 'home', title: 'Doorstep Organic Skin Care', image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80' }
  ],

  // Signature Value Packages
  packages: [
    {
      id: 'p1',
      name: 'Bridal Perfection Package',
      price: '₹19,999',
      originalPrice: '₹25,000',
      featured: true,
      badge: 'Best Value Bridal',
      inclusions: [
        'Bridal HD Airbrush Makeup',
        'Royal Saree / Lehenga Draping',
        'Bridal Hair Styling & Veil Pinning',
        'Gel Nail Extensions & Art',
        'HydraFacial Glow Pre-Prep Session'
      ]
    },
    {
      id: 'p2',
      name: 'Doorstep Deluxe Home Spa',
      price: '₹3,999',
      originalPrice: '₹5,500',
      featured: true,
      badge: 'Home Pamper Combo',
      inclusions: [
        'Full Body, Hand & Leg Waxing',
        'Eyebrow & Upper Lip Threading',
        'Doorstep Hair Styling / Glam Makeup',
        'Spa Manicure & Pedicure Petal Soak',
        'Sanitised Single-Use Disposable Kit'
      ]
    },
    {
      id: 'p3',
      name: 'Subtle Pink Glow Pamper',
      price: '₹5,499',
      originalPrice: '₹7,500',
      featured: false,
      badge: 'Popular Combo',
      inclusions: [
        'Instant Glow Skin Spa Facial',
        'Organic Scalp Detox Hair Spa',
        'Luxury Mani-Pedi Botanical Soak',
        'Eyebrow & Upper Lip Threading'
      ]
    }
  ],

  // Client Testimonials
  testimonials: [
    {
      id: 't1',
      name: 'Ananya Reddy',
      role: 'Bride',
      rating: '5 / 5 Rating',
      quote: 'Siri Beauty Spot & Makeover created the exact subtle pink aesthetic I dreamed of for my bridal look. The draping remained flawless for 10 hours!'
    },
    {
      id: 't2',
      name: 'Sravanti Verma',
      role: 'Home Salon Client',
      rating: '5 / 5 Rating',
      quote: 'The Home Service waxing, threading, and mani-pedi was so hygienic and relaxing. Booking through their application was super smooth!'
    },
    {
      id: 't3',
      name: 'Priya Sharma',
      role: 'Fashion Blogger',
      rating: '5 / 5 Rating',
      quote: 'Got doorstep spa mani-pedi & full body waxing. The beautician was punctual, polite, and brought sanitized kits.'
    }
  ]
};
