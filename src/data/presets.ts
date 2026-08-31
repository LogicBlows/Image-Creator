import { MediumConfig, ProductData } from '../types';

export const INITIAL_MEDIUMS: MediumConfig[] = [
  {
    id: 'medium-billboard',
    type: 'billboard',
    title: 'Highway & Skyline Billboard',
    badge: 'Outdoor Mega Format',
    category: 'outdoor',
    aspectRatio: '16:9',
    iconName: 'Billboard',
    description: 'A colossal illuminated billboard commanding the horizon, showcased at dusk in a modern urban corridor.',
    promptGuidance: 'A high-impact architectural photo of an illuminated commercial highway billboard displaying the product advert with bold typography and tagline. Shot at twilight with vibrant city ambient lighting. Strictly product photography on display, completely devoid of any humans or people.',
    status: 'idle'
  },
  {
    id: 'medium-newspaper',
    type: 'newspaper',
    title: 'Broadsheet Print Newspaper',
    badge: 'Editorial Print',
    category: 'print',
    aspectRatio: '3:4',
    iconName: 'Newspaper',
    description: 'A tactile full-page or half-page newspaper feature advertisement with editorial columns and newsprint paper grain.',
    promptGuidance: 'A crisp print advertisement featured in a classic broadsheet newspaper lying open on a clean wooden desk beside a fountain pen and coffee mug. Sharp newsprint ink texture, editorial layout with punchy headline. No people in the image.',
    status: 'idle'
  },
  {
    id: 'medium-social-post',
    type: 'social_post',
    title: 'Social Media Feed Showcase',
    badge: 'Digital Campaign',
    category: 'digital',
    aspectRatio: '1:1',
    iconName: 'Smartphone',
    description: 'A vibrant, hyper-aesthetic square product shoot designed for Instagram & modern social channels.',
    promptGuidance: 'A trendy square social media advertisement with clean aesthetic studio lighting, floating geometric pedestals, subtle pastel ambient gradients, and crisp modern typography. Product centered cleanly. Absolutely no people or hands.',
    status: 'idle'
  },
  {
    id: 'medium-magazine-spread',
    type: 'magazine_spread',
    title: 'Glossy Magazine Double Spread',
    badge: 'Luxury Editorial',
    category: 'print',
    aspectRatio: '16:9',
    iconName: 'BookOpen',
    description: 'A high-fashion/design magazine spread with dramatic art direction, generous white space, and editorial serif headers.',
    promptGuidance: 'A double-page glossy luxury magazine spread featuring an editorial advert of the product. Open on a sleek glass coffee table with clean shadows and elegant typography. Completely devoid of people.',
    status: 'idle'
  },
  {
    id: 'medium-bus-shelter',
    type: 'bus_shelter',
    title: 'Transit Bus Stop Shelter',
    badge: 'Street Level',
    category: 'outdoor',
    aspectRatio: '3:4',
    iconName: 'Store',
    description: 'A backlit glass outdoor street poster box illuminated against dusk rain reflections and evening traffic bokeh.',
    promptGuidance: 'A night-time photograph of a glowing backlit glass bus shelter advertising poster on a metropolitan sidewalk with soft ambient city bokeh. The product ad is crisp inside the illuminated display case. No people or pedestrians.',
    status: 'idle'
  },
  {
    id: 'medium-subway-poster',
    type: 'subway_poster',
    title: 'Metro & Subway Platform Poster',
    badge: 'Underground Transit',
    category: 'outdoor',
    aspectRatio: '16:9',
    iconName: 'TrainTrack',
    description: 'An architectural poster mounted on glossy subway ceramic tiles with spotlights and industrial framing.',
    promptGuidance: 'A large framed advertising poster mounted on a clean white ceramic subway tile station wall with overhead track spotlights illuminating the product poster. Modern transit aesthetic, completely empty station platform, no people.',
    status: 'idle'
  },
  {
    id: 'medium-storefront-window',
    type: 'storefront_window',
    title: 'Flagship Storefront Window',
    badge: 'Luxury Retail',
    category: 'retail',
    aspectRatio: '1:1',
    iconName: 'Sparkles',
    description: 'A boutique display window showcase with museum-grade lighting, marble plinths, and architectural glass reflections.',
    promptGuidance: 'A high-end retail boutique storefront display window featuring the product presented on an Italian marble pedestal with dramatic museum spotlighting, subtle glass architectural reflections. No people in the scene.',
    status: 'idle'
  },
  {
    id: 'medium-unboxing-packaging',
    type: 'unboxing_packaging',
    title: 'Packaging & Flat-lay Unboxing',
    badge: 'Brand Identity',
    category: 'packaging',
    aspectRatio: '1:1',
    iconName: 'Package',
    description: 'A tactile top-down studio flat-lay of the custom embossed packaging box, embossed inner sleeve, and pristine product.',
    promptGuidance: 'A flat-lay studio product photography scene showing the custom matte embossed gift packaging box opened with custom foam inserts, branded tissue wrap, and the product laid out beside it. Soft shadow studio lighting, no people.',
    status: 'idle'
  }
];

export interface BrandPreset {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  vibe: string;
  keyFeatures: string[];
  materials: string[];
  colorPalette: { name: string; hex: string }[];
}

export const PRESET_PRODUCTS: BrandPreset[] = [
  {
    id: 'preset-lumina-can',
    name: 'LUMEN Cold Brew',
    category: 'Beverage & CPG',
    tagline: 'Pure Energy. Zero Noise.',
    description: 'A sleek matte-charcoal aluminum slim can containing nitrogen-infused craft cold brew, accented by an iridescent holographic foil logo mark and copper pull-tab.',
    vibe: 'Minimalist Industrial Luxury',
    keyFeatures: [
      'Matte charcoal anodized aluminum slimline can',
      'Holographic foil geometric prism logo',
      'Brushed copper pull tab and rim',
      'Fine condensation bead droplets'
    ],
    materials: ['Matte Aluminum', 'Holographic Foil', 'Brushed Copper'],
    colorPalette: [
      { name: 'Charcoal Matte', hex: '#1c1d21' },
      { name: 'Copper Ember', hex: '#d97736' },
      { name: 'Holo Cyan', hex: '#38bdf8' },
      { name: 'Cream Foam', hex: '#fdfbf7' }
    ]
  },
  {
    id: 'preset-solis-chronograph',
    name: 'SOLIS Horizon Watch',
    category: 'Luxury Timepiece',
    tagline: 'Time Captured in Light.',
    description: 'An architectural solar-powered automatic chronograph with a circular brushed titanium case, deep obsidian sunburst dial with amber indices, and a textured vulcanized rubber strap.',
    vibe: 'Precision Engineered Luxury',
    keyFeatures: [
      'Brushed aerospace titanium 40mm case',
      'Sunburst obsidian dial with subtle solar sub-dials',
      'Amber luminescent geometric hour markers',
      'Knurled crown and matte chronograph pushers'
    ],
    materials: ['Titanium', 'Sapphire Glass', 'Obsidian Ceramic', 'Vulcanized Rubber'],
    colorPalette: [
      { name: 'Titanium Grey', hex: '#64748b' },
      { name: 'Amber Glow', hex: '#f59e0b' },
      { name: 'Obsidian Black', hex: '#0f172a' },
      { name: 'Pure White', hex: '#ffffff' }
    ]
  },
  {
    id: 'preset-verdant-serum',
    name: 'VERDANT Botanical Serum',
    category: 'Skincare & Cosmetics',
    tagline: 'Cellular Restoration from Earth.',
    description: 'A minimalist heavy-base amber glass dropper bottle containing botanical emerald elixir, featuring an embossed cream linen paper label and a knurled gold aluminum dropper cap.',
    vibe: 'Warm Organic Apothecary',
    keyFeatures: [
      'Heavy-base apothecary amber fluted glass bottle',
      'Textured cream cotton paper label with letterpress serif typography',
      'Champagne gold knurled dropper collar',
      'Translucent glowing emerald botanical liquid inside'
    ],
    materials: ['Fluted Amber Glass', 'Embossed Cotton Paper', 'Brushed Champagne Gold'],
    colorPalette: [
      { name: 'Amber Glow', hex: '#b45309' },
      { name: 'Forest Emerald', hex: '#064e3b' },
      { name: 'Warm Cream', hex: '#fef3c7' },
      { name: 'Champagne Gold', hex: '#d97706' }
    ]
  },
  {
    id: 'preset-kinetic-audio',
    name: 'KINETIC Wave Headphone',
    category: 'Consumer Electronics',
    tagline: 'Sound Without Compromise.',
    description: 'Sleek over-ear noise-cancelling headphones featuring sculptural sandblasted aluminum earcups, plush magnetic memory foam cushions in oat fabric, and concealed capacitive touch dials.',
    vibe: 'Nordic Clean High-Tech',
    keyFeatures: [
      'Sculptural seamless sandblasted aluminum earcups',
      'Oat woven acoustic textile headband',
      'Micro-perforated acoustic air grilles',
      'Subtle debossed geometric wave icon'
    ],
    materials: ['Sandblasted Aluminum', 'Woven Acoustic Mesh', 'Anodized Steel', 'Memory Foam'],
    colorPalette: [
      { name: 'Sandblasted Silver', hex: '#cbd5e1' },
      { name: 'Nordic Oat', hex: '#e2e8f0' },
      { name: 'Slate Core', hex: '#334155' },
      { name: 'Ice Blue Accent', hex: '#7dd3fc' }
    ]
  },
  {
    id: 'preset-aether-sneaker',
    name: 'AETHER Zero Gravity Runner',
    category: 'Performance Footwear',
    tagline: 'Defy Friction.',
    description: 'A futuristic lifestyle runner featuring a translucent polymer lattice midsole, seamless gradient ripstop upper, and reflective angular lacing accents.',
    vibe: 'Futuristic Cybernetic Performance',
    keyFeatures: [
      '3D-printed translucent honeycomb lattice midsole',
      'Seamless gradient graphite-to-volt ripstop fabric',
      'Reflective angular heel counter cage',
      'Custom sculpted rubber traction pods'
    ],
    materials: ['Translucent TPU Lattice', 'Graphite Ripstop', 'Reflective Polymer'],
    colorPalette: [
      { name: 'Graphite Night', hex: '#18181b' },
      { name: 'Electric Volt', hex: '#a3e635' },
      { name: 'Smoky Translucent', hex: '#71717a' },
      { name: 'Pure White', hex: '#fafafa' }
    ]
  }
];
