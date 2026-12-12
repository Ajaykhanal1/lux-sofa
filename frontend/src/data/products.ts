// Generated from F:\sofa house\sofa_house.sql — Sofa One Kathmandu catalog.
export type Badge = { label: string; tone: "brand" | "sale" | "sky" };

export type Product = {
  id: string;
  vendor: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  gallery: string[];
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: Badge;
  colors: string[];
  stock: number;
  sku: string;
  featured: boolean;
  description: string;
  details: string[];
};

export type Collection = {
  name: string;
  slug: string;
  image: string;
  count?: number;
  filter: string;
};

export const site = {
    "seoTitle": "Sofa One Kathmandu – Sofas, Beds & Wardrobes",
    "seoDescription": "Shop handcrafted sofas, beds, wardrobes and dining furniture in Kathmandu.",
    "name": "Sofa One",
    "fullName": "Sofa One Kathmandu",
    "email": "info@sofaonekathmandu.com",
    "phone": "+977 9851152589",
    "phoneHref": "tel:+9779851152589",
    "address": "Kathmandu, Nepal",
    "currency": "Rs.",
    "hero": {
        "main": "/images/home/hero-1.webp",
        "sofa": "/images/products/luxury-l-shape-sofa-set-0.webp",
        "bed": "/images/products/royal-carved-bed-0.webp",
        "wardrobe": "/images/home/wardrobe-banner.jpg"
    },
    "promos": [
        {
            "image": "/images/home/hero-2.webp",
            "title": "Sofa Week",
            "detail": "Up to 30% off sofa sets",
            "off": "30%"
        },
        {
            "image": "/images/home/hero-3.webp",
            "title": "Royal Collection",
            "detail": "Handcrafted teak furniture",
            "off": "20%"
        },
        {
            "image": "/images/home/bed-banner.webp",
            "title": "Bedroom Refresh",
            "detail": "Beds & mattresses",
            "off": "25%"
        },
        {
            "image": "/images/home/dining-banner.webp",
            "title": "Dining & Storage",
            "detail": "Sets from Rs. 45,000",
            "off": "Extra"
        }
    ]
}

export const shopCategories: Omit<Collection, "filter">[] = [
    {
        "name": "Sofa",
        "slug": "sofa",
        "image": "/images/categories/category-sofa-0.webp",
        "count": 19
    },
    {
        "name": "Bed",
        "slug": "bed",
        "image": "/images/categories/category-bed-0.webp",
        "count": 15
    },
    {
        "name": "Wardrobe",
        "slug": "wardrobe",
        "image": "/images/categories/category-wardrobe-0.webp",
        "count": 20
    },
    {
        "name": "Dining Table",
        "slug": "dining-table",
        "image": "/images/categories/category-dining-table-0.webp",
        "count": 8
    },
    {
        "name": "TV Racks",
        "slug": "tv-racks",
        "image": "/images/categories/category-tv-racks-0.webp",
        "count": 12
    }
]

export const collections: Collection[] = [
    {
        "name": "Sofa Sets",
        "slug": "sofa-sets",
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "count": 19,
        "filter": "Sofa"
    },
    {
        "name": "L Shape Sofas",
        "slug": "l-shape-sofas",
        "image": "/images/products/l-sofa-0.webp",
        "count": 6,
        "filter": "L Shape Sofas"
    },
    {
        "name": "Corner Sofas",
        "slug": "corner-sofas",
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "count": 8,
        "filter": "Corner Sofas"
    },
    {
        "name": "Fabric & Leather",
        "slug": "fabric-leather",
        "image": "/images/products/2-seater-reign-leather-sofa-0.webp",
        "count": 1,
        "filter": "Fabric & Leather"
    },
    {
        "name": "Royal Collection",
        "slug": "royal-collection",
        "image": "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-0.webp",
        "count": 24,
        "filter": "Royal Collection"
    },
    {
        "name": "Beds",
        "slug": "beds",
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "count": 15,
        "filter": "Bed"
    },
    {
        "name": "Wooden Beds",
        "slug": "wooden-beds",
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "count": 15,
        "filter": "Wooden Beds"
    },
    {
        "name": "Wardrobes",
        "slug": "wardrobes",
        "image": "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-0.webp",
        "count": 20,
        "filter": "Wardrobe"
    },
    {
        "name": "Dining Sets",
        "slug": "dining-sets",
        "image": "/images/products/affordable-4-seater-round-wooden-dining-tabl-0.webp",
        "count": 8,
        "filter": "Dining Table"
    },
    {
        "name": "TV Racks",
        "slug": "tv-racks",
        "image": "/images/products/modern-55-inch-wooden-tv-cabinet-0.webp",
        "count": 12,
        "filter": "TV Racks"
    },
    {
        "name": "Storage & Racks",
        "slug": "storage-racks",
        "image": "/images/products/new-dressing-daraz-0.webp",
        "count": 11,
        "filter": "Storage & Racks"
    },
    {
        "name": "Sale & Offers",
        "slug": "sale-offers",
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "count": 69,
        "filter": "Sale & Offers"
    }
]

export const categories = collections.map((c) => ({ name: c.name, image: c.image }));

export const products: Product[] = [
    {
        "id": "modern-muda-corner-sofa-set",
        "vendor": "Sofa One",
        "title": "Modern Muda Corner Sofa Set",
        "category": "Sofa",
        "tags": [
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "gallery": [
            "/images/products/modern-muda-corner-sofa-set-1.webp",
            "/images/products/modern-muda-corner-sofa-set-2.webp",
            "/images/products/modern-muda-corner-sofa-set-3.webp",
            "/images/products/modern-muda-corner-sofa-set-4.webp"
        ],
        "price": 35000,
        "compareAt": 38000,
        "rating": 5,
        "reviews": 32,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 30,
        "sku": "MCS-03",
        "featured": false,
        "description": "Luxurious Muda Corner Sofa with matching stools and cushions — handcrafted locally with modern design, high comfort, and durable quality.",
        "details": [
            "Premium Build Quality: Crafted with a solid local wood frame for long-lasting durability.",
            "High-Density Foam: Ensures superior comfort and long-term shape retention.",
            "Dual-Tone Velvet Fabric: Adds a luxurious look with a smooth, soft touch.",
            "Space-Saving Corner Design: Perfect for small or large living rooms, maximizing seating space.",
            "Matching Stools & Cushions: Comes with color-coordinated stools and cushions for a complete aesthetic.",
            "Modern Yet Local Style: Blends Nepali craftsmanship with a stylish, contemporary design."
        ]
    },
    {
        "id": "l-sofa",
        "vendor": "Sofa One",
        "title": "L Sofa",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/l-sofa-0.webp",
        "gallery": [
            "/images/products/l-sofa-1.webp",
            "/images/products/l-sofa-2.webp",
            "/images/products/l-sofa-3.webp"
        ],
        "price": 60000,
        "compareAt": 70000,
        "rating": 4,
        "reviews": 33,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 100,
        "sku": "LS-01",
        "featured": false,
        "description": "L Sofa – Stylish Comfort with 15-Year WarrantyExperience spacious seating with our premium L Sofa, crafted with high-quality fabric and durable design. Enjoy a 15-year warranty, free delivery in Kathmandu Valley and branch cities, plus nationwide shipping. Grab a Rs. 10,000 discount now! Perfect for modern homes seekin",
        "details": []
    },
    {
        "id": "luxury-u-shaped-sofa",
        "vendor": "Sofa One",
        "title": "Luxury U-Shaped Sofa",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-u-shaped-sofa-0.webp",
        "gallery": [
            "/images/products/luxury-u-shaped-sofa-1.webp",
            "/images/products/luxury-u-shaped-sofa-2.webp",
            "/images/products/luxury-u-shaped-sofa-3.webp"
        ],
        "price": 99000,
        "compareAt": 120000,
        "rating": 4,
        "reviews": 34,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 22,
        "sku": "US-05",
        "featured": true,
        "description": "Experience luxury and comfort with this U-Shaped Sofa Set featuring 4 stools, 1 center table, 8 soft cushions, built-in charging ports, and cup holders. Comes with a 10-year foam warranty and 15-year wood warranty.",
        "details": [
            "Spacious U-Shape Design — Perfect for large living rooms or lounges",
            "Built-in Charging Plug — Charge your phone or devices easily",
            "Cup Holder Included — Keep your drinks within reach",
            "Complete Set — 4 stools, 1 table, and 8 premium cushions",
            "Premium Fabric Upholstery — Soft, durable, and easy to clean",
            "Solid Wood Frame — Strong structure with 15-year warranty"
        ]
    },
    {
        "id": "luxury-l-shape-sofa-set",
        "vendor": "Sofa One",
        "title": "Luxury L Shape Sofa Set",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-l-shape-sofa-set-0.webp",
        "gallery": [
            "/images/products/luxury-l-shape-sofa-set-1.webp",
            "/images/products/luxury-l-shape-sofa-set-2.webp"
        ],
        "price": 80000,
        "compareAt": 90000,
        "rating": 5,
        "reviews": 35,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 22,
        "sku": "MS-07",
        "featured": true,
        "description": "Upgrade your living space with this Luxury Modular L-Shaped Sofa Set, crafted with premium velvet-linen fabric and high-density foam for ultimate comfort and durability. The elegant grey and beige design includes a glass-top center table and two ottomans, making it perfect for modern homes, lounges, or offices.",
        "details": [
            "Modular Design: Easily adjustable to fit any room layout",
            "High-Density Cushions: Soft, supportive, and long-lasting",
            "Premium Upholstery: Velvet and linen mix with elegant diamond stitching",
            "Complete Set: Includes a glass-top center table and two matching ottomans",
            "Versatile Use: Perfect for living rooms, lounges, or office waiting areas",
            "Shape: L-Shaped Modular Sofa"
        ]
    },
    {
        "id": "folding-sofa-bed",
        "vendor": "Sofa One",
        "title": "Folding Sofa Bed",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/folding-sofa-bed-0.webp",
        "gallery": [
            "/images/products/folding-sofa-bed-1.webp",
            "/images/products/folding-sofa-bed-2.webp",
            "/images/products/folding-sofa-bed-3.webp",
            "/images/products/folding-sofa-bed-4.webp"
        ],
        "price": 45000,
        "compareAt": 50000,
        "rating": 4,
        "reviews": 36,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 30,
        "sku": "SCB-01",
        "featured": false,
        "description": "Upgrade your space with this stylish Sofa Cum Bed, designed for comfort and convenience. It easily transforms from a cozy sofa into a spacious bed, making it ideal for small apartments, guest rooms, or modern homes. Built with a sturdy wooden frame and premium foam cushions, this multifunctional piece offers durability",
        "details": [
            "Converts easily from sofa to bed in seconds",
            "Strong and durable wooden frame",
            "High-density foam cushioning for extra comfort",
            "Premium fabric",
            "Easy to clean and maintain",
            "Available in multiple colors and sizes"
        ]
    },
    {
        "id": "affordable-debaan-sofa",
        "vendor": "Sofa One",
        "title": "Affordable Debaan Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/affordable-debaan-sofa-0.webp",
        "gallery": [
            "/images/products/affordable-debaan-sofa-1.webp",
            "/images/products/affordable-debaan-sofa-2.webp",
            "/images/products/affordable-debaan-sofa-3.webp"
        ],
        "price": 12000,
        "compareAt": 15000,
        "rating": 4,
        "reviews": 37,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 100,
        "sku": "DS-02",
        "featured": false,
        "description": "The Debaan Sofa is a stylish, affordable, and customizable 5-seater sofa with a 5-year warranty. Priced at just NPR 12,000, it includes free delivery across Nepal and the option for personalized design, color, and size—even with free home measurement service.",
        "details": []
    },
    {
        "id": "new-221-button-barfi-reign-sofa",
        "vendor": "Sofa One",
        "title": "New 221 Button Barfi Reign Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/new-221-button-barfi-reign-sofa-0.webp",
        "gallery": [
            "/images/products/new-221-button-barfi-reign-sofa-1.webp",
            "/images/products/new-221-button-barfi-reign-sofa-2.webp",
            "/images/products/new-221-button-barfi-reign-sofa-3.webp"
        ],
        "price": 20000,
        "compareAt": 25000,
        "rating": 5,
        "reviews": 38,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 21,
        "sku": "BBS-01",
        "featured": false,
        "description": "A premium 5-seater white button-barfi sofa made with high-quality Reign leather. Stylish, durable, and customizable in fabric upon order.",
        "details": [
            "5-Seater Capacity – Perfect for a family or living room",
            "Button Barfi Tufted Design – Premium, timeless and luxurious look",
            "High-Quality Reign Leather – Durable, smooth, and long-lasting",
            "Customizable Material Option – Can be made in fabric upon order",
            "Comfortable Cushioning – Soft, supportive premium foam",
            "Elegant White Finish – Brightens and enhances room aesthetics"
        ]
    },
    {
        "id": "luxury-heavy-5-seater-sofa",
        "vendor": "Sofa One",
        "title": "Luxury Heavy 5-Seater Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-heavy-5-seater-sofa-0.webp",
        "gallery": [
            "/images/products/luxury-heavy-5-seater-sofa-1.webp",
            "/images/products/luxury-heavy-5-seater-sofa-2.webp"
        ],
        "price": 70000,
        "compareAt": 75000,
        "rating": 4,
        "reviews": 39,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 2,
        "sku": "5SS-01",
        "featured": false,
        "description": "Add a touch of timeless elegance to your home with the 221 Luxury Heavy 5-Seater Sofa — beautifully handcrafted, built to last, and designed for luxurious comfort.",
        "details": [
            "Type: 221 Luxury Heavy Sofa (5-Seater)",
            "Seating Capacity: 2+ 2 + 1",
            "Construction: Solid hardwood frame with high-density premium foam",
            "Origin: Expertly handcrafted by skilled Indian artisans",
            "Upholstery: Soft-touch premium fabric (custom color options available)",
            "Warranty: 15 years on wood structure"
        ]
    },
    {
        "id": "221-double-bag-sofa",
        "vendor": "Sofa One",
        "title": "221 Double-Bag Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/221-double-bag-sofa-0.webp",
        "gallery": [
            "/images/products/221-double-bag-sofa-1.webp",
            "/images/products/221-double-bag-sofa-2.webp",
            "/images/products/221-double-bag-sofa-3.webp"
        ],
        "price": 24000,
        "compareAt": 28000,
        "rating": 4,
        "reviews": 40,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 15,
        "sku": "DBS",
        "featured": false,
        "description": "A premium 5-seater double-bag sofa set made with high-quality fabric, offering extra comfort, durability, and a modern elegant look. Customizable on order.",
        "details": [
            "5-Seater Set (2 + 2 + 1 Design)",
            "Premium Long-Lasting Fabric Material",
            "Double-Bag Cushion Design for Extra Comfort",
            "Thick Foam Padding & Strong Wooden Frame",
            "Spacious and Comfortable for 5 Adults",
            "Modern & Elegant Look Suitable for Any Interior"
        ]
    },
    {
        "id": "221-design-putali-5-seater-sofa-set",
        "vendor": "Sofa One",
        "title": "221 Design Putali 5-Seater Sofa Set",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/221-design-putali-5-seater-sofa-set-0.webp",
        "gallery": [
            "/images/products/221-design-putali-5-seater-sofa-set-1.webp",
            "/images/products/221-design-putali-5-seater-sofa-set-2.webp",
            "/images/products/221-design-putali-5-seater-sofa-set-3.webp"
        ],
        "price": 22000,
        "compareAt": 24000,
        "rating": 5,
        "reviews": 41,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 10,
        "sku": "PS-01",
        "featured": true,
        "description": "Premium 221 Design Putali 5-Seater Sofa Set with double-bag cushions, thick foam, and a strong wooden frame. Elegant design, customizable material options, and perfect for modern interiors.",
        "details": [
            "5-Seater Set – (2 + 2 + 1 modern design)",
            "Premium Long-Lasting Fabric with elegant Putali pattern",
            "Double-Bag Cushion Design for enhanced comfort & support",
            "Thick Foam Padding for a soft and comfortable seating experience",
            "Strong Wooden Frame ensuring durability and stability",
            "Spacious Layout – comfortable for 5 adults"
        ]
    },
    {
        "id": "5-seater-salman-sofa",
        "vendor": "Sofa One",
        "title": "5-Seater Salman Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/5-seater-salman-sofa-0.webp",
        "gallery": [
            "/images/products/5-seater-salman-sofa-1.webp",
            "/images/products/5-seater-salman-sofa-2.webp",
            "/images/products/5-seater-salman-sofa-3.webp"
        ],
        "price": 16000,
        "compareAt": 20000,
        "rating": 4,
        "reviews": 42,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 10,
        "sku": "SS-01",
        "featured": false,
        "description": "Premium 221 Design Salman 5-Seater Sofa with double-bag cushions, premium fabric, strong wooden frame, and full customization options. Ideal for modern interiors.",
        "details": [
            "5-Seater Set – (2 + 2 + 1 configuration)",
            "Premium Long-Lasting Fabric Material",
            "Double-Bag Cushion Design for advanced comfort",
            "Thick Foam Padding for soft, supportive seating",
            "Strong Wooden Frame ensuring durability",
            "Spacious Seating Space for 5 adults"
        ]
    },
    {
        "id": "2-seater-reign-leather-sofa",
        "vendor": "Sofa One",
        "title": "2-Seater Reign Leather Sofa",
        "category": "Sofa",
        "tags": [
            "Fabric & Leather",
            "Sale & Offers"
        ],
        "image": "/images/products/2-seater-reign-leather-sofa-0.webp",
        "gallery": [
            "/images/products/2-seater-reign-leather-sofa-1.webp"
        ],
        "price": 10000,
        "compareAt": 14000,
        "rating": 4,
        "reviews": 43,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.42 0.12 30)"
        ],
        "stock": 10,
        "sku": "2S",
        "featured": false,
        "description": "A stylish and durable 2-seater sofa made from premium Reign leather, offering comfortable seating for two and a modern look perfect for any room.",
        "details": [
            "2-Seater Capacity – Comfortable seating for two adults",
            "Reign Leather Upholstery – High-quality, long-lasting, and easy to clean",
            "Modern & Minimalist Design – Blends well with any interior theme",
            "Premium Foam Padding – Provides excellent bounce and long-term comfort",
            "Sturdy Build Quality – Ensures reliability for everyday use",
            "Low-Maintenance Surface – Simple to wipe and maintain"
        ]
    },
    {
        "id": "premium-royal-sofa-set-handmade-from-indian-teak-wood",
        "vendor": "Sofa One",
        "title": "Premium Royal Sofa Set – Handmade from Indian Teak Wood",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-0.webp",
        "gallery": [
            "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-1.webp",
            "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-2.webp"
        ],
        "price": 600000,
        "compareAt": 650000,
        "rating": 4,
        "reviews": 45,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "RS-03",
        "featured": false,
        "description": "Elegant Royal Sofa Set made from premium Indian Teak Wood with 20-year warranty. Durable, luxurious, and includes free delivery across Nepal.",
        "details": [
            "Material: High-quality Indian Teak Wood (strong and termite-resistant)",
            "Design: Classic royal carving with premium floral fabric upholstery",
            "Cushioning: High-density foam for lasting comfort",
            "Warranty: 20 years on wood structure",
            "Delivery: Free delivery available all over Nepal",
            "Ideal for: Living rooms, villas, hotels, and reception areas"
        ]
    },
    {
        "id": "local-corner-sofa-set",
        "vendor": "Sofa One",
        "title": "Local Corner Sofa Set",
        "category": "Sofa",
        "tags": [
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/local-corner-sofa-set-0.webp",
        "gallery": [
            "/images/products/local-corner-sofa-set-1.webp",
            "/images/products/local-corner-sofa-set-2.webp",
            "/images/products/local-corner-sofa-set-3.webp",
            "/images/products/local-corner-sofa-set-4.webp"
        ],
        "price": 35000,
        "compareAt": 40000,
        "rating": 4,
        "reviews": 46,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 100,
        "sku": "MCS-02",
        "featured": true,
        "description": "Muda Corner Sofa (Local Sofa) – A high-quality, customizable sofa perfect for Nepali homes. Comes with a 10-year warranty, free delivery in Kathmandu Valley and branch cities, and nationwide delivery. Available in your choice of design, color, and size, with free home visit for measurements. Built with strong wood and ",
        "details": [
            "10-Year Warranty – In case the foam compresses or the wooden structure breaks within the warranty period, we offer free repair or exchange .",
            "Free Delivery – Enjoy free delivery within the Kathmandu Valley and cities where our branches are located. We also offer nationwide delivery across Nepal .",
            "Design & Color Customization – Available in your preferred design and color .",
            "Size & Shape as Per Your Space – We can custom-make the sofa based on your room size or layout. If you want a sofa that matches your home's interior design, our experienced carpenter will visit your home for measurements free of cost .",
            "High Quality Build – Made using durable wood, high-density foam, and top-quality fabric.",
            "Specially crafted to suit both traditional and modern Nepali home interiors."
        ]
    },
    {
        "id": "l-sofa-creamy-design",
        "vendor": "Sofa One",
        "title": "L Sofa - Creamy Design",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/l-sofa-creamy-design-0.webp",
        "gallery": [
            "/images/products/l-sofa-creamy-design-1.webp",
            "/images/products/l-sofa-creamy-design-2.webp",
            "/images/products/l-sofa-creamy-design-3.webp"
        ],
        "price": 60000,
        "compareAt": 70000,
        "rating": 5,
        "reviews": 47,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "stock": 99,
        "sku": "LS-02",
        "featured": true,
        "description": "Experience spacious seating with our premium L Sofa, crafted with high-quality fabric and durable design. Enjoy a 15-year warranty, free delivery in Kathmandu Valley and branch cities, plus nationwide shipping. Grab a Rs. 10,000 discount now! Perfect for modern homes seeking comfort and style.",
        "details": []
    },
    {
        "id": "u-luxury-sofa",
        "vendor": "Sofa One",
        "title": "U Luxury Sofa",
        "category": "Sofa",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "image": "/images/products/u-luxury-sofa-0.webp",
        "gallery": [
            "/images/products/u-luxury-sofa-1.webp",
            "/images/products/u-luxury-sofa-2.webp",
            "/images/products/u-luxury-sofa-3.webp"
        ],
        "price": 99000,
        "compareAt": 120000,
        "rating": 4,
        "reviews": 48,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 100,
        "sku": "US-01",
        "featured": false,
        "description": "Get a stylish U-shaped sofa with free table, 8 cushions, and 4 mudas. Enjoy free repair or exchange on foam and wood issues for up to 15 years. Nationwide delivery across Nepal!",
        "details": [
            "Free Delivery Across Nepal – Kathmandu, Pokhara, Biratnagar & more",
            "15-Years Warranty – Covers both foam and wood structure",
            "Free Center Table Included",
            "8 Soft Cushions – Free",
            "4 Strong Mudas (Stools) – Free",
            "Free Repair or Exchange for foam or wood issues within 15 years"
        ]
    },
    {
        "id": "luxury-modular-sofa",
        "vendor": "Sofa One",
        "title": "Luxury Modular Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-modular-sofa-0.webp",
        "gallery": [
            "/images/products/luxury-modular-sofa-1.webp",
            "/images/products/luxury-modular-sofa-2.webp",
            "/images/products/luxury-modular-sofa-3.webp"
        ],
        "price": 80000,
        "compareAt": 85000,
        "rating": 4,
        "reviews": 49,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.72 0.01 260)",
            "oklch(0.35 0.01 260)"
        ],
        "stock": 100,
        "sku": "MS-01",
        "featured": false,
        "description": "Modular Sofa – Smart Comfort with 15-Year WarrantyEnjoy premium seating with our Modular Sofa, made from high-quality fabric and hardwood. 15-Year Warranty (foam & wood damage covered) Free Delivery in Kathmandu Valley & Branch Cities All Nepal Delivery Available Rs. 10,000 Discount – Limited Time!Flexible, stylish, an",
        "details": [
            "Customizable Layouts: Arrange the sofa the way you want – L-shape, U-shape, or detached sections.",
            "Space-Smart Design: Ideal for both compact and large rooms.",
            "Modern Aesthetic: Clean lines and neutral tones suit every interior.",
            "Comfort for All: Designed for long hours of relaxation, hosting, or lounging."
        ]
    },
    {
        "id": "modern-convertible-sofa-cum-bed-durable-wood-foam",
        "vendor": "Sofa One",
        "title": "Modern Convertible Sofa Cum Bed – Durable Wood & Foam",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-0.webp",
        "gallery": [
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-1.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-2.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-3.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-4.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-5.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-6.webp"
        ],
        "price": 45000,
        "compareAt": 50000,
        "rating": 5,
        "reviews": 50,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 20,
        "sku": "SCB-03",
        "featured": false,
        "description": "Upgrade your space with this stylish Sofa Cum Bed, designed for comfort and convenience. It easily transforms from a cozy sofa into a spacious bed, making it ideal for small apartments, guest rooms, or modern homes. Built with a sturdy wooden frame and premium foam cushions, this multifunctional piece offers durability",
        "details": [
            "Converts easily from sofa to bed in seconds",
            "Strong and durable wooden frame",
            "High-density foam cushioning for extra comfort",
            "Premium fabric",
            "Easy to clean and maintain",
            "Available in multiple colors and sizes"
        ]
    },
    {
        "id": "debaan-budget-sofa",
        "vendor": "Sofa One",
        "title": "Debaan Budget Sofa",
        "category": "Sofa",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/debaan-budget-sofa-0.webp",
        "gallery": [
            "/images/products/debaan-budget-sofa-1.webp",
            "/images/products/debaan-budget-sofa-2.webp",
            "/images/products/debaan-budget-sofa-3.webp"
        ],
        "price": 12000,
        "compareAt": 15000,
        "rating": 4,
        "reviews": 51,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 100,
        "sku": "DS-01",
        "featured": false,
        "description": "The Debaan Sofa is a stylish, affordable, and customizable 5-seater sofa with a 5-year warranty. Priced at just NPR 12,000, it includes free delivery across Nepal and the option for personalized design, color, and size—even with free home measurement service.",
        "details": []
    },
    {
        "id": "4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame",
        "vendor": "Sofa One",
        "title": "4x6 Apple Design Low Bed – Cheapest Modern Wooden Bed Frame",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "gallery": [
            "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-1.webp",
            "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-2.webp"
        ],
        "price": 13000,
        "compareAt": 15000,
        "rating": 4,
        "reviews": 52,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 30,
        "sku": "LBD-01",
        "featured": false,
        "description": "Upgrade your bedroom with this stylish 4x6 Apple Design Low Bed. Crafted with a sleek wooden finish, it combines modern aesthetics with affordability — perfect for those seeking a budget-friendly yet elegant bed frame.",
        "details": [
            "Size: 4 feet x 6 feet (Standard Single/Small Double Bed)",
            "Material: Durable engineered wood with laminated finish",
            "Design: Modern Apple logo pattern on headboard and side panels",
            "Style: Low-height structure for a minimal, sleek look",
            "Color: Rich woodgrain polish with smooth surface",
            "Easy to clean and maintain"
        ]
    },
    {
        "id": "modern-apple-design-single-low-bed",
        "vendor": "Sofa One",
        "title": "Modern Apple Design Single Low Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/modern-apple-design-single-low-bed-0.webp",
        "gallery": [
            "/images/products/modern-apple-design-single-low-bed-1.webp",
            "/images/products/modern-apple-design-single-low-bed-2.webp"
        ],
        "price": 10000,
        "compareAt": 13000,
        "rating": 5,
        "reviews": 53,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 25,
        "sku": "LBS-01",
        "featured": false,
        "description": "Stylish single low bed with Apple logo design. Made from durable laminated wood with a minimalist modern look — perfect for compact bedrooms.",
        "details": [
            "Elegant low-profile modern design",
            "Crafted from high-quality laminated engineered wood",
            "Distinctive Apple logo design on headboard & footboard",
            "Smooth surface and easy-to-clean finish",
            "Space-saving and sturdy single-size bed",
            "Minimalist look ideal for modern bedrooms"
        ]
    },
    {
        "id": "premium-indian-board-bed",
        "vendor": "Sofa One",
        "title": "Premium Indian Board Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-indian-board-bed-0.webp",
        "gallery": [
            "/images/products/premium-indian-board-bed-1.webp",
            "/images/products/premium-indian-board-bed-2.webp"
        ],
        "price": 60000,
        "compareAt": 70000,
        "rating": 4,
        "reviews": 54,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 25,
        "sku": "DSB-01",
        "featured": false,
        "description": "Stylish and durable double storage bed made from premium Indian board. Features a modern two-tone design, strong build, and 10-year warranty for lasting comfort.",
        "details": [
            "Type: Double Storage Bed",
            "Material: High-quality Indian Board",
            "Design: Modern two-tone style with geometric detailing",
            "Storage: Spacious under-bed compartments for clothes, bedding & essentials",
            "Finish: Smooth laminated surface, scratch-resistant",
            "Durability: Strong frame with 10-year warranty"
        ]
    },
    {
        "id": "premium-pure-sisau-king-size-bed",
        "vendor": "Sofa One",
        "title": "Premium Pure Sisau King Size Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-pure-sisau-king-size-bed-0.webp",
        "gallery": [
            "/images/products/premium-pure-sisau-king-size-bed-1.webp",
            "/images/products/premium-pure-sisau-king-size-bed-2.webp"
        ],
        "price": 70000,
        "compareAt": 75000,
        "rating": 4,
        "reviews": 55,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "KSB",
        "featured": false,
        "description": "Handcrafted 100% Pure Sisau wood king-size bed with elegant carved design and upholstered headrest. Durable, stylish, and built for long-lasting luxury.",
        "details": [
            "Made from 100% Pure Solid Sisau Wood",
            "King Size Dimensions: 7.5ft (Length) x 6.5ft (Width)",
            "Handcrafted carved design on headboard & footboard",
            "Upholstered leather headrest for comfort and elegance",
            "Strong, sturdy structure for long-term durability",
            "Elegant wood grain finish with natural polish"
        ]
    },
    {
        "id": "pure-sisau-wooden-queen-size-bed",
        "vendor": "Sofa One",
        "title": "Pure Sisau Wooden Queen Size Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/pure-sisau-wooden-queen-size-bed-0.webp",
        "gallery": [
            "/images/products/pure-sisau-wooden-queen-size-bed-1.webp",
            "/images/products/pure-sisau-wooden-queen-size-bed-2.webp"
        ],
        "price": 70000,
        "compareAt": 75000,
        "rating": 5,
        "reviews": 56,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "QSB",
        "featured": false,
        "description": "Handcrafted pure Sisau wood queen-size bed with carved design and soft headrest. Strong, elegant, and built to last — perfect for your dream bedroom.",
        "details": [
            "Crafted from 100% pure Sisau solid wood",
            "Elegant hand-carved headboard and footboard design",
            "Premium natural polish highlighting rich wood texture",
            "Comfortable upholstered headrest",
            "Highly durable and termite-resistant",
            "Strong, stable, and long-lasting construction"
        ]
    },
    {
        "id": "premium-royal-bed",
        "vendor": "Sofa One",
        "title": "Premium Royal Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-royal-bed-0.webp",
        "gallery": [
            "/images/products/premium-royal-bed-1.webp",
            "/images/products/premium-royal-bed-2.webp",
            "/images/products/premium-royal-bed-3.webp",
            "/images/products/premium-royal-bed-4.webp",
            "/images/products/premium-royal-bed-5.webp"
        ],
        "price": 90000,
        "compareAt": 100000,
        "rating": 4,
        "reviews": 57,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 100,
        "sku": "RB-01",
        "featured": true,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern com",
        "details": [
            "Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "Upholstered Panels – Headboard and footboard include fabric or leather upholstery options."
        ]
    },
    {
        "id": "premium-double-storage-bed",
        "vendor": "Sofa One",
        "title": "Premium Double Storage Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-double-storage-bed-0.webp",
        "gallery": [
            "/images/products/premium-double-storage-bed-1.webp",
            "/images/products/premium-double-storage-bed-2.webp"
        ],
        "price": 60000,
        "compareAt": 65000,
        "rating": 5,
        "reviews": 59,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 20,
        "sku": "DSB-02",
        "featured": false,
        "description": "Elegant double storage bed made from durable engineered board. Features dual lift storage, stylish detailing, and a smooth wooden finish — perfect for modern homes.",
        "details": [
            "Strong and durable engineered board construction",
            "Dual-top lift storage for organized living",
            "Elegant dark wood finish with floral metal detailing",
            "Ergonomic headboard for comfort and style",
            "Termite and moisture-resistant body",
            "Suitable for modern bedrooms, apartments, and guest rooms"
        ]
    },
    {
        "id": "premium-wooden-bed",
        "vendor": "Sofa One",
        "title": "Premium Wooden Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-wooden-bed-0.webp",
        "gallery": [
            "/images/products/premium-wooden-bed-1.webp",
            "/images/products/premium-wooden-bed-2.webp"
        ],
        "price": 44000,
        "compareAt": 47000,
        "rating": 4,
        "reviews": 60,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 20,
        "sku": "QS-01",
        "featured": false,
        "description": "Spacious and durable wooden bed made with premium mixed woods. Ideal for homes, hotels, or guest houses. Free delivery included.",
        "details": [
            "High-Quality Mixed Wood Construction: Made from durable and strong mixed woods, this bed offers excellent strength and long-lasting performance. The quality materials ensure minimal wear and tear over time.",
            "Elegant and Timeless Design: The design suits both modern and traditional interiors, making it a perfect choice for bedrooms in homes, hotels, and guest houses.",
            "Spacious Structure: The bed is designed with enough space to provide maximum comfort for a good night's sleep. Ideal for individuals, couples, or guests.",
            "Smooth Finish and Craftsmanship: Carefully crafted with attention to detail, the bed has a fine finish that enhances its overall aesthetic appeal and adds elegance to any room.",
            "Sturdy and Stable Frame: The strong base ensures stability and safety, reducing noise or movement while sleeping.",
            "Free Delivery Service: Enjoy the convenience of free delivery right to your doorstep, saving you time and extra cost."
        ]
    },
    {
        "id": "luxury-royal-bed",
        "vendor": "Sofa One",
        "title": "Luxury Royal Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-royal-bed-0.webp",
        "gallery": [
            "/images/products/luxury-royal-bed-1.webp",
            "/images/products/luxury-royal-bed-2.webp",
            "/images/products/luxury-royal-bed-3.webp",
            "/images/products/luxury-royal-bed-4.webp",
            "/images/products/luxury-royal-bed-5.webp"
        ],
        "price": 90000,
        "compareAt": 100000,
        "rating": 4,
        "reviews": 61,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 5,
        "sku": "RB-02",
        "featured": false,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern com",
        "details": [
            "Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "Upholstered Panels – Headboard and footboard include fabric or leather upholstery options."
        ]
    },
    {
        "id": "elegant-hydraulic-storage-double-bed",
        "vendor": "Sofa One",
        "title": "Elegant Hydraulic Storage Double Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/elegant-hydraulic-storage-double-bed-0.webp",
        "gallery": [
            "/images/products/elegant-hydraulic-storage-double-bed-1.webp",
            "/images/products/elegant-hydraulic-storage-double-bed-2.webp"
        ],
        "price": 70000,
        "compareAt": 80000,
        "rating": 4,
        "reviews": 63,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 15,
        "sku": "DSB-03",
        "featured": false,
        "description": "Modern hydraulic double bed made from premium Indian teak board. Features large under-bed storage, elegant design, and a 10-year structural warranty.",
        "details": []
    },
    {
        "id": "luxury-white-royal-bed",
        "vendor": "Sofa One",
        "title": "Luxury White Royal Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-white-royal-bed-0.webp",
        "gallery": [
            "/images/products/luxury-white-royal-bed-1.webp",
            "/images/products/luxury-white-royal-bed-2.webp"
        ],
        "price": 90000,
        "compareAt": 100000,
        "rating": 4,
        "reviews": 64,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "stock": 4,
        "sku": "RB-03",
        "featured": false,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern com",
        "details": [
            "Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "Upholstered Panels – Headboard and footboard include fabric or leather upholstery options."
        ]
    },
    {
        "id": "modern-design-double-storage-bed",
        "vendor": "Sofa One",
        "title": "Modern Design Double Storage Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/modern-design-double-storage-bed-0.webp",
        "gallery": [
            "/images/products/modern-design-double-storage-bed-1.webp",
            "/images/products/modern-design-double-storage-bed-2.webp",
            "/images/products/modern-design-double-storage-bed-3.webp"
        ],
        "price": 45000,
        "compareAt": 65000,
        "rating": 4,
        "reviews": 66,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 10,
        "sku": "DSB-03-1",
        "featured": false,
        "description": "Modern 56.5 ft double bed with spacious storage, premium upholstered design, and stylish headboard. Side boxes and mattress must be purchased separately.",
        "details": [
            "Size: 56.5 feet (Standard Double Size)",
            "Premium Upholstered Design with luxurious padded headboard",
            "Large Under-Storage Space for clothes, quilts & bedroom essentials",
            "Durable Wooden Structure for long-lasting stability",
            "Two Side Boxes (Optional): Used for decoration, sold separately",
            "Mattress Sold Separately"
        ]
    },
    {
        "id": "royal-carved-bed",
        "vendor": "Sofa One",
        "title": "Royal Carved Bed",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/royal-carved-bed-0.webp",
        "gallery": [
            "/images/products/royal-carved-bed-1.webp",
            "/images/products/royal-carved-bed-2.webp"
        ],
        "price": 90000,
        "compareAt": 100000,
        "rating": 4,
        "reviews": 67,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 5,
        "sku": "RB-04",
        "featured": false,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern com",
        "details": [
            "Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices."
        ]
    },
    {
        "id": "white-color-luxury-bed",
        "vendor": "Sofa One",
        "title": "White Color Luxury Bed",
        "category": "Bed",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/white-color-luxury-bed-0.webp",
        "gallery": [
            "/images/products/white-color-luxury-bed-1.webp",
            "/images/products/white-color-luxury-bed-2.webp"
        ],
        "price": 45000,
        "compareAt": 65000,
        "rating": 4,
        "reviews": 69,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "stock": 10,
        "sku": "DSB-04",
        "featured": false,
        "description": "Modern 56.5 ft double bed with spacious storage, premium upholstered design, and stylish headboard. Side boxes and mattress must be purchased separately.",
        "details": [
            "Size: 56.5 feet (Standard Double Size)",
            "Premium Upholstered Design with luxurious padded headboard",
            "Large Under-Storage Space for clothes, quilts & bedroom essentials",
            "Durable Wooden Structure for long-lasting stability",
            "Two Side Boxes (Optional): Used for decoration, sold separately",
            "Mattress Sold Separately"
        ]
    },
    {
        "id": "teak-wood-royal-bed-king-size",
        "vendor": "Sofa One",
        "title": "Teak Wood Royal Bed - King Size",
        "category": "Bed",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "image": "/images/products/teak-wood-royal-bed-king-size-0.webp",
        "gallery": [
            "/images/products/teak-wood-royal-bed-king-size-1.webp",
            "/images/products/teak-wood-royal-bed-king-size-2.webp"
        ],
        "price": 170000,
        "compareAt": 200000,
        "rating": 4,
        "reviews": 70,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 2,
        "sku": "RB-05",
        "featured": false,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern com",
        "details": [
            "Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "Upholstered Panels – Headboard and footboard include fabric or leather upholstery options."
        ]
    },
    {
        "id": "apple-design-wardrobe-with-mirror-storage-drawers",
        "vendor": "Sofa One",
        "title": "Apple Design Wardrobe with Mirror & Storage Drawers",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-0.webp",
        "gallery": [
            "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-1.webp",
            "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-2.webp"
        ],
        "price": 14000,
        "compareAt": 18000,
        "rating": 4,
        "reviews": 72,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 30,
        "sku": "1PCSD-01",
        "featured": false,
        "description": "Stylish single-door wooden wardrobe with mirror, drawers, and secure lock. Features Apple design, durable wood build, and elegant glossy finish — perfect for modern compact spaces.",
        "details": [
            "Modern Apple Design: Unique Apple-inspired front pattern adds a classy, tech-inspired vibe to your room decor.",
            "Space-Saving Structure: Single-door design perfect for smaller spaces without compromising storage capacity.",
            "Built-In Mirror: Full-length mirror for daily grooming, adding brightness and depth to your room.",
            "Multi-Storage Layout: Includes a hanging section , internal shelf , lockable compartment , and two deep drawers for accessories or folded clothes.",
            "Durable Construction: Made from high-quality engineered wood with a smooth laminated finish for long-lasting use.",
            "Elegant Finish: Dual-tone beige and black color combination enhances visual appeal."
        ]
    },
    {
        "id": "luxury-double-door-2pcs-wooden-daraz",
        "vendor": "Sofa One",
        "title": "Luxury Double Door 2PCS Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/luxury-double-door-2pcs-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/luxury-double-door-2pcs-wooden-daraz-1.webp",
            "/images/products/luxury-double-door-2pcs-wooden-daraz-2.webp"
        ],
        "price": 24000,
        "compareAt": 28000,
        "rating": 4,
        "reviews": 73,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 30,
        "sku": "2PCSD-01",
        "featured": false,
        "description": "Modern 2-door wooden wardrobe with mirror, LED lighting, drawers, and elegant wave design. Durable, stylish, and ideal for contemporary bedrooms.",
        "details": [
            "Premium 2-Door Design: Elegant and symmetrical layout featuring a modern dual-door system for better organization and convenience.",
            "Built-In LED Lighting: Soft, energy-efficient LED lights inside the wardrobe illuminate your clothes and accessories for an effortless experience, even in low light.",
            "Spacious Storage Sections: Includes multiple shelves , a hanging rod , and two lower drawers to store clothes, bedding, and personal items neatly.",
            "Attached Mirror Panel: A full-size mirror on the front door enhances functionality and adds brightness and depth to your room.",
            "Contemporary Finish: Smooth woodgrain laminate in beige tones with stylish dark-brown wave accents for a unique designer appeal.",
            "Durable Construction: Made from high-quality engineered wood , offering strength, stability, and long-lasting performance."
        ]
    },
    {
        "id": "elegant-3pcs-sisau-finish-wooden-daraz",
        "vendor": "Sofa One",
        "title": "Elegant 3PCS Sisau Finish Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-1.webp",
            "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-2.webp"
        ],
        "price": 45000,
        "compareAt": 50000,
        "rating": 5,
        "reviews": 74,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "3PCSD-01",
        "featured": false,
        "description": "Modern 3PCS Sisau Finish Wooden Daraz with mirror, designer carving, glass center, and three drawers — a perfect blend of elegance and everyday functionality.",
        "details": [
            "Triple Door Design: Spacious 3PCS layout offers versatile storage for clothes, accessories, and valuables.",
            "High-Quality Finish: Beautiful Sisau-style glossy polish for a timeless and rich wooden look.",
            "Full-Length Mirror: Convenient mirror on one side for daily use and added visual depth.",
            "Designer Carving: Unique white floral and bird design gives a modern decorative appeal.",
            "Ample Storage Space: Multiple shelves and sections, including a lockable safe unit for security.",
            "Three Bottom Drawers: Smooth-sliding drawers for extra organization and storage ease."
        ]
    },
    {
        "id": "4pcs-premium-sisau-wooden-daraz",
        "vendor": "Sofa One",
        "title": "4PCS Premium Sisau Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/4pcs-premium-sisau-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/4pcs-premium-sisau-wooden-daraz-1.webp",
            "/images/products/4pcs-premium-sisau-wooden-daraz-2.webp"
        ],
        "price": 85000,
        "compareAt": 90000,
        "rating": 4,
        "reviews": 75,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 20,
        "sku": "4PCSD-1",
        "featured": true,
        "description": "Elegant 4PCS Sisau Wooden Daraz with mirror, drawers, and carved detailing — strong, stylish, and built for modern Nepali homes.",
        "details": [
            "Elegant 4PCS Design: Thoughtfully divided sections with top storage cabinets, main compartments, and lower drawers.",
            "Mirror Door Feature: A full-length mirror on the center door adds convenience for daily grooming.",
            "Rich Wooden Finish: Natural Sisau texture with a glossy polish enhances your room’s aesthetic appeal.",
            "Spacious Interior: Ample space for clothes, accessories, valuables, and more — perfect for organized living.",
            "Premium Hardware: Smooth metal handles, durable locks, and strong hinges ensure lasting reliability.",
            "Intricate Carving Details: Artistic handcrafted carvings on each panel add a royal and luxurious look."
        ]
    },
    {
        "id": "4-door-royal-sisau-darz",
        "vendor": "Sofa One",
        "title": "4 Door Royal Sisau Darz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/4-door-royal-sisau-darz-0.webp",
        "gallery": [
            "/images/products/4-door-royal-sisau-darz-1.webp"
        ],
        "price": 110000,
        "rating": 4,
        "reviews": 76,
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 4,
        "sku": "RD-01",
        "featured": false,
        "description": "The 4 Door Royal Sisau Daraz is a premium, durable, and stylish wardrobe designed with a rich sisau wood finish. It offers spacious storage, secure locking, and smooth functionality—perfect for modern homes seeking elegance and long-lasting quality.",
        "details": [
            "Premium royal sisau wood texture with elegant dark finish",
            "Large 5 by 6.5 feet size for maximum storage",
            "4-door wardrobe design ideal for family bedrooms",
            "Strong, long-lasting wooden structure",
            "Smooth opening with high-quality hinges",
            "Secure central locking system for valuables"
        ]
    },
    {
        "id": "1pcs-modern-laminated-wooden-daraz",
        "vendor": "Sofa One",
        "title": "1PCS Modern Laminated Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/1pcs-modern-laminated-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/1pcs-modern-laminated-wooden-daraz-1.webp",
            "/images/products/1pcs-modern-laminated-wooden-daraz-2.webp"
        ],
        "price": 14000,
        "compareAt": 18000,
        "rating": 5,
        "reviews": 77,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 30,
        "sku": "1PCSD-02",
        "featured": false,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms.",
        "details": [
            "1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic.",
            "Durable Construction: Built with strong engineered wood for long-lasting performance."
        ]
    },
    {
        "id": "classic-2-pcs-sisau-wood-double-door-daraz",
        "vendor": "Sofa One",
        "title": "Classic 2 PCS Sisau Wood Double Door Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-0.webp",
        "gallery": [
            "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-1.webp",
            "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-2.webp"
        ],
        "price": 42000,
        "compareAt": 45000,
        "rating": 4,
        "reviews": 78,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 15,
        "sku": "2PCSD-02",
        "featured": false,
        "description": "Premium Sisau wood double door wardrobe with dual drawers and mirror — handcrafted for elegance, durability, and organized storage. A timeless addition to your bedroom.",
        "details": [
            "Premium Material: Made from 100% Sisau wood , known for its longevity, termite resistance, and natural grain texture.",
            "Double Door Design: Offers ample storage for clothing, accessories, and essentials.",
            "Built-in Mirror: Elegant full-length mirror for daily use and added room aesthetics.",
            "Spacious Compartments: Multiple shelves and hanging space for organized storage.",
            "Dual Bottom Drawers: Ideal for extra storage – from linens to seasonal wear.",
            "Lockable Section: Comes with secure lock & key for personal valuables."
        ]
    },
    {
        "id": "3pcs-modern-laminated-wooden-daraz",
        "vendor": "Sofa One",
        "title": "3PCS Modern Laminated Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/3pcs-modern-laminated-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/3pcs-modern-laminated-wooden-daraz-1.webp",
            "/images/products/3pcs-modern-laminated-wooden-daraz-2.webp"
        ],
        "price": 45000,
        "compareAt": 50000,
        "rating": 4,
        "reviews": 79,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "3PCSD-03",
        "featured": false,
        "description": "3PCS Modern Laminated Wooden Daraz with mirror, drawers & elegant white-brown finish — stylish, durable, and perfect for bedrooms.",
        "details": [
            "3PCS Multi-Functional Design: Center mirror section with multiple storage compartments and drawers.",
            "Premium Laminated Finish: Elegant white and brown tone that adds a luxurious touch to your bedroom.",
            "Spacious Storage: Ample compartments for clothes, accessories, and personal items.",
            "Smooth Functionality: Quality hinges, handles, and lock system for daily convenience.",
            "Mirror Section: Built-in mirror for grooming and dressing needs.",
            "Elegant Door Design: Artistic oval and floral patterns add charm and sophistication."
        ]
    },
    {
        "id": "5-door-sisau-royal-daraz",
        "vendor": "Sofa One",
        "title": "5 Door Sisau Royal Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/5-door-sisau-royal-daraz-0.webp",
        "gallery": [
            "/images/products/5-door-sisau-royal-daraz-1.webp",
            "/images/products/5-door-sisau-royal-daraz-2.webp"
        ],
        "price": 118000,
        "rating": 5,
        "reviews": 80,
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 4,
        "sku": "RD-02",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture.",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors"
        ]
    },
    {
        "id": "1pcs-peacock-design-modern-wooden-daraz",
        "vendor": "Sofa One",
        "title": "1PCS Peacock Design Modern Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/1pcs-peacock-design-modern-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/1pcs-peacock-design-modern-wooden-daraz-1.webp",
            "/images/products/1pcs-peacock-design-modern-wooden-daraz-2.webp"
        ],
        "price": 14000,
        "compareAt": 18000,
        "rating": 4,
        "reviews": 81,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 30,
        "sku": "1PCSD-03",
        "featured": false,
        "description": "1PCS Peacock Design Wooden Daraz with mirror, drawers, and artistic carving. Elegant dual-tone finish and premium storage solution for modern bedrooms.",
        "details": [
            "Exclusive Peacock Carving Design: Elegant, artistic, and eye-catching centerpiece for your bedroom.",
            "1PCS Compact Unit: Space-saving design perfect for urban and modern homes.",
            "Full-Length Mirror: Convenient for dressing and grooming.",
            "Ample Storage Space: Two main compartments and dual bottom drawers for clothes, accessories & essentials.",
            "Premium Finish: Dual-tone light and dark laminate for a classy, modern appearance.",
            "Durable Build Quality: Made from high-grade laminated engineered wood."
        ]
    },
    {
        "id": "new-dressing-daraz",
        "vendor": "Sofa One",
        "title": "New Dressing Daraz",
        "category": "Wardrobe",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/new-dressing-daraz-0.webp",
        "gallery": [
            "/images/products/new-dressing-daraz-1.webp",
            "/images/products/new-dressing-daraz-2.webp"
        ],
        "price": 22999,
        "compareAt": 28000,
        "rating": 4,
        "reviews": 82,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 10,
        "sku": "2PCSD-03",
        "featured": false,
        "description": "This 2 Pcs Wooden Daraj with Dressing features a spacious wardrobe and a mirror dressing unit, offering smart storage, durability, and a stylish wooden finish for modern bedrooms.",
        "details": [
            "2 Pcs wooden daraj set with dressing mirror",
            "Full-length mirror for daily grooming",
            "Multiple shelves for organized storage",
            "Spacious hanging section for clothes",
            "Smooth sliding drawers for accessories",
            "Strong locks and durable metal handles"
        ]
    },
    {
        "id": "3pcs-premium-sisau-wooden-daraz",
        "vendor": "Sofa One",
        "title": "3PCS Premium Sisau Wooden Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/3pcs-premium-sisau-wooden-daraz-0.webp",
        "gallery": [
            "/images/products/3pcs-premium-sisau-wooden-daraz-1.webp",
            "/images/products/3pcs-premium-sisau-wooden-daraz-2.webp"
        ],
        "price": 60000,
        "compareAt": 70000,
        "rating": 5,
        "reviews": 12,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "3PCSD-02",
        "featured": false,
        "description": "Stylish 3PCS Sisau Wooden Daraz with glass doors, drawers, and elegant detailing — durable, spacious, and perfect for modern Nepali homes.",
        "details": [
            "Premium Sisau Wood Build: Crafted from 100% solid Sisau wood known for its strength, shine, and long life.",
            "3PCS Design: Central glass door section with side compartments for better organization.",
            "Natural Glossy Finish: Beautifully polished to bring out the natural wood grains and warmth of Sisau.",
            "Spacious Storage: Includes top cabinets, middle compartments, and lower drawers for multipurpose use.",
            "Metal Handles & Locks: Smooth and durable fittings for a secure and easy experience.",
            "Elegant Design: Subtle curves and symmetry give it a modern yet traditional Nepali furniture appeal."
        ]
    },
    {
        "id": "4-door-royal-daraz-with-mirror",
        "vendor": "Sofa One",
        "title": "4 Door Royal Daraz with Mirror",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/4-door-royal-daraz-with-mirror-0.webp",
        "gallery": [
            "/images/products/4-door-royal-daraz-with-mirror-1.webp",
            "/images/products/4-door-royal-daraz-with-mirror-2.webp"
        ],
        "price": 110000,
        "rating": 4,
        "reviews": 13,
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 7,
        "sku": "RD-03",
        "featured": false,
        "description": "The 4 Door Royal Daraz with Mirror offers elegance, durability, and spacious storage with a premium sisau finish. Its center mirror adds convenience and enhances the overall bedroom aesthetic.",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "4-door wardrobe design ideal for small to medium bedrooms",
            "Center full-size mirror for grooming convenience",
            "Strong, long-lasting build quality",
            "Smooth door movement with heavy-duty hinges",
            "Secure locking system for added safety"
        ]
    },
    {
        "id": "premium-looks-1pcs-daraz",
        "vendor": "Sofa One",
        "title": "Premium Looks 1PCS Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/premium-looks-1pcs-daraz-0.webp",
        "gallery": [
            "/images/products/premium-looks-1pcs-daraz-1.webp"
        ],
        "price": 14000,
        "compareAt": 18000,
        "rating": 4,
        "reviews": 14,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 10,
        "sku": "1PCSD - 04",
        "featured": false,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms.",
        "details": [
            "Size : 3ft by 6ft",
            "1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic."
        ]
    },
    {
        "id": "wooden-2pcs-daraj-with-dressing",
        "vendor": "Sofa One",
        "title": "Wooden 2PCS Daraj with Dressing",
        "category": "Wardrobe",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/wooden-2pcs-daraj-with-dressing-0.webp",
        "gallery": [
            "/images/products/wooden-2pcs-daraj-with-dressing-1.webp",
            "/images/products/wooden-2pcs-daraj-with-dressing-2.webp"
        ],
        "price": 24000,
        "compareAt": 28000,
        "rating": 5,
        "reviews": 15,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 10,
        "sku": "2PCSD-04",
        "featured": false,
        "description": "This 2 Pcs Wooden Daraj with Dressing features a spacious wardrobe and a mirror dressing unit, offering smart storage, durability, and a stylish wooden finish for modern bedrooms.",
        "details": [
            "2 Pcs wooden daraj set with dressing mirror",
            "Full-length mirror for daily grooming",
            "Multiple shelves for organized storage",
            "Spacious hanging section for clothes",
            "Smooth sliding drawers for accessories",
            "Strong locks and durable metal handles"
        ]
    },
    {
        "id": "wooden-daraj-with-dressing",
        "vendor": "Sofa One",
        "title": "Wooden Daraj with Dressing",
        "category": "Wardrobe",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/wooden-daraj-with-dressing-0.webp",
        "gallery": [
            "/images/products/wooden-daraj-with-dressing-1.webp",
            "/images/products/wooden-daraj-with-dressing-2.webp"
        ],
        "price": 48000,
        "compareAt": 52000,
        "rating": 4,
        "reviews": 16,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 12,
        "sku": "3PCSD-04",
        "featured": false,
        "description": "3PCS Modern Laminated Wooden Daraz with mirror, drawers & elegant white-brown finish — stylish, durable, and perfect for bedrooms.",
        "details": [
            "3PCS Multi-Functional Design: Center mirror section with multiple storage compartments and drawers.",
            "Premium Laminated Finish: Elegant white and brown tone that adds a luxurious touch to your bedroom.",
            "Spacious Storage: Ample compartments for clothes, accessories, and personal items.",
            "Smooth Functionality: Quality hinges, handles, and lock system for daily convenience.",
            "Mirror Section: Built-in mirror for grooming and dressing needs.",
            "Elegant Door Design: Artistic oval and floral patterns add charm and sophistication."
        ]
    },
    {
        "id": "luxury-5-door-royal-daraz",
        "vendor": "Sofa One",
        "title": "Luxury 5 Door Royal Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/luxury-5-door-royal-daraz-0.webp",
        "gallery": [
            "/images/products/luxury-5-door-royal-daraz-1.webp",
            "/images/products/luxury-5-door-royal-daraz-2.webp"
        ],
        "price": 118000,
        "rating": 4,
        "reviews": 17,
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 5,
        "sku": "RD-04",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture.",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors"
        ]
    },
    {
        "id": "plain-single-daraz",
        "vendor": "Sofa One",
        "title": "Plain Single Daraz",
        "category": "Wardrobe",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/plain-single-daraz-0.webp",
        "gallery": [
            "/images/products/plain-single-daraz-1.webp"
        ],
        "price": 14000,
        "compareAt": 18000,
        "rating": 5,
        "reviews": 18,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 15,
        "sku": "1PCSD - 05",
        "featured": false,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms.",
        "details": [
            "Size : 3ft by 6ft",
            "1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic."
        ]
    },
    {
        "id": "elegant-3pcs-sisau-daraz",
        "vendor": "Sofa One",
        "title": "Elegant 3PCS Sisau Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/elegant-3pcs-sisau-daraz-0.webp",
        "gallery": [
            "/images/products/elegant-3pcs-sisau-daraz-1.webp",
            "/images/products/elegant-3pcs-sisau-daraz-2.webp",
            "/images/products/elegant-3pcs-sisau-daraz-3.webp"
        ],
        "price": 68000,
        "compareAt": 75000,
        "rating": 4,
        "reviews": 19,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 18,
        "sku": "3PCSD-05",
        "featured": false,
        "description": "Stylish 3PCS Sisau Wooden Daraz with glass doors, drawers, and elegant detailing — durable, spacious, and perfect for modern Nepali homes.",
        "details": [
            "Premium Sisau Wood Build: Crafted from 100% solid Sisau wood known for its strength, shine, and long life.",
            "3PCS Design: Central glass door section with side compartments for better organization.",
            "Natural Glossy Finish: Beautifully polished to bring out the natural wood grains and warmth of Sisau.",
            "Spacious Storage: Includes top cabinets, middle compartments, and lower drawers for multipurpose use.",
            "Metal Handles & Locks: Smooth and durable fittings for a secure and easy experience.",
            "Elegant Design: Subtle curves and symmetry give it a modern yet traditional Nepali furniture appeal."
        ]
    },
    {
        "id": "premium-5-door-royal-daraz",
        "vendor": "Sofa One",
        "title": "Premium 5 Door Royal Daraz",
        "category": "Wardrobe",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/premium-5-door-royal-daraz-0.webp",
        "gallery": [
            "/images/products/premium-5-door-royal-daraz-1.webp",
            "/images/products/premium-5-door-royal-daraz-2.webp"
        ],
        "price": 118000,
        "rating": 4,
        "reviews": 20,
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 10,
        "sku": "SH-WARDROBE",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture.",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors"
        ]
    },
    {
        "id": "affordable-4-seater-round-wooden-dining-tabl",
        "vendor": "Sofa One",
        "title": "Affordable 4-Seater Round Wooden Dining Tabl",
        "category": "Dining Table",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/affordable-4-seater-round-wooden-dining-tabl-0.webp",
        "gallery": [
            "/images/products/affordable-4-seater-round-wooden-dining-tabl-1.webp",
            "/images/products/affordable-4-seater-round-wooden-dining-tabl-2.webp"
        ],
        "price": 15000,
        "compareAt": 21000,
        "rating": 5,
        "reviews": 21,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "CDT-01",
        "featured": false,
        "description": "Stylish 4-seater round dining table made from polished hardwood. Durable, space-saving, and ideal for everyday family use at an affordable price.",
        "details": [
            "Premium Hardwood Build: Crafted from durable, high-quality polished hardwood for long-lasting use.",
            "Elegant Glossy Finish: Smooth, shiny surface with a natural wood texture that resists stains and scratches.",
            "Compact & Space-Saving Design: Perfect for small dining spaces, family kitchens, or apartments.",
            "4 Comfortable Chairs: Comes with four strong, cushioned chairs that offer superior comfort and support.",
            "Easy to Clean: Simply wipe with a damp or dry cloth to maintain the polished shine.",
            "Affordable & Durable: Combines quality craftsmanship with a price that fits every budget."
        ]
    },
    {
        "id": "6-seater-round-sisau-wood-dining-table",
        "vendor": "Sofa One",
        "title": "6-Seater Round Sisau Wood Dining Table",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/6-seater-round-sisau-wood-dining-table-0.webp",
        "gallery": [
            "/images/products/6-seater-round-sisau-wood-dining-table-1.webp",
            "/images/products/6-seater-round-sisau-wood-dining-table-2.webp",
            "/images/products/6-seater-round-sisau-wood-dining-table-3.webp"
        ],
        "price": 42000,
        "compareAt": 50000,
        "rating": 4,
        "reviews": 22,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "SDT-02",
        "featured": false,
        "description": "Beautiful 6-seater round dining table made from solid Sisau wood with cushioned chairs. Elegant design, durable build, and perfect for family dining spaces.",
        "details": [
            "Material: 100% Solid Sisau Wood (Sheesham)",
            "Seating Capacity: 6 Persons",
            "Table Design: Elegant Round Shape with Polished Finish",
            "Chair Design: Stylish Back Support with Soft Cushioned Seats",
            "Finish: Natural Wooden Texture with Smooth Polish",
            "Durability: Resistant to wear and easy to maintain"
        ]
    },
    {
        "id": "royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top",
        "vendor": "Sofa One",
        "title": "Royal Marble Round Dining Table – 4 Seater Wooden Base | Elegant White Stone Top",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-0.webp",
        "gallery": [
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-1.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-2.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-3.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-4.webp"
        ],
        "price": 110000,
        "compareAt": 120000,
        "rating": 4,
        "reviews": 23,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "stock": 1,
        "sku": "RD-02-1",
        "featured": false,
        "description": "Luxurious 4-seater Royal Dining Table with a smooth white marble top and sturdy hardwood frame. Comfortable cushioned chairs, perfect for compact and elegant dining areas.",
        "details": [
            "Premium Marble Top: Smooth, white marble surface with natural texture and elegant finish",
            "Sturdy Hardwood Frame: Durable base crafted for strength and stability",
            "4 Comfortable Chairs: Cushioned seats with supportive wooden backs and elegant detailing",
            "Timeless Look: Neutral color palette fits with both traditional and contemporary interiors",
            "Easy to Clean Surface: Marble top resists stains and is easy to wipe clean",
            "Space-Saving Design: Round table suitable for smaller dining areas or kitchens"
        ]
    },
    {
        "id": "8-seater-round-royal-dining-sets",
        "vendor": "Sofa One",
        "title": "8 Seater Round Royal Dining Sets",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/8-seater-round-royal-dining-sets-0.webp",
        "gallery": [
            "/images/products/8-seater-round-royal-dining-sets-1.webp",
            "/images/products/8-seater-round-royal-dining-sets-2.webp",
            "/images/products/8-seater-round-royal-dining-sets-3.webp",
            "/images/products/8-seater-round-royal-dining-sets-4.webp",
            "/images/products/8-seater-round-royal-dining-sets-5.webp"
        ],
        "price": 160000,
        "compareAt": 170000,
        "rating": 5,
        "reviews": 24,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 9,
        "sku": "RD-01-1",
        "featured": true,
        "description": "Elegant and durable 8-seater Royal Round Dining Table with a smooth 360 rotating center for easy serving. Crafted from premium wood with cushioned chairs – perfect for stylish family dining.",
        "details": [
            "360 Rotating Center Tray (Lazy Susan): Effortlessly serve food across the table without reaching over others.",
            "Seating Capacity: Comfortable seating for 8 people , ideal for big families or gatherings.",
            "Premium Solid Wood Construction: Built with durable hardwood for long-term strength and stability.",
            "Luxurious Look: Rich walnut polish and upholstered beige chairs that add elegance to any room.",
            "Comfort Cushioned Chairs: Soft, ergonomic padding for extended sitting comfort.",
            "Sturdy Central Pedestal Base: Enhances legroom and supports weight evenly."
        ]
    },
    {
        "id": "premium-4-seater-round-sisau-wood-dining-table",
        "vendor": "Sofa One",
        "title": "Premium 4-Seater Round Sisau Wood Dining Table",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-4-seater-round-sisau-wood-dining-table-0.webp",
        "gallery": [
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-1.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-2.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-3.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-4.webp"
        ],
        "price": 32000,
        "compareAt": 40000,
        "rating": 4,
        "reviews": 25,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "SDT-01",
        "featured": false,
        "description": "Stylish 4-seater Sisau wood dining table with cushioned chairs and curved back support. Durable, elegant, and perfect for modern Nepali homes.",
        "details": [
            "High-Quality Sisau Wood: Made from solid Sisau hardwood, ensuring superior strength and long-lasting durability.",
            "Elegant Round Design: Smooth, space-efficient table shape ideal for small to medium dining spaces.",
            "Comfortable Back-Support Chairs: Ergonomic chairs with curved wooden slats and padded leatherette seats for maximum comfort.",
            "Handcrafted Detailing: Beautiful wood grain pattern and natural polish that highlight the craftsmanship.",
            "Stable & Sturdy Base: Thick pedestal design ensures reliable support and balance.",
            "Mid-Range Price Point: Offers premium quality and design at a moderate price — great value for money."
        ]
    },
    {
        "id": "elegant-6-seater-rectangular-sisau-wood-dining-table-set",
        "vendor": "Sofa One",
        "title": "Elegant 6-Seater Rectangular Sisau Wood Dining Table Set",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-0.webp",
        "gallery": [
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-1.webp",
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-2.webp",
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-3.webp"
        ],
        "price": 42000,
        "compareAt": 50000,
        "rating": 4,
        "reviews": 26,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "SDT-03",
        "featured": false,
        "description": "Stylish 6-seater rectangular dining table made from solid Sisau wood with cushioned chairs. Strong, elegant, and ideal for family dining or gatherings.",
        "details": [
            "Material: 100% Solid Sisau Wood",
            "Design: Rectangular Dining Table with Smooth Rounded Edges",
            "Seating Capacity: 6 Persons",
            "Chair Design: Stylish Vertical Slat Backrest with Padded Cushions",
            "Finish: Premium Polish Highlighting Natural Wood Grain",
            "Durability: Termite-resistant, strong, and long-lasting"
        ]
    },
    {
        "id": "4-seater-sisau-dining-set",
        "vendor": "Sofa One",
        "title": "4 Seater Sisau Dining Set",
        "category": "Dining Table",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "image": "/images/products/4-seater-sisau-dining-set-0.webp",
        "gallery": [
            "/images/products/4-seater-sisau-dining-set-1.webp",
            "/images/products/4-seater-sisau-dining-set-2.webp"
        ],
        "price": 32000,
        "compareAt": 35000,
        "rating": 5,
        "reviews": 27,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 13,
        "sku": "FDT-03",
        "featured": false,
        "description": "This Premium 4-Seater Square Sisau Wood Dining Table Set offers durability, comfort, and elegant design. A perfect mid-range dining solution with solid wood craftsmanship and cushioned seating.",
        "details": [
            "Solid Sisau wood construction for strength and durability",
            "Square table design for balanced seating and space efficiency",
            "Smooth polished finish with visible natural wood grain",
            "Ergonomic chairs with curved back support",
            "Comfortable cushioned seats for extended seating",
            "Handcrafted detailing with traditional aesthetics"
        ]
    },
    {
        "id": "6-seater-round-wooden-dining-set",
        "vendor": "Sofa One",
        "title": "6-Seater Round Wooden Dining Set",
        "category": "Dining Table",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/6-seater-round-wooden-dining-set-0.webp",
        "gallery": [
            "/images/products/6-seater-round-wooden-dining-set-1.webp",
            "/images/products/6-seater-round-wooden-dining-set-2.webp",
            "/images/products/6-seater-round-wooden-dining-set-3.webp"
        ],
        "price": 22000,
        "compareAt": 30000,
        "rating": 4,
        "reviews": 28,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 4,
        "sku": "SDT-01-1",
        "featured": false,
        "description": "Premium 6-seater round wooden dining table set made from polished hardwood with cushioned chairs, glossy finish, and compact space-saving design.",
        "details": []
    },
    {
        "id": "modern-55-inch-wooden-tv-cabinet",
        "vendor": "Sofa One",
        "title": "Modern 55 Inch Wooden TV Cabinet",
        "category": "TV Racks",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/modern-55-inch-wooden-tv-cabinet-0.webp",
        "gallery": [
            "/images/products/modern-55-inch-wooden-tv-cabinet-1.webp",
            "/images/products/modern-55-inch-wooden-tv-cabinet-2.webp"
        ],
        "price": 65000,
        "compareAt": 70000,
        "rating": 4,
        "reviews": 29,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "TVC-03",
        "featured": false,
        "description": "Stylish 55-inch wooden TV cabinet with glass display shelves, ample storage, and a modern dual-tone finish — perfect for elegant Nepali homes.",
        "details": [
            "Premium Build Quality: Made from strong and high-quality engineered wood , ensuring long-lasting durability and a refined finish.",
            "Perfect Fit for 55-Inch TVs: Spacious central area designed to comfortably accommodate up to a 55-inch LED or Smart TV.",
            "Elegant Dual-Tone Design: Features a stylish cream and dark grey combination , giving your interior a sophisticated and modern touch.",
            "Ample Storage Space: Equipped with six lower cabinets , two drawers , and multiple glass-door display shelves — perfect for books, dcor, and accessories.",
            "Modern Glass Display Units: Transparent glass panels on both sides and upper sections allow elegant display of collectibles or decorative items.",
            "Functional Layout: A well-organized design with open and closed storage options — ideal for maintaining a clean, clutter-free entertainment setup."
        ]
    },
    {
        "id": "double-door-shoe-rack",
        "vendor": "Sofa One",
        "title": "Double Door Shoe Rack",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/double-door-shoe-rack-0.webp",
        "gallery": [
            "/images/products/double-door-shoe-rack-1.webp"
        ],
        "price": 11500,
        "compareAt": 15000,
        "rating": 5,
        "reviews": 30,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 13,
        "sku": "SR-01",
        "featured": false,
        "description": "This door shoe rack with ventilation offers organized, dust-free storage for 8+ pairs of shoes and slippers. Durable, compact, and stylish—perfect for any home.",
        "details": [
            "Holds 8+ pairs of shoes and slippers",
            "Closed door design for dust-free storage",
            "Ventilation panels for airflow and odor control",
            "Strong and durable construction",
            "Compact size, suitable for small spaces",
            "Modern and elegant appearance"
        ]
    },
    {
        "id": "premium-tesa-board-kitchen-showcase-rack",
        "vendor": "Sofa One",
        "title": "Premium Tesa Board Kitchen Showcase Rack",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-tesa-board-kitchen-showcase-rack-0.webp",
        "gallery": [
            "/images/products/premium-tesa-board-kitchen-showcase-rack-1.webp",
            "/images/products/premium-tesa-board-kitchen-showcase-rack-2.webp"
        ],
        "price": 42000,
        "compareAt": 50000,
        "rating": 4,
        "reviews": 31,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 25,
        "sku": "KC-01",
        "featured": false,
        "description": "Durable Tesa board kitchen showcase with glass doors, ample storage, and 10-year warranty. Perfect for organizing crockery and utensils in style.",
        "details": [
            "Made from Indian Tesa Board: High-quality waterproof and termite-resistant Tesa board ensures long-lasting durability and strength.",
            "10-Year Warranty: Guaranteed performance and quality backed by Sofa One Kathmandu’s 10-year warranty.",
            "Dual-Level Storage: Upper section with transparent glass doors for crockery display and lower cabinets for pots, pans, and utensils.",
            "Elegant Modern Design: Sleek white body with black top border — a stylish fit for modern Nepali modular kitchens.",
            "Ample Storage Capacity: Multiple adjustable shelves, smooth hinges, and secure doors make it practical and easy to use.",
            "Easy to Clean: Glossy laminated surface resists stains and moisture, perfect for daily kitchen use in Nepal."
        ]
    },
    {
        "id": "premium-wooden-computer-table",
        "vendor": "Sofa One",
        "title": "Premium Wooden Computer Table",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/premium-wooden-computer-table-0.webp",
        "gallery": [
            "/images/products/premium-wooden-computer-table-1.webp"
        ],
        "price": 9000,
        "compareAt": 15000,
        "rating": 4,
        "reviews": 32,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 20,
        "sku": "CT-01",
        "featured": false,
        "description": "Stylish and durable wooden computer table with 3 drawers, spacious top, and elegant dark finish — perfect for home or office use.",
        "details": [
            "Spacious Work Surface: Large tabletop perfect for laptops, desktops, and office accessories.",
            "3 Functional Drawers: Keep files, documents, and stationery neatly organized.",
            "Smooth Wooden Finish: Elegant dark tone with polished texture that complements any interior.",
            "Sturdy Construction: Built with high-quality engineered wood for long-lasting durability.",
            "Ergonomic Design: Ample leg space ensures comfort during long working hours.",
            "Multi-purpose Use: Ideal for studying, computing, or office work."
        ]
    },
    {
        "id": "modern-wooden-dressing-table-with-mirror-and-storage",
        "vendor": "Sofa One",
        "title": "Modern Wooden Dressing Table with Mirror and Storage",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-0.webp",
        "gallery": [
            "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-1.webp",
            "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-2.webp"
        ],
        "price": 24000,
        "compareAt": 28000,
        "rating": 5,
        "reviews": 33,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "DT-01",
        "featured": false,
        "description": "Stylish mid-range wooden dressing table featuring mirror, glass shelves, and ample storage. Perfect addition to any modern bedroom setup.",
        "details": [
            "Elegant Design: Smooth laminate surface with glass-front cabinet adds a sophisticated touch.",
            "Ample Storage: Includes top glass shelves, closed bottom cabinets, and a side display rack for cosmetics, accessories, and essentials.",
            "Spacious Countertop: Provides enough surface area for your daily grooming and decorative items.",
            "Durable Build: Made with premium quality engineered wood for long-lasting performance.",
            "Easy to Maintain: Smooth wipe-clean finish ensures effortless maintenance.",
            "Versatile Look: Perfect for modern bedrooms, guest rooms, or dressing corners."
        ]
    },
    {
        "id": "wooden-tv-cabinet-with-storage",
        "vendor": "Sofa One",
        "title": "Wooden TV Cabinet with Storage",
        "category": "TV Racks",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/wooden-tv-cabinet-with-storage-0.webp",
        "gallery": [
            "/images/products/wooden-tv-cabinet-with-storage-1.webp",
            "/images/products/wooden-tv-cabinet-with-storage-2.webp"
        ],
        "price": 65000,
        "compareAt": 70000,
        "rating": 4,
        "reviews": 34,
        "badge": {
            "label": "Best Seller",
            "tone": "brand"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 24,
        "sku": "TVC-04",
        "featured": true,
        "description": "Stylish wooden TV cabinet for up to 55-inch TVs with ample storage, elegant finish, and premium design — perfect for modern living rooms.",
        "details": [
            "Spacious Design: Fits up to 55-inch TVs comfortably, making it ideal for modern homes.",
            "Ample Storage: Includes multiple cabinets, drawers, and open shelves for books, decor items, and multimedia devices.",
            "Premium Finish: Glossy surface with a dual-tone wood texture that enhances any interior dcor.",
            "Display Shelves: Glass-fronted side panels for decorative items or trophies, adding a sophisticated touch.",
            "Sturdy Construction: Built from high-quality engineered wood for durability and long-lasting performance.",
            "Cable Management: Designed with back openings for clean and easy wire organization."
        ]
    },
    {
        "id": "cheapest-shoe-rack",
        "vendor": "Sofa One",
        "title": "Cheapest Shoe Rack",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/cheapest-shoe-rack-0.webp",
        "gallery": [
            "/images/products/cheapest-shoe-rack-1.webp"
        ],
        "price": 2200,
        "compareAt": 3500,
        "rating": 4,
        "reviews": 35,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 14,
        "sku": "SR-02",
        "featured": false,
        "description": "This open shoe rack without a door is the cheapest and most practical option for everyday shoe storage. Its open design ensures easy access, good ventilation, and efficient space utilization.",
        "details": [
            "Open design without doors for quick and easy access",
            "Budget-friendly and economical shoe storage solution",
            "Proper ventilation to reduce odor buildup",
            "Lightweight and easy to move",
            "Suitable for daily use in homes, hostels, and offices",
            "Simple design that fits in small or narrow spaces"
        ]
    },
    {
        "id": "tesa-board-kitchen-rack",
        "vendor": "Sofa One",
        "title": "Tesa Board Kitchen Rack",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/tesa-board-kitchen-rack-0.webp",
        "gallery": [
            "/images/products/tesa-board-kitchen-rack-1.webp"
        ],
        "price": 55000,
        "compareAt": 60000,
        "rating": 5,
        "reviews": 36,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "stock": 3,
        "sku": "KS-02",
        "featured": false,
        "description": "This kitchen showcase made from Indian Tesa Board features glass display cabinets, ample storage space, and a premium finish. Comes with a 10-year warranty for long-term use.",
        "details": [
            "Made from premium Indian Tesa Board",
            "10 Years Warranty for durability and quality assurance",
            "Upper glass-door display cabinets",
            "Lower closed cabinets for extra storage",
            "Strong, sturdy, and long-lasting structure",
            "Moisture-resistant and easy to maintain"
        ]
    },
    {
        "id": "modern-wooden-computer-table-with-storage-drawers",
        "vendor": "Sofa One",
        "title": "Modern Wooden Computer Table with Storage Drawers",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/modern-wooden-computer-table-with-storage-drawers-0.webp",
        "gallery": [
            "/images/products/modern-wooden-computer-table-with-storage-drawers-1.webp",
            "/images/products/modern-wooden-computer-table-with-storage-drawers-2.webp"
        ],
        "price": 9000,
        "compareAt": 15000,
        "rating": 4,
        "reviews": 37,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "CT-O2",
        "featured": false,
        "description": "Stylish and durable wooden computer table with lockable drawers, keyboard tray, and footrest. Ideal for office or home workspace—combines functionality with a modern aesthetic.",
        "details": [
            "Durable engineered wood construction with smooth matte finish",
            "Spacious tabletop for laptop, books, and workspace essentials",
            "Three lockable drawers for secure organization",
            "Built-in footrest for comfort",
            "Keyboard tray for ergonomic typing position",
            "Suitable for office, study, or home use"
        ]
    },
    {
        "id": "elegant-wooden-dressing-table-with-mirror-storage",
        "vendor": "Sofa One",
        "title": "Elegant Wooden Dressing Table with Mirror & Storage",
        "category": "TV Racks",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "image": "/images/products/elegant-wooden-dressing-table-with-mirror-storage-0.webp",
        "gallery": [
            "/images/products/elegant-wooden-dressing-table-with-mirror-storage-1.webp",
            "/images/products/elegant-wooden-dressing-table-with-mirror-storage-2.webp"
        ],
        "price": 24000,
        "compareAt": 28000,
        "rating": 4,
        "reviews": 38,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "DT-02",
        "featured": false,
        "description": "Stylish and functional mid-range wooden dressing table with mirror, shelves, and storage compartments — perfect for organizing your beauty essentials with elegance.",
        "details": [
            "High-quality engineered wood construction",
            "Elegant dark walnut polish finish",
            "Full-length mirror with smooth edges",
            "Multiple open shelves for easy access",
            "Lockable cabinet and drawers for safe storage",
            "Floral design on the front panel for a stylish look"
        ]
    },
    {
        "id": "modern-wooden-tv-cabinet-for-55-inch-tv",
        "vendor": "Sofa One",
        "title": "Modern Wooden TV Cabinet for 55 Inch TV",
        "category": "TV Racks",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-0.webp",
        "gallery": [
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-1.webp",
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-2.webp",
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-3.webp"
        ],
        "price": 62000,
        "compareAt": 70000,
        "rating": 5,
        "reviews": 39,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "TVC-01",
        "featured": false,
        "description": "Spacious 55-inch TV cabinet with glass displays, closed storage, and center drawer — perfect blend of elegance, durability, and functiona",
        "details": [
            "High-Quality Craftsmanship: Made from durable engineered wood , this TV cabinet is strong, stylish, and built to last — ideal for Nepali homes.",
            "Fits 55-Inch TV: Specially designed to support up to a 55-inch LED or Smart TV , creating a perfect viewing setup for your living area.",
            "Elegant Dual Finish: Features a premium light grey frame with a rich walnut back panel , blending beautifully with modern and classic interiors.",
            "Glass Display Shelves: Two side glass cabinets provide elegant space to display decorative items, awards, or traditional showpieces.",
            "Spacious Storage Options: Includes 4 lower cabinets , 1 smooth center drawer , and 1 open shelf for set-top boxes, speakers, or game consoles.",
            "Perfect for Kathmandu Homes: Designed with functionality and style in mind — perfect for apartments, family houses, or offices in Kathmandu and across Nepal."
        ]
    },
    {
        "id": "modern-wooden-tv-cabinet-for-32-inch-tv",
        "vendor": "Sofa One",
        "title": "Modern Wooden TV Cabinet for 32 Inch TV",
        "category": "TV Racks",
        "tags": [
            "Sale & Offers"
        ],
        "image": "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-0.webp",
        "gallery": [
            "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-1.webp",
            "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-2.webp"
        ],
        "price": 55000,
        "compareAt": 60000,
        "rating": 4,
        "reviews": 40,
        "badge": {
            "label": "Hot Deal",
            "tone": "sale"
        },
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "stock": 25,
        "sku": "TVC-02",
        "featured": false,
        "description": "Compact 32-inch wooden TV cabinet with glass display, drawers, and open shelves — stylish, durable, and perfect for modern Nepali homes.",
        "details": [
            "Premium Material Quality: Crafted from strong and durable engineered wood with a natural wood-grain finish and sleek black borders.",
            "Perfect for 32-Inch TVs: Designed to comfortably fit up to a 32-inch LED or Smart TV — ideal for small to mid-sized living rooms and bedrooms.",
            "Smart Storage Design: Includes 2 lower drawers , 2 side cabinets , and open center shelves for set-top boxes, consoles, and accessories.",
            "Stylish Display Space: Comes with glass door shelves and open corner racks to display decorative items, vases, books, or small indoor plants.",
            "Contemporary Finish: Elegant combination of light oak wood color with matte black edges , adding a sophisticated modern look to your dcor.",
            "Perfect for Nepali Homes: Compact and practical, suitable for apartments and houses in Kathmandu, Pokhara, and across Nepal."
        ]
    }
]

export const featuredProducts = products.filter((p) => p.featured);

export const saleProducts = products.filter((p) => p.compareAt);

export function findProduct(slug: string) {
  return products.find((p) => p.id === slug);
}

export function relatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.tags.some((t) => product.tags.includes(t))),
    )
    .slice(0, limit);
}
