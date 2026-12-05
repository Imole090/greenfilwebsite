/**
 * All approved copy and company data lives here so the owner (or a developer)
 * can update the website without touching the page layouts.
 * Image numbers match the Figma design thumbnails.
 */

export const company = {
  name: "Greenfil Services Limited",
  shortName: "Greenfil",
  alsoOperatingAs: "Greenfil Technologies",
  rc: "1985493",
  tagline: "Renewable energy for all",
  description:
    "Biodigesters, sewage treatment and biogas plants for homes, estates and businesses.",
  email: "greenfilservicesltd@gmail.com",
  phones: ["0907 580 2522", "0902 234 0512"],
  // International format without "+" for wa.me links. Confirm which number is on WhatsApp.
  whatsappNumber: "2349075802522",
  hours: "Open 24 hours, every day",
  headOffice:
    "1A, Aderonke Elegbede Street, off Yetkem Road, Ajasa Command, Ipaja, Lagos, Nigeria",
  additionalAddress: "Plot 8, Unity Estate, off Abule Oko Road, Magboro, Ogun State.",
  statesServed: ["Lagos", "Ogun", "Osun"],
  url: "https://www.greenfil.com",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
export const whatsappHref = (message?: string) =>
  `https://wa.me/${company.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
] as const;

export const productOptions = [
  "Anaerobic sewage treatment plant",
  "Household biogas system",
  "Greenfil biodigester",
  "Industrial biogas systems",
  "Not sure yet",
] as const;

export const trustFacts = [
  { value: "24 hours", label: "Open every day" },
  { value: `RC ${company.rc}`, label: "Registered company" },
  { value: "3 states", label: "Lagos, Ogun and Osun" },
  { value: "35 years", label: "Anaerobic plant lifespan" },
];

export const problems = [
  {
    title: "Septic tanks that keep needing to be emptied",
    text: "Greenfil anaerobic plants are permanent and self-contained, so periodic tanker services are not needed.",
  },
  { title: "Odour from waste", text: "Advanced enzyme technology neutralises waste odours." },
  {
    title: "Rising water and energy costs",
    text: "Bio-filtered water can be used for landscaping and irrigation, and captured biogas supports on-site cooking and energy.",
  },
  { title: "Limited space", text: "The Greenfil biodigester is compact enough for tight urban plots." },
];

export type Product = {
  slug: string;
  number: string;
  tag: string;
  name: string;
  short: string;
  intro: string;
  figures: { value: string; label: string }[];
  lists: { title: string; items: string[] }[];
  cta: string;
  photo: number;
  photoAlt: string;
};

export const products: Product[] = [
  {
    slug: "sewage-treatment",
    number: "01",
    tag: "ASTP / ISTP",
    name: "Anaerobic sewage treatment plant",
    short:
      "Multi-stage dome digesters treat sewage on site. Expansion chambers regulate pressure and flow, and enzyme technology accelerates breakdown.",
    intro:
      "Multi-stage dome digesters treat sewage on site. The system is permanent and self-contained, with no periodic tanker services.",
    figures: [{ value: "35 years", label: "System lifespan" }],
    lists: [
      {
        title: "How it works",
        items: [
          "Multi-stage dome digesters handle incoming waste streams",
          "Expansion chambers regulate pressure and flow",
          "Enzyme technology accelerates organic breakdown",
          "Bio-filtered water output, suited to landscaping",
          "Biogas captured for on-site energy generation",
        ],
      },
      {
        title: "Key benefits",
        items: [
          "No evacuation needed: eliminates periodic tanker services",
          "Odour elimination: advanced enzyme technology neutralises waste odours",
          "Nutrient-rich output: bio-filtered water for landscaping and irrigation",
          "Energy generation: biogas for on-site cooking and energy use",
          "Durable and low-maintenance, designed for modern facilities",
        ],
      },
    ],
    cta: "Enquire about sewage treatment",
    photo: 15,
    photoAlt: "Concrete dome digester with a block-walled chamber in an excavation",
  },
  {
    slug: "household-biogas",
    number: "02",
    tag: "HBS",
    name: "Household biogas system",
    short:
      "Compact biomethanisation for urban and peri-urban homes. It turns kitchen waste, agricultural residue or animal manure into cooking gas and organic fertiliser.",
    intro:
      "Compact biomethanisation designed for urban and peri-urban settings. It processes kitchen waste, agricultural residue or animal manure into combustible cooking gas and organic fertiliser.",
    figures: [
      { value: "50–70%", label: "Cheaper than traditional systems" },
      { value: "48 hours", label: "Operational start time" },
      { value: "4–6 t", label: "CO₂ reduction per year" },
    ],
    lists: [
      { title: "What it processes", items: ["Kitchen waste", "Agricultural residue", "Animal manure"] },
      { title: "What you get", items: ["Combustible cooking gas", "Organic fertiliser"] },
    ],
    cta: "Enquire about household biogas",
    photo: 12,
    photoAlt: "Round concrete biogas chambers beside a vegetable garden",
  },
  {
    slug: "biodigester",
    number: "03",
    tag: "Vermicomposting technology",
    name: "Greenfil biodigester",
    short:
      "A passive, decentralised wastewater treatment system that uses earthworms and microbial activity, designed to fit tight urban plots.",
    intro:
      "A passive, decentralised wastewater treatment system that mimics natural forest-floor decomposition, using earthworms and microbial activity for rapid organic breakdown.",
    figures: [
      { value: "24 hours", label: "Installation, in as little as" },
      { value: "Zero", label: "Energy required, fully passive" },
    ],
    lists: [
      {
        title: "Key points",
        items: [
          "Minimal space requirement, fits tight urban plots",
          "Prevents groundwater and soil contamination",
          "Designed to meet WHO and EPA effluent quality guidelines",
        ],
      },
    ],
    cta: "Enquire about the biodigester",
    photo: 4,
    photoAlt: "Concrete tank covers and pipes being installed beside a building wall",
  },
  {
    slug: "industrial-biogas",
    number: "04",
    tag: "Large scale",
    name: "Industrial biogas systems",
    short: "Large-scale biogas systems for industrial and commercial clients.",
    intro:
      "Large-scale biogas systems for industrial and commercial clients. If your project is large scale, we are available to discuss it and advise on the right system.",
    figures: [],
    lists: [],
    cta: "Enquire about industrial biogas",
    photo: 15,
    photoAlt: "Large industrial biogas plant with concrete dome digester and access chamber",
  },
];

export const steps = [
  { title: "Waste in", text: "Sewage, kitchen waste, agricultural residue and animal manure.", photo: 3, alt: "Open concrete chamber receiving waste" },
  { title: "Digestion", text: "Dome digesters, expansion chambers and enzyme technology break organic matter down.", photo: 10, alt: "Workers finishing a dome digester" },
  { title: "Resources out", text: "Biogas for on-site cooking and energy, organic fertiliser, and bio-filtered water for landscaping and irrigation.", photo: 9, alt: "Treatment chamber holding treated water" },
];

export const edge = [
  { title: "Source segregation", text: "Integrated organic waste segregation at source reduces municipal solid waste odour, tackling the odour nuisance at its root." },
  { title: "Water conservation", text: "Bio-filtered effluent water from our digesters is suitable for landscaping and irrigation, reducing potable water use." },
  { title: "Effluent standards", text: "All systems are designed to meet international effluent discharge guidelines set by the World Health Organisation and Environmental Protection Agency." },
  { title: "Circular economy", text: "Organic matter becomes biogas and fertiliser. Wastewater becomes irrigation. Nothing is wasted." },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  location: string;
  service: string;
  system: string;
  scope: string;
  photo: number;
  alt: string;
};

export const projects: Project[] = [
  { id: "rccg-parish-wawa", title: "RCCG Parish, Wawa", description: "A large Greenfil biodigester installed at the RCCG Parish in Wawa, providing dependable on-site sewage treatment for the parish.", location: "Wawa, Ogun State", service: "Installation", system: "Greenfil biodigester, 3 × 3 × 6 ft", scope: "Parish", photo: 2, alt: "Concrete slab covers of a biodigester at a church parish" },
  { id: "rccg-osun-province-1", title: "RCCG Osun Province 1 Headquarters", description: "A Greenfil biodigester installed at the provincial headquarters in Osogbo, providing reliable on-site sewage treatment for the facility.", location: "Osogbo, Osun State", service: "Installation", system: "Greenfil biodigester, 2 × 3 × 6 ft", scope: "Provincial headquarters", photo: 5, alt: "Biodigester slab covers and pipes beside a building wall" },
  { id: "top-crowns-hotel", title: "Top Crowns Hotel", description: "A Greenfil biodigester installed for Top Crowns Hotel, providing on-site sewage treatment for the hospitality facility.", location: "Ogun State", service: "Installation", system: "Greenfil biodigester, 2 × 2 × 6 ft", scope: "Hotel", photo: 9, alt: "Open treatment chamber beside a hotel wall" },
  { id: "command-ipaja", title: "Command, Ipaja Residential Development", description: "A Greenfil 50 m³ anaerobic sewage treatment plant installed to serve multiple blocks of flats at Command, Ipaja.", location: "Command, Ipaja, Lagos State", service: "Installation", system: "Greenfil 50 m³ anaerobic treatment plant", scope: "Blocks of flats", photo: 13, alt: "Concrete dome of a 50 cubic metre sewage treatment plant" },
  { id: "ikorodu-residential", title: "Ikorodu Residential Development", description: "A Greenfil 20 m³ anaerobic sewage treatment plant, with biogas recovery, installed to serve apartment blocks in Ikorodu.", location: "Ikorodu, Lagos State", service: "Installation", system: "Greenfil 20 m³ anaerobic treatment plant", scope: "Apartment blocks", photo: 14, alt: "Dome digester with a brick-ringed opening in an excavation" },
  { id: "lekki-duplex", title: "Five-Bedroom Duplex, Lekki", description: "A 12 m³ Greenfil anaerobic sewage treatment plant installed for a five-bedroom duplex apartment in Lekki.", location: "Lekki, Lagos State", service: "Installation", system: "Greenfil 12 m³ anaerobic treatment plant", scope: "Five-bedroom duplex", photo: 4, alt: "Concrete cover of a sewage treatment plant beside a house wall" },
  { id: "magboro-residential", title: "Magboro Residential Development", description: "A Greenfil 20 m³ anaerobic sewage treatment plant, with biogas recovery, installed to serve apartment blocks in Magboro.", location: "Magboro, Ogun State", service: "Installation", system: "Greenfil 20 m³ anaerobic treatment plant", scope: "Apartment blocks", photo: 8, alt: "Concrete slab cover of a treatment plant between two buildings" },
];

export const notableProjects = [
  { group: "Corporate & financial", items: ["Chido Poly Factory Ltd, Ogun State", "Top Crowns Hotel, Ogun State"] },
  { group: "Religious & public", items: ["RCCG Osun Province 1 HQ, Osun State", "RCCG Praise Parish, Ogun State"] },
  { group: "Residential & hospitality", items: ["Power line Estate, Ogun State", "Isheri Estate, Ogun State"] },
];

export const faqs = [
  { q: "Do I need to empty the tank regularly?", a: "No. Greenfil anaerobic plants are permanent and self-contained, so periodic tanker services are not needed." },
  { q: "How long does a system last?", a: "Our anaerobic sewage treatment plant has a system lifespan of 35 years." },
  { q: "How quickly can a system be installed?", a: "The Greenfil biodigester can be installed in as little as 24 hours, and a household biogas system is operational in about 48 hours." },
  { q: "What can the treated water be used for?", a: "Bio-filtered water can be used for landscaping and irrigation, and captured biogas supports on-site cooking and energy." },
  { q: "Can it fit on a small plot?", a: "Yes. The Greenfil biodigester is compact enough for tight urban plots." },
  { q: "How do I get started?", a: `Make an enquiry or call ${company.phones[0]} and we will advise on the right system for your property.` },
  { q: "Do you handle large-scale or industrial projects?", a: "Yes. We also build industrial biogas systems for large-scale projects. Tell us about yours and we will advise on the right system." },
];

export const values = [
  { title: "Innovation", text: "Practical, forward-thinking solutions to waste and energy challenges." },
  { title: "Sustainability", text: "Protecting the environment and using natural resources responsibly." },
  { title: "Excellence", text: "High standards in design, installation, service and customer satisfaction." },
  { title: "Integrity", text: "Honesty, transparency and accountability in how we work." },
  { title: "Affordability", text: "Accessible, cost-effective environmental and bioenergy solutions." },
  { title: "Impact", text: "Lasting value for communities, businesses and the environment." },
];

export const capabilities = [
  { title: "Aerobic biodigesters", text: "A sustainable alternative to conventional septic tank systems." },
  { title: "Anaerobic biodigesters", text: "Treat waste on site and capture biogas." },
  { title: "Biogas plants", text: "Convert biodegradable waste into renewable gas for cooking, electricity and other energy uses." },
  { title: "Integrated sewage treatment systems", text: "Improve sanitation, minimise odour and reduce waste accumulation." },
  { title: "Industrial biogas systems", text: "Large-scale biogas systems for industrial and commercial clients." },
];

export const mission =
  "To deliver affordable, reliable and environmentally sustainable waste management and renewable energy solutions through innovative technology, professional expertise and a commitment to excellence.";
export const vision =
  "To become a leading waste management and bioenergy solutions provider in Africa, pioneering innovative technologies that transform waste into valuable resources and make sustainable energy accessible to all.";