export interface Project {
  id: number;
  title: string;
  category: 'Featured' | 'Creative' | 'Personal';
  description: string;
  detail: string;
  tags: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'The Midsummer Night\u2019s Ballroom',
    category: 'Featured',
    description: 'Red Rose\u2019s gilded stage: roses, thorns, dancing, and a flawless performance.',
    detail:
      'A visual archive of the ballroom where Red Rose reigns as dancer, noble, and the unseen hand behind the curtain. Every detail keeps the mood theatrical, crimson, and properly aristocratic.',
    tags: ['Ballroom', 'Red Rose', 'Ignis'],
    link: '#',
  },
  {
    id: 2,
    title: 'House Flora Dress Code',
    category: 'Creative',
    description: 'A colour study of white, pink, red, and the hidden echelon of black.',
    detail:
      'Inspired by House Flora\u2019s hierarchy: children in white, young maidens in pink, adulthood in vibrant red, and a secret black echelon beyond it all.',
    tags: ['House Flora', 'Crimson', 'Black Echelon'],
    link: '#',
  },
  {
    id: 3,
    title: 'The British Femboy Parlour',
    category: 'Personal',
    description: 'A soft little corner for ribbons, tea, waistcoats, and a dramatic red rose.',
    detail:
      'A personal moodboard for the Akagi version of the Silver Palace: elegant, playful, unmistakably femboy, and always ready for a rainy London entrance.',
    tags: ['Femboy', 'Earl Grey', 'Softness'],
    link: '#',
  },
  {
    id: 4,
    title: 'The Bloodbath Mystery',
    category: 'Creative',
    description: 'Rose petals, black gloves, and the beautiful danger behind the smile.',
    detail:
      'Red Rose\u2019s Motive reimagined as a set of crimson-and-silver case notes: flowers, dancing, blood, and a black gown waiting beyond the red.',
    tags: ['Motive', 'Rose Petals', 'Mystery'],
    link: '#',
  },
  {
    id: 5,
    title: 'A Flawless Performance',
    category: 'Featured',
    description: 'A stage-bow study in red roses, thorned vines, and dangerous charm.',
    detail:
      'The curtain rises on Red Rose at the top of the stairs. The audience is dazzled, the roses bloom, and the performance ends exactly when she decides it does.',
    tags: ['Dancer', 'Theatre', 'Assassin'],
    link: '#',
  },
  {
    id: 6,
    title: 'Red Ribbon, Silver Button',
    category: 'Personal',
    description: 'The Akagi wardrobe: soft tailoring with just enough ballroom drama.',
    detail:
      'A lookbook of ribboned collars, fitted waistcoats, thigh-highs, dark gloves, and polished silver details made for a very pretty entrance.',
    tags: ['Wardrobe', 'Ribbons', 'Femboy'],
    link: '#',
  },
];

export interface WardrobeItem {
  image: string;
  title: string;
  caption: string;
  mood: 'Soft' | 'Ballroom' | 'Black Echelon';
}

export const wardrobeItems: WardrobeItem[] = [
  {
    image:
      'https://www.silverpalacemeta.com/images/blog/silver-palace-red-rose-dancer-title-page.webp',
    title: 'The Title Page',
    caption: 'Red Rose, Dancer — framed in roses, candles, and a little danger.',
    mood: 'Ballroom',
  },
  {
    image:
      'https://www.silverpalacemeta.com/images/blog/silver-palace-red-rose-dancer-acquaintance-intel.webp',
    title: 'Acquaintance Intel',
    caption: 'A mysterious noble, a star dancer, and strings pulled behind the scenes.',
    mood: 'Soft',
  },
  {
    image:
      'https://www.silverpalacemeta.com/images/blog/silver-palace-red-rose-bloodbath-mystery-motive.webp',
    title: 'The Bloodbath Mystery',
    caption: 'Rose petals, black gloves, and the prettiest sort of danger.',
    mood: 'Soft',
  },
  {
    image:
      'https://www.silverpalacemeta.com/images/blog/silver-palace-red-rose-bloodbath-mystery-motive-ballroom.webp',
    title: 'Beyond the Red',
    caption: 'Black is the hidden echelon. Enter the ballroom, darling.',
    mood: 'Black Echelon',
  },
];

export interface TeaBlend {
  name: string;
  description: string;
  glow: string;
}

export const teaBlends: TeaBlend[] = [
  {
    name: 'Crimson Rose Black Tea',
    description: 'Full-bodied and dramatic. Steeped once, remembered forever.',
    glow: 'rgba(184, 29, 58, 0.45)',
  },
  {
    name: 'Royal Earl Grey',
    description: 'Soft bergamot with a blush of cream. The polite choice.',
    glow: 'rgba(242, 166, 184, 0.45)',
  },
  {
    name: 'Silver Needle White Tea',
    description: 'Pale, quiet, and faintly luminous. For moonlit deductions.',
    glow: 'rgba(200, 208, 223, 0.4)',
  },
];
