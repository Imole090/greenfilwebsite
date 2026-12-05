/**
 * Photo library. Files live in /public/images/photos/NN.jpg.
 * To swap a photo, replace the file (keep the name) or change the number used in content.ts.
 */
export const photo = (n: number) => `/images/photos/${String(n).padStart(2, "0")}.jpg`;

export const heroSlides: { n: number; alt: string; position: string; mobilePosition: string }[] = [
  { n: 10, alt: "Workers building a concrete dome digester in an excavation on a construction site", position: "50% 50%", mobilePosition: "55% 50%" },
  { n: 6, alt: "Plastered concrete tank with a slab cover beside a block wall", position: "50% 65%", mobilePosition: "68% 50%" },
  { n: 15, alt: "Concrete dome digester with a brick collar and a block-walled chamber in an excavation", position: "50% 52%", mobilePosition: "50% 50%" },
  { n: 7, alt: "Concrete tank cover painted green, with a vent cap, beside a textured wall", position: "50% 58%", mobilePosition: "50% 55%" },
  { n: 2, alt: "Three-slab concrete tank cover with a green inspection cap and pipes", position: "50% 50%", mobilePosition: "55% 50%" },
  { n: 14, alt: "Dome digester with a brick-ringed opening in an excavation beside a block wall", position: "50% 50%", mobilePosition: "45% 50%" },
  { n: 5, alt: "Concrete tank covers and pipes being installed beside a building wall", position: "50% 55%", mobilePosition: "40% 55%" },
  { n: 9, alt: "Open concrete treatment chamber with inlet pipes beside a pink-plastered wall", position: "50% 60%", mobilePosition: "55% 55%" },
  { n: 11, alt: "Interior of a brick-ringed dome digester during construction", position: "50% 50%", mobilePosition: "50% 50%" },
  { n: 3, alt: "Open concrete chamber with green PVC inlet pipes in a trench", position: "50% 55%", mobilePosition: "40% 55%" },
];

export const photoAlt: Record<number, string> = {
  10: "Workers building a concrete dome digester in an excavation on a construction site",
  11: "Interior of a brick-ringed dome digester during construction",
  2: "Three-slab concrete tank cover with a green inspection cap and pipes",
  15: "Concrete dome digester with a block-walled chamber in an excavation",
  13: "Large concrete dome digester with an access chamber",
  6: "Plastered concrete tank with a slab cover beside a block wall",
  9: "Open concrete treatment chamber beside a pink-plastered wall",
};
