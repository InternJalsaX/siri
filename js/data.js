/* -------------------------------------------------------------
   Siri Beauty Spot & Makeover - Classic Modern Salon Data Models
   ------------------------------------------------------------- */

const salonData = {
  // Service categories metadata
  categories: {
    hair: {
      name: "Haircuts & Styling",
      tagline: "Butterfly Cut, Wolf Cut, U Cut, Straight Cut, Blowdrying, Curls & Straightening",
      description: "Specialized haircuts and hot tool styling services tailored to your face shape, texture, and preferences. Offering trending Butterfly Cuts, Wolf Cuts, classic U Cuts, Straight Cuts, together with professional Blowdrying, Bouncy Curls, and Silk Press Straightening.",
      bannerImage: "images/ghibli_hair_styling.png"
    },
    draping: {
      name: "Saree & Dupatta Couture Draping",
      title: "Saree & Dupatta Couture Draping",
      tagline: "Royal Kanjeevaram, Lehenga Double Dupatta & Modern Pre-Draped Styling",
      description: "Precision pleating, pinless non-slip security, and couture sculpting for brides, bridesmaids, and red-carpet festive occasions.",
      bannerImage: "images/draping_royal_bridal.png"
    },
    nails: {
      name: "Nails & Spa Treatments",
      title: "Nails & Spa Treatments",
      tagline: "French Manicure, Basic Gel Polish, Bridal Extensions & Chrome / Cat Eye Art",
      description: "Bespoke nail artistry featuring classic French tips, long-wearing basic gel polish, bridal extensions with gold foil accents, and luminous magnetic cat eye / chrome finishes.",
      bannerImage: "images/nails_french.png?v=2000"
    },
    makeup: {
      name: "Makeup Services & Glam",
      title: "Makeup Services & Glam",
      tagline: "Bridal Makeup Look, Engagement Look & Party Glam",
      description: "Couture bridal transformations with traditional Matha Patti & Nath synergy, elegant engagement ceremony makeup, and luminous red-carpet party glam.",
      bannerImage: "images/makeup_bridal.png?v=4000"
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
      bannerImage: "images/ghibli_waxing.png"
    }
  },

  // Detailed services items
  services: {
    hair: [
      {
        id: 'h1',
        title: 'Butterfly Cut (Layered Volume)',
        duration: '60 Mins',
        price: '₹1,299',
        desc: 'Voluminous layered cut with face-framing curtain bangs and light feathering for effortless bounce and movement.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Face-Framing Layers', 'Curtain Bangs Styling', 'Volumizing Blowdry']
      },
      {
        id: 'h2',
        title: 'Wolf Cut (Shag & Texture)',
        duration: '60 Mins',
        price: '₹1,499',
        desc: 'Edgy, textured shag cut blending short crown layers with soft wispy ends for bold modern movement.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Textured Shag Layers', 'Crown Volume Accent', 'Custom Fringe & Styling']
      },
      {
        id: 'h3',
        title: 'Classic U Cut & V Cut',
        duration: '45 Mins',
        price: '₹899',
        desc: 'Smooth U-shaped perimeter haircut providing natural curve, clean ends, and balanced weight distribution.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Precision Perimeter Trim', 'Split-End Removal', 'Smooth Wash & Conditioning']
      },
      {
        id: 'h4',
        title: 'Precision Straight Cut',
        duration: '30 Mins',
        price: '₹699',
        desc: 'Blunt, crisp edge straight cut creating a sleek, healthy look for fine or thick hair textures.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Zero-Gap Edge Alignment', 'Nourishing Serum Finish', 'Comb-Through Blowout']
      },
      {
        id: 'h5',
        title: 'Signature Blowdrying & Blowout',
        duration: '45 Mins',
        price: '₹799',
        desc: 'Professional round-brush blowout delivering glass shine, root lift, and long-lasting salon volume.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Heat Protectant Shield', 'Round Brush Lift', 'High-Gloss Shine Serum']
      },
      {
        id: 'h6',
        title: 'Glamour Bouncy Curls & Waves',
        duration: '50 Mins',
        price: '₹1,199',
        desc: 'Red carpet curling wand or iron styling creating soft beach waves or high-definition romantic curls.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Long-Hold Setting Spray', 'Custom Curl Diameter', 'Flexible Motion Hold']
      },
      {
        id: 'h7',
        title: 'Silk Press Thermal Straightening',
        duration: '60 Mins',
        price: '₹1,299',
        desc: 'Ultra-sleek, mirror-shine thermal straightening with ceramic flat iron precision and anti-frizz seal.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Argan Thermal Barrier', 'Frizz-Proof Humidity Shield', 'Silky Mirror Finish']
      }
    ],

    draping: [
      {
        id: 'd1',
        title: 'Royal Bridal Saree Draping',
        duration: '45 Mins',
        price: '₹1,499',
        desc: 'Flawless pleating & heavy silk Kanjeevaram saree draping with non-slip safety pinning and waist accentuation.',
        image: 'images/draping_royal_bridal.png?v=1000',
        features: ['Zero-Shift Pleat Pinning', 'Includes Shapewear Setup', 'Traditional Kanjeevaram Pleats']
      },
      {
        id: 'd2',
        title: 'Lehenga & Double Dupatta Styling',
        duration: '50 Mins',
        price: '₹1,999',
        desc: 'Couture double dupatta draping for brides (head veil + shoulder drape) crafted for photogenic grace and movement.',
        image: 'images/draping_lehenga_dupatta.png?v=1000',
        features: ['Veil Weight Balance', 'Crown Pinning Security', 'Custom Fold Sculpting']
      },
      {
        id: 'd3',
        title: 'Modern Pre-Draped Saree Styling',
        duration: '30 Mins',
        price: '₹1,299',
        desc: 'Contemporary pre-pleated box fold saree draping with crisp borders and hassle-free quick wear setup.',
        image: 'images/draping_predraped_saree.png?v=1000',
        features: ['Pre-Pleated Box Folding', 'Belted Accentuation', 'Fast Hassle-Free Wear']
      }
    ],

    nails: [
      {
        id: 'n1',
        title: 'Classic French Manicure / Extensions',
        duration: '60 Mins',
        price: '₹1,499',
        desc: 'Clean, elegant white-tip French manicure or full set gel extensions tailored with high-gloss smile line perfection.',
        image: 'images/nails_french.png?v=3000',
        features: ['Precision Smile Line Art', 'High-Gloss Topcoat', 'Long-Lasting Non-Chip Seal']
      },
      {
        id: 'n2',
        title: 'Basic Gel Polish Application',
        duration: '45 Mins',
        price: '₹999',
        desc: 'Vibrant, chip-resistant gel polish in your favorite pastel mauve or rich hues cured under LED light for 3+ weeks.',
        image: 'images/nails_basic_gel.png?v=3000',
        features: ['100+ Gel Shade Palette', 'Nourishing Cuticle Care', '3-Week Gloss Guarantee']
      },
      {
        id: 'n3',
        title: 'Rose Gold Marble & Quartz Gel Art',
        duration: '75 Mins',
        price: '₹1,999',
        desc: 'Bespoke hand-drawn quartz marble veins accented with genuine 24K rose gold leaf foil overlays.',
        image: 'images/nails_marble.png?v=3000',
        features: ['Hand-Drawn Marble Veining', '24K Rose Gold Foil Accents', 'High-Shine Topcoat Shield']
      },
      {
        id: 'n4',
        title: 'Bridal Nail Extensions & Mehndi Glam',
        duration: '90 Mins',
        price: '₹2,499',
        desc: 'Regal bridal extensions adorned with delicate gold foil accents, pearl embellishments, and Mehndi design synergy.',
        image: 'images/nails_bridal.png?v=3000',
        features: ['Gold Leaf & Pearl Accents', 'Custom Bridal Nail Length', 'Complementary Hand Massage']
      },
      {
        id: 'n5',
        title: 'Chrome & Velvet Cat-Eye Polish',
        duration: '60 Mins',
        price: '₹1,799',
        desc: 'Luminous reflective chrome powder & magnetic cat-eye polish creating dimensional multi-angle light shifts.',
        image: 'images/nails_chrome_cateye.png?v=3000',
        features: ['Magnetic 3D Cat-Eye Beam', 'Mirror Chrome Metallic Finish', 'UV/LED Dual Cure Shield']
      }
    ],

    makeup: [
      {
        id: 'm1',
        title: 'Bridal Makeup Look',
        duration: '180 Mins',
        price: '₹14,999',
        desc: 'Regal bridal makeup look featuring traditional Matha Patti, Nath accentuation, flawless waterproof base, and custom lashes.',
        image: 'images/makeup_bridal.png?v=4000',
        features: ['Traditional Bridal Jewelry Synergy', '24-Hour Waterproof Finish', 'Custom Lash Extensions & Touch-Up Kit']
      },
      {
        id: 'm2',
        title: 'Engagement Makeup Look',
        duration: '120 Mins',
        price: '₹7,999',
        desc: 'Elegant engagement ceremony makeup look highlighting luminous skin, dusky rose blush, and sculpted diamond choker synergy.',
        image: 'images/makeup_engagement.png?v=4000',
        features: ['Luminous Soft Glam Focus', 'Premium International Makeup', 'Hair Styling & Jewelry Setting']
      },
      {
        id: 'm3',
        title: 'Party Glam Makeup Look',
        duration: '75 Mins',
        price: '₹4,999',
        desc: 'Red-carpet party glam look featuring serene champagne shimmer, soft pink lips, and chic red carpet elegance.',
        image: 'images/makeup_party_glam.png?v=4000',
        features: ['Shimmer Eye Accentuation', 'Outfit & Theme Customization', 'High-Shine Gloss Finish']
      }
    ],

    skin: [
      {
        id: 's1',
        title: 'Medical-Grade HydraFacial Glow',
        duration: '75 Mins',
        price: '₹4,299',
        desc: '6-in-1 vortex extraction, hyaluronic infusion, LED light therapy & cold hammer pore tightening.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        features: ['Deep Pore Extraction', 'Hyaluronic Acid Hydration', 'Red Light Collagen Stimulation']
      },
      {
        id: 's2',
        title: 'Instant Glow & De-Tan Therapy',
        duration: '60 Mins',
        price: '₹2,199',
        desc: 'Gentle fruit enzyme exfoliation, licorice root de-tan pack & oxygen boost for clear complexion.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        features: ['Even Skin Tone Correction', 'Soothing Aloe Massage', 'Sun Block Protection']
      },
      {
        id: 's3',
        title: '24K Gold & Rose Anti-Aging Spa',
        duration: '90 Mins',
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
        duration: '90 Mins',
        price: '₹2,499',
        desc: 'Complete painless Rica/Honey waxing for full body, arms, and legs performed at your home by senior female beauticians.',
        image: 'images/ghibli_waxing.png',
        features: ['Organic Rica / Chocolate Wax', 'Full Body + Arm & Leg Smoothness', 'Post-Wax Soothing Lavender Oil']
      },
      {
        id: 'hm2',
        title: 'Gentle Eyebrow & Full Face Threading',
        duration: '35 Mins',
        price: '₹499',
        desc: 'Precision eyebrow sculpting, upper lip, chin & full face threading with anti-septic cooling gel at doorstep.',
        image: 'images/ghibli_threading.png',
        features: ['Zero-Irritation Threading', 'Custom Eyebrow Arch Sculpting', 'Cooling Aloe Vera Massage']
      },
      {
        id: 'hm3',
        title: 'Doorstep Haircuts & Styling',
        duration: '60 Mins',
        price: '₹1,499',
        desc: 'Butterfly Cut, Wolf Cut, U Cut, Straight Cut, Blowdrying, Bouncy Curls or Straightening done at your home.',
        image: 'images/ghibli_hair_styling.png',
        features: ['Butterfly / Wolf Cut Precision', 'Thermal Heat Protection', 'Long-Lasting Waves & Curls']
      },
      {
        id: 'hm4',
        title: 'Luxury Home Manicure & Pedicure Spa',
        duration: '75 Mins',
        price: '₹1,899',
        desc: 'Doorstep manicure & pedicure bath featuring herbal rose soak, Dead Sea salt scrub, callus softening & gel nail polish.',
        image: 'images/ghibli_mani_pedi.png',
        features: ['Aromatherapy Rose Foot Soak', 'Deep Cuticle & Heel Softening', 'Long-Wear Nail Polish Included']
      },
      {
        id: 'hm5',
        title: 'Doorstep Glam Makeup Service',
        duration: '75 Mins',
        price: '₹3,499',
        desc: 'Radiant event makeup tailored to your outfit with flawless long-wear base and eye accentuation done at home.',
        image: 'images/ghibli_makeup.png',
        features: ['HD Photo-Ready Base', 'Custom Lash Extensions', 'Long-Wearing Lip Color']
      },
      {
        id: 'hm6',
        title: 'All-In-One Home Pamper Deluxe Package',
        duration: '150 Mins',
        price: '₹3,999',
        desc: 'Ultimate home salon experience combining Full Body Waxing, Eyebrow Threading, Haircuts/Styling & Luxe Mani-Pedi.',
        image: 'images/ghibli_waxing.png',
        features: ['Complete Head-To-Toe Care', 'Sanitised Disposable Kits', 'Save ₹1,500 Bundled Savings']
      }
    ]
  },

  // Work Gallery Portfolio
  gallery: [
    { id: 'g1', category: 'makeup', title: 'Royal Bridal Makeup Look', image: 'images/makeup_bridal.png?v=4000' },
    { id: 'g2', category: 'makeup', title: 'Engagement Ceremony Look', image: 'images/makeup_engagement.png?v=4000' },
    { id: 'g3', category: 'makeup', title: 'Red Carpet Party Glam Look', image: 'images/makeup_party_glam.png?v=4000' },
    { id: 'g4', category: 'nails', title: 'Classic French Manicure', image: 'images/nails_french.png?v=3000' },
    { id: 'g5', category: 'nails', title: 'Chrome & Cat Eye Art', image: 'images/nails_chrome_cateye.png?v=3000' },
    { id: 'g6', category: 'nails', title: 'Bridal Nail Extensions', image: 'images/nails_bridal.png?v=3000' },
    { id: 'g7', category: 'draping', title: 'Royal Bridal Saree Draping', image: 'images/draping_royal_bridal.png' },
    { id: 'g8', category: 'draping', title: 'Lehenga & Double Dupatta Styling', image: 'images/draping_lehenga_dupatta.png' },
    { id: 'g9', category: 'draping', title: 'Modern Pre-Draped Saree Styling', image: 'images/draping_predraped_saree.png' },
    { id: 'g10', category: 'home', title: 'Eyebrow Threading & Waxing Care', image: 'images/ghibli_threading.png' }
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
        'Bridal Haircuts & Curls Styling',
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
        'Butterfly / Wolf Cut or Hair Styling',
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
        'Butterfly / Wolf Cut & Blowdry',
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
      quote: 'Siri Beauty Spot & Makeover gave me the most stunning Butterfly Cut and bouncy curls for my engagement party! The draping was also zero-shift.'
    },
    {
      id: 't2',
      name: 'Sravanti Verma',
      role: 'Home Salon Client',
      rating: '5 / 5 Rating',
      quote: 'Got a Wolf Cut and straight hair blowout at home along with waxing. The stylist was gentle, skilled, and brought sanitized tools.'
    },
    {
      id: 't3',
      name: 'Priya Sharma',
      role: 'Fashion Blogger',
      rating: '5 / 5 Rating',
      quote: 'Their Silk Press Straightening and U Cut turned out silky soft with high shine. Absolutely love Siri Beauty Spot & Makeover!'
    }
  ]
};
