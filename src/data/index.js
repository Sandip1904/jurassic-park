// Shared data for dinosaurs, attractions, tours, gallery
export const dinosaurs = [
  {
    id: 'trex',
    name: 'Tyrannosaurus Rex',
    species: 'T. rex',
    period: 'Late Cretaceous',
    diet: 'Carnivore',
    length: '12.3 m',
    weight: '8.4 t',
    location: 'Sector 7 — Apex Predators',
    threat: 'Apex',
    summary:
      'The undisputed apex predator of the late Cretaceous. Our specimen, "Rex-01", displays 58 serrated teeth and a bite force of 35,000 newtons.',
    color: '#7cb342',
    accent: '#33691e',
    pose: 'walk',
    label: 'T. REX // SECTOR 7',
    facts: [
      'Largest bite force of any land animal — ever recorded',
      'Binocular vision gives depth perception for hunting',
      'Bone-crushing teeth up to 30 cm in length',
      'Could run up to 27 km/h in short bursts'
    ]
  },
  {
    id: 'tricera',
    name: 'Triceratops',
    species: 'T. horridus',
    period: 'Late Cretaceous',
    diet: 'Herbivore',
    length: '9 m',
    weight: '6.5 t',
    location: 'Sector 3 — Plains',
    threat: 'Defensive',
    summary:
      'A three-horned herbivore with a 2-meter frill. Travels in herds and uses its horns in territorial defense.',
    color: '#558b2f',
    accent: '#1b5e20',
    pose: 'walk',
    label: 'TRICERATOPS // SECTOR 3',
    facts: [
      'Bony frill could reach 1.8 m across',
      'Up to 800 teeth stacked in columns',
      'Could outrun most predators',
      'Lived in multi-generational herds'
    ]
  },
  {
    id: 'raptor',
    name: 'Velociraptor',
    species: 'V. mongoliensis',
    period: 'Late Cretaceous',
    diet: 'Carnivore',
    length: '2 m',
    weight: '15 kg',
    location: 'Sector 9 — Forest Edge',
    threat: 'Pack Hunter',
    summary:
      'Feathered, fast, and pack-hunting. Our research shows pack coordination rivaling modern wolves.',
    color: '#33691e',
    accent: '#9ccc65',
    pose: 'walk',
    label: 'RAPTOR // SECTOR 9',
    facts: [
      'Covered in feathers — bird-like down',
      'Killing claw on second toe',
      'Coordinated ambushes in packs of 4-7',
      'Binocular vision 40% sharper than humans'
    ]
  },
  {
    id: 'bronto',
    name: 'Brachiosaurus',
    species: 'B. altithorax',
    period: 'Late Jurassic',
    diet: 'Herbivore',
    length: '25 m',
    weight: '30 t',
    location: 'Sector 1 — Canopy',
    threat: 'Docile',
    summary:
      'A long-necked sauropod that browsed the canopy. Could reach 12 m high without standing on tiptoes.',
    color: '#689f38',
    accent: '#33691e',
    pose: 'walk',
    label: 'BRACHIO // SECTOR 1',
    facts: [
      'Heart weighed ~400 kg to pump blood to the brain',
      'Ate 200-400 kg of plants per day',
      'Lived in loose herds',
      'Could vocalize below 20 Hz — infrasound'
    ]
  },
  {
    id: 'stego',
    name: 'Stegosaurus',
    species: 'S. stenops',
    period: 'Late Jurassic',
    diet: 'Herbivore',
    length: '9 m',
    weight: '3.5 t',
    location: 'Sector 2 — Forest',
    threat: 'Defensive',
    summary:
      'Plated herbivore with a spiked tail (thagomizer) used to fend off allosaur attacks.',
    color: '#9ccc65',
    accent: '#558b2f',
    pose: 'spikes',
    label: 'STEGO // SECTOR 2',
    facts: [
      'Brain the size of a walnut',
      'Thagomizer could shatter bone',
      'Plates used for thermoregulation',
      'Walked on toes with hoof-like nails'
    ]
  },
  {
    id: 'spino',
    name: 'Spinosaurus',
    species: 'S. aegyptiacus',
    period: 'Mid Cretaceous',
    diet: 'Piscivore',
    length: '15 m',
    weight: '7.5 t',
    location: 'Sector 5 — Lagoon',
    threat: 'Aquatic Apex',
    summary:
      'Semi-aquatic predator with a sail-back. Our specimen is the first confirmed swimming theropod in captivity.',
    color: '#bf360c',
    accent: '#ff6f00',
    pose: 'walk',
    label: 'SPINO // SECTOR 5',
    facts: [
      'Largest carnivorous dinosaur known',
      'Pressure-sensing snout like a crocodile',
      'Tail adapted for underwater propulsion',
      'Dove to depths of 10+ meters'
    ]
  }
]

export const attractions = [
  {
    id: 'safari',
    name: 'Predator Safari',
    duration: '45 min',
    level: 'High Thrill',
    image: 'linear-gradient(135deg, #1b5e20, #33691e, #0a1f0a)',
    summary:
      'Armored vehicles venture through the apex predator zone with motion sensors and audio-monitors keeping guests safe.',
    features: ['Heated armored glass', 'Live telemetry', 'Audio guide', 'Drone escort']
  },
  {
    id: 'lagoon',
    name: 'Lagoon Encounter',
    duration: '30 min',
    level: 'Family',
    image: 'linear-gradient(135deg, #bf360c, #ff6f00, #1b5e20)',
    summary:
      'Glide across the lagoon on a transparent-bottom boat. Watch Spinosaurus dive from below.',
    features: ['Glass bottom boats', '4K underwater cameras', 'Shaded decks', 'Children life vests']
  },
  {
    id: 'canopy',
    name: 'Canopy Flyover',
    duration: '60 min',
    level: 'Scenic',
    image: 'linear-gradient(135deg, #0a1f0a, #558b2f, #9ccc65)',
    summary:
      'Helicopter-style cable cars drift through the canopy level for a sauropod-eye view.',
    features: ['360° glass cars', '4K cameras per car', 'Engineered for wind', 'Voiceover guide']
  },
  {
    id: 'volcano',
    name: 'Volcano Trek',
    duration: '3 hours',
    level: 'Adventure',
    image: 'linear-gradient(135deg, #1a0a0a, #bf360c, #ff8f00)',
    summary:
      'A guided trek past the dormant volcano observatory, ending at a lava-tube camp with night vision gear.',
    features: ['Headlamps', 'Trekking poles', 'Overnight option', 'Geologist guide']
  },
  {
    id: 'paleo',
    name: 'Paleo Lab Tour',
    duration: '40 min',
    level: 'Educational',
    image: 'linear-gradient(135deg, #1b5e20, #0a1f0a, #33691e)',
    summary:
      'Behind the scenes in the genetics lab. See live DNA sequencers and embryo incubation.',
    features: ['Live lab demo', 'Q&A with scientists', 'Clean-room viewing', 'Seed vault access']
  },
  {
    id: 'night',
    name: 'Night Watch',
    duration: '90 min',
    level: 'High Thrill',
    image: 'linear-gradient(135deg, #050a05, #1b5e20, #9ccc65)',
    summary:
      'After dark, the park reveals a different rhythm. Thermal cameras and a research team lead the way.',
    features: ['Thermal imaging', '4K telephoto', 'Limited 12 guests', 'Veteran guide']
  }
]

export const tours = [
  {
    id: 'family',
    name: 'Family Day Pass',
    duration: 'Full day',
    price: 89,
    badge: 'BEST VALUE',
    summary: 'All attractions, all dinosaurs, all ages. Lunch included.',
    perks: ['All 6 attractions', 'Lunch voucher', 'Express entry', 'Photo package']
  },
  {
    id: 'thrill',
    name: 'Thill Seeker',
    duration: 'Full day + night',
    price: 159,
    badge: 'POPULAR',
    summary: 'Predator Safari, Volcano Trek, and the Night Watch — for the brave.',
    perks: ['Predator Safari', 'Volcano Trek', 'Night Watch', 'Behind-the-scenes lab']
  },
  {
    id: 'vip',
    name: 'VIP Researcher',
    duration: '2 days',
    price: 549,
    badge: 'LIMITED',
    summary: 'Stay on-site. Private guide. Lab and field sessions.',
    perks: ['Onsite cabin', 'Private guide', 'Paleo Lab', 'Sunrise Canopy', 'Sunset Volcano']
  }
]

export const gallery = [
  { id: 1, title: 'Sunrise Over Sector 1', tag: 'Canopy', tone: 'dawn' },
  { id: 2, title: 'T. Rex Approach', tag: 'Predator', tone: 'danger' },
  { id: 3, title: 'Lagoon Reflections', tag: 'Spinosaurus', tone: 'water' },
  { id: 4, title: 'Forest Floor', tag: 'Stegosaurus', tone: 'forest' },
  { id: 5, title: 'Volcano Awakening', tag: 'Geology', tone: 'lava' },
  { id: 6, title: 'Pack at Dusk', tag: 'Raptors', tone: 'dusk' },
  { id: 7, title: 'Plains Migration', tag: 'Triceratops', tone: 'plains' },
  { id: 8, title: 'Helix Chamber', tag: 'Genetics', tone: 'lab' },
  { id: 9, title: 'Night Watch', tag: 'Predator', tone: 'night' }
]

export const stats = [
  { label: 'Specimens Living', value: '64', sub: 'across 12 sectors' },
  { label: 'Species Restored', value: '23', sub: 'Cretaceous → Jurassic' },
  { label: 'Park Area', value: '2,400', sub: 'hectares, fully secured' },
  { label: 'Active Researchers', value: '180+', sub: 'in paleogenetics' }
]

export const timeline = [
  { year: '1990', event: 'InGen is founded by Dr. Ellie Sattler and Dr. Alan Grant.' },
  { year: '1995', event: 'First successful de-extinction: a juvenile Triceratops.' },
  { year: '2002', event: 'Park opens in Sector 1, Costa Rica.' },
  { year: '2014', event: 'Genetic safeguards triple. The Park is reopened.' },
  { year: '2026', event: 'Jurassic Adventure Park goes fully digital and immersive.' }
]

export const team = [
  { name: 'Dr. Maya Reyes', role: 'Head Paleogeneticist', initials: 'MR' },
  { name: 'Captain Liam Cole', role: 'Director of Security', initials: 'LC' },
  { name: 'Dr. Priya Singh', role: 'Lead Habitat Engineer', initials: 'PS' },
  { name: 'Jorge Okafor', role: 'Master Field Guide', initials: 'JO' }
]
