// Centralized image configuration.
//
// Every image below is a real, relevant construction / engineering /
// repair photograph (free-license stock photography via Pexels), not a
// generic placeholder. They are NOT verified Enotech Engineers project
// photographs, so they're treated with a consistent duotone filter (see
// .img-industrial in globals.css) so the site reads as one coherent
// documentary-photography style and is never implied to be "our project."
// Swap any URL below for a real company photograph at the same key and
// the rest of the site keeps working unchanged — see README.md.

const px = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const siteImages = {
  // Modern glass-facade building at twilight — wide architectural hero shot
  hero: px(34369594, 1600, 2000),

  // Intro flashes: concrete pour, welding, cracked concrete, glass facade (replaced dead 2469)
  introA: px(2219024, 1200, 1500),
  introB: px(15888226, 1200, 1500),
  introC: px(6788272, 1200, 1500),
  introD: px(6192064, 1200, 1500),

  // Roller/coating application on a surface — waterproofing / FRV treatment
  waterproofing: px(5583116, 1200, 1500),
  // Cracked, deteriorating plaster — leakage / surface damage
  leakage: px(14990894, 1200, 1500),
  // Interior wall painting/coating crew — polymer surface finish
  polymer: px(36153946, 1200, 1500),
  // Concrete being poured at a construction site — micro concrete work (replaced dead 2469)
  microConcrete: px(2219024, 1200, 1500),
  // Worker with hammer on a concrete wall — column/beam reinforcement work
  jacketing: px(11977314, 1200, 1500),
  // Textured concrete wall with exposed rebar — RCC construction
  rcc: px(16001335, 1000, 1300),
  // Steel structural framework — grouting / structural reinforcement
  grouting: px(11421402, 1300, 900),
  // Modern glass facade with visible window grid
  glass: px(6192064, 1400, 1000),
  // Roller coating application, reused for FRV waterproofing treatment
  frv: px(5583116, 1200, 1500),
  // Welder at work — fabrication
  fabrication: px(15888226, 1100, 1500),

  // Engineer in a hard hat inspecting a site
  about: px(7937365, 1400, 1700),
  // Site worker holding a blueprint at a renovation site
  introduction: px(6474449, 1600, 1200),

  // Broken / cracked concrete wall — damaged structure
  beforeRepair: px(3964829, 1200, 1500),
  // Freshly painted / finished interior wall — repaired and protected
  afterRepair: px(36153946, 1200, 1500),

  work1: px(1216589, 1200, 1600),
  work2: px(11977314, 1400, 1000),
  work3: px(16001335, 1000, 1300),
  work4: px(6192064, 1400, 1000),
  work5: px(15888226, 1100, 1500),
  work6: px(11421402, 1300, 900),

  stripA: [
    px(2219024, 900, 700), // Replaced dead 2469 here as well
    px(11977314, 900, 700),
    px(16001335, 900, 700),
    px(6192064, 900, 700),
    px(15888226, 900, 700),
    px(11421402, 900, 700),
  ],

  fullscreen1: px(34369594, 1920, 1080),
  fullscreen2: px(9901861, 1920, 1080),

  contact: px(7937365, 1400, 1700),
};

export const serviceImageKeys = {
  "Water Proofing": "waterproofing",
  Leakage: "leakage",
  Polymer: "polymer",
  "Micro Concrete": "microConcrete",
  Jacketing: "jacketing",
  "R.C.C. Column Beam": "rcc",
  "Nozzle Grouting": "grouting",
  Glass: "glass",
  "FRV. W.P": "frv",
  "Adoix W.P With Fabrication": "fabrication",
};
