export type Service = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  price: string;
  turnaround: string;
  features: string[];
};

export type Studio = {
  id: string;
  name: string;
  area: string;
  address: string;
  postcode: string;
  hours: string;
  detail: string;
  image: string;
};

export const images = {
  homeHero: require('../assets/blanc-home-hero-final.png'),
  awardsFooter: require('../assets/blanc-awards-footer.jpg'),
  servicesHero:
    'https://blancliving.co/cdn/shop/files/services_dad144b1-a921-4e15-9790-cfc9833b28c3_1800x.jpg?v=1781253826',
  bridalHero: require('../assets/blanc-bridal-feature.jpg'),
  bridalFeature: require('../assets/blanc-bridal-feature.jpg'),
  bridalDetail:
    'https://cdn.shopify.com/s/files/1/2074/0733/files/Kings_Chelsea_Posts_1080_x_608_px_8_600x600.png?v=1729167585',
  businessHero:
    'https://blancliving.co/cdn/shop/files/business-services_1800x.jpg?v=1781253666',
  aboutHero:
    'https://blancliving.co/cdn/shop/files/commitment_1800x.jpg?v=1781253753',
  processHero:
    'https://blancliving.co/cdn/shop/files/eco-cleaning-header-bg_6e7cc5ba-9fb5-4599-9a65-63cbf03c3e58_1800x.jpg?v=1781253652',
  craft:
    'https://blancliving.co/cdn/shop/files/Untitled_800_x_600_px_1.png?v=1781254280&width=800',
  collection: require('../assets/blanc-process-collection.png'),
  return:
    'https://blancliving.co/cdn/shop/files/Untitled_design_1.png?v=1781254221&width=800',
};

export const services: Service[] = [
  {
    id: 'dry-cleaning',
    number: '01',
    title: 'Dry Cleaning',
    shortTitle: 'Dry cleaning',
    summary: 'Designer garments, delicate silks and tailored suits, individually cared for.',
    description:
      'Our specialists hand-treat each garment using their knowledge of stains, fabrics and designer construction. Wet cleaning and liquid CO₂ leave pieces softer, brighter and fresher without PERC.',
    image:
      'https://blancliving.co/cdn/shop/files/Dry_Cleaning.png?v=1781254244&width=800',
    price: 'From £8.50',
    turnaround: '48–72 hours',
    features: ['Individual inspection', 'Non-toxic cleaning', 'Hand finishing', 'Press-only available'],
  },
  {
    id: 'alterations',
    number: '02',
    title: 'Alterations & Tailoring',
    shortTitle: 'Alterations',
    summary: 'Invisible mending, structural alterations and couture-level repairs.',
    description:
      'From restitching a button and shortening trousers to reshaping jackets and complex couture alterations, every piece is completed by experienced hands within our atelier.',
    image:
      'https://blancliving.co/cdn/shop/files/Alteration_Repair.png?v=1781254245&width=800',
    price: 'Quote after fitting',
    turnaround: '3–10 working days',
    features: ['In-house tailors', 'Private fittings', 'Invisible repairs', 'Couture alterations'],
  },
  {
    id: 'bridal',
    number: '03',
    title: 'Wedding Dresses',
    shortTitle: 'Bridal care',
    summary: 'Specialist cleaning, preservation and bridal alteration in Chelsea.',
    description:
      'Every gown is photographed, documented, hand spot-cleaned and treated individually. Our Chelsea bridal atelier also provides private fittings, restoration and preservation.',
    image:
      'https://blancliving.co/cdn/shop/files/Wedding_Dress_Home_Page.png?v=1781254250&width=800',
    price: 'From £75',
    turnaround: 'Quoted individually',
    features: ['Full documentation', 'Hand spot-cleaning', 'Acid-free preservation', 'Private fittings'],
  },
  {
    id: 'leather',
    number: '04',
    title: 'Leather & Accessories',
    shortTitle: 'Leather care',
    summary: 'Bags, shoes and leather garments restored with quiet precision.',
    description:
      'Specialist cleaning and repair for leather, suede, fur, handbags, footwear and accessories, with every finish selected for the material and original construction.',
    image:
      'https://blancliving.co/cdn/shop/files/Leather_Accessories.png?v=1781254249&width=800',
    price: 'Quote after inspection',
    turnaround: '1–2 weeks',
    features: ['Colour restoration', 'Shoe care', 'Bag restoration', 'Leather repairs'],
  },
  {
    id: 'laundry',
    number: '05',
    title: 'Laundry & Shirts',
    shortTitle: 'Laundry & shirts',
    summary: 'Wash and fold, shirt finishing and fine laundering on your schedule.',
    description:
      'A considered everyday service for shirts and laundry, including hand finishing, folding and optional collection from home or office across our London zone.',
    image:
      'https://blancliving.co/cdn/shop/files/Shirt_Image.png?v=1781254251&width=800',
    price: 'From £3.25',
    turnaround: '48–72 hours',
    features: ['Hand-finished shirts', 'Wash & fold', 'Home collection', 'Office collection'],
  },
  {
    id: 'home',
    number: '06',
    title: 'Bedding & Home Textiles',
    shortTitle: 'Home textiles',
    summary: 'Duvets, bed linen, cushions, curtains and throws with specialist care.',
    description:
      'Professional wet cleaning for bedding and household textiles, from everyday linen to bulky duvets, sofa covers, curtains and delicate rugs.',
    image: 'https://blancliving.co/cdn/shop/files/Bedding.png?v=1781254254&width=800',
    price: 'From £3.20',
    turnaround: '3 days–3 weeks',
    features: ['Sensitive-skin friendly', 'Bulky items', 'Curtain collection', 'Specialist rugs'],
  },
  {
    id: 'co2-ozone',
    number: '07',
    title: 'CO₂ & Ozone Treatment',
    shortTitle: 'CO₂ & ozone',
    summary: 'Advanced, chemical-free technology for delicate and heirloom pieces.',
    description:
      'Liquid CO₂ tackles oil-based stains without water waste, while ozone sanitises garments and removes odours without solvents, fluids or powders.',
    image: 'https://blancliving.co/cdn/shop/files/CO2.png?v=1781254255&width=800',
    price: 'From £9',
    turnaround: 'From 3 working days',
    features: ['No PERC', 'No heat damage', 'Odour removal', 'Hypoallergenic'],
  },
  {
    id: 'business',
    number: '08',
    title: 'Business Services',
    shortTitle: 'Business care',
    summary: 'Account-level garment care for fashion, hospitality and private clients.',
    description:
      'Reliable collection, tracking and sustainable aftercare tailored for fashion houses, premium hospitality, offices, residential concierge and production teams.',
    image:
      'https://blancliving.co/cdn/shop/files/Business_Services_1b35625f-cf32-4da9-92d0-979571122de4.png?v=1781254257&width=800',
    price: 'Bespoke quote',
    turnaround: 'Tailored to your needs',
    features: ['Account manager', 'Daily delivery', 'VAT invoicing', 'Volume pricing'],
  },
];

export const studios: Studio[] = [
  {
    id: 'marylebone',
    name: 'Marylebone',
    area: 'London W1U',
    address: '79 George Street',
    postcode: 'London W1U 8AQ',
    hours: 'Mon–Fri 10am–7pm · Sat 10am–6pm · 24/7 kiosk',
    detail: 'Our first studio—the address where BLANC began in 2013.',
    image:
      'https://cdn.shopify.com/s/files/1/2074/0733/files/BLANC_Marylebone_480x480.png?v=1654609212',
  },
  {
    id: 'notting-hill',
    name: 'Notting Hill',
    area: 'London W11',
    address: '77 Lonsdale Road',
    postcode: 'London W11 2DF',
    hours: 'Mon–Fri 10am–7pm · Sat 10am–6pm',
    detail: 'A neighbourhood studio for wardrobes taken as seriously as the address.',
    image:
      'https://cdn.shopify.com/s/files/1/2074/0733/files/BLANC_Notting_Hill_480x480.png?v=1657028982',
  },
  {
    id: 'chelsea',
    name: 'Chelsea',
    area: 'London SW1W',
    address: '85 Lower Sloane Street',
    postcode: 'London SW1W 8DA',
    hours: 'Mon–Fri 10am–7pm · Sat 10am–6pm',
    detail: 'Home to our private specialist bridal studio and in-house tailoring team.',
    image:
      'https://cdn.shopify.com/s/files/1/2074/0733/files/BLANC_Chelsea_480x480.png?v=1657279419',
  },
  {
    id: 'south-kensington',
    name: 'South Kensington',
    area: 'London SW7',
    address: '28 Bute Street',
    postcode: 'London SW7 3EX',
    hours: 'Mon–Fri 10am–7pm · Sat 10am–6pm',
    detail: 'Steps from the museums, beside the boutiques, with the same exacting standard.',
    image:
      'https://cdn.shopify.com/s/files/1/2074/0733/files/BLANC_South_Kensington_480x480.png?v=1657279433',
  },
];

export const processSteps = [
  ['01', 'Inspection', 'Every item is individually inspected, photographed and documented on arrival.'],
  ['02', 'System tracking', 'A smart barcode tracks each piece through every stage of its care journey.'],
  ['03', 'Specialist treatment', 'Cleaners, pressers and tailors select the right process for every garment.'],
  ['04', 'Quality control', 'Each item is checked against BLANC standards before leaving the atelier.'],
  ['05', 'Return', 'Choose home delivery or collect from one of our four London studios.'],
];

export const faqs = [
  {
    question: 'What if I am not satisfied with my cleaning?',
    answer: 'Contact BLANC within 48 hours of receiving your order and the team will review it and, where appropriate, clean the item again at no charge.',
  },
  {
    question: 'How long does garment care take?',
    answer: 'Standard turnaround is 48–72 hours. Leather and suede usually take one to two weeks, while rugs and complex household pieces can take up to three weeks.',
  },
  {
    question: 'Can I send garments from outside London?',
    answer: 'BLANC serves London and surrounding areas directly. Items from outside the collection zone can be sent by post after arranging the details with the team.',
  },
  {
    question: 'Do you care for designer garments?',
    answer: 'Yes. BLANC specialises in designer, couture, structured and delicate pieces. Extra-care supplements may apply to designer and luxury labels.',
  },
  {
    question: 'Can you collect from Chelsea, Marylebone or Knightsbridge?',
    answer: 'Yes. Collection and delivery cover central, west, south and north London postcodes, with complimentary service on qualifying orders over £30.',
  },
  {
    question: 'Do you clean and preserve wedding dresses?',
    answer: 'Yes. The Chelsea Bridal Studio provides specialist gown cleaning, preservation, restoration and private alteration appointments.',
  },
  {
    question: 'Do you clean fine bed linen and home textiles?',
    answer: 'Yes. Bedding, duvets, towels, curtains, rugs, table linen and sofa covers are cared for using fabric-appropriate, non-toxic processes.',
  },
  {
    question: 'Do you work with hotels and fashion houses?',
    answer: 'Yes. Business accounts include scheduled collection, sustainable cleaning, tracking, invoicing and dedicated account management.',
  },
  {
    question: 'Which cleaning method will my garment receive?',
    answer: 'Every piece is inspected individually. Specialists choose wet cleaning, liquid CO₂, ozone or another appropriate treatment according to fabric, construction and staining.',
  },
];

export const materials = [
  'SILK',
  'CASHMERE',
  'LACE',
  'CHIFFON & VELVET',
  'LEATHER & SUEDE',
  'WOOL & KNITWEAR',
  'DENIM',
  'FUR & SHEARLING',
  'EMBELLISHED FABRICS',
  'STRUCTURED TAILORING',
  'DELICATE LININGS',
  'NATURAL FIBRES',
];
