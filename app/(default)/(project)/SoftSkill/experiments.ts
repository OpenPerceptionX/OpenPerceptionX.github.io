// Task outcomes follow Table S2. Figure 5 shows examples from all three tasks.
export const tasks = [
  {
    id: "grasping",
    label: "Grasping",
    title: "Adaptive grasping",
    description:
      "The robot grasps objects that vary widely in shape, size and material, including an orange, a drink can and a miniature tree. It lifts each object and places it in a basket.",
    before: 25,
    after: 30,
    clip: 7,
  },
  {
    id: "page-turning",
    label: "Page turning",
    title: "Bookmark-aware page turning",
    description:
      "The robot hooks its fingertips under the cover and opens the book. It slides the bookmark away with its index finger, then turns a single page without disturbing the sheets underneath.",
    before: 24,
    after: 30,
    clip: 8,
  },
  {
    id: "rinsing",
    label: "Rinsing",
    title: "Ingredient rinsing",
    description:
      "The robot opens the tap to add water to the basin and shuts it off. It flexes and extends four fingers to stir the rice, then tilts the basin to drain the water while keeping the rice inside.",
    before: 16,
    after: 28,
    clip: 9,
  },
] as const;

// Tables S3 and S4. Each surface starts from the same checkpoint.
// The file number identifies the matching ImageKit clip and its local poster.
type Surface = {
  id: string;
  name: string;
  before: number;
  after: number;
  corrections: number;
  clip: number;
};

export const environments: readonly Surface[] = [
  { id: "black-grid", name: "Black grid", before: 13, after: 30, corrections: 18, clip: 1 },
  { id: "pink-grid", name: "Pink grid", before: 12, after: 30, corrections: 19, clip: 2 },
  { id: "grey", name: "Grey", before: 18, after: 30, corrections: 15, clip: 3 },
  { id: "dotted", name: "Dotted", before: 12, after: 30, corrections: 17, clip: 4 },
  { id: "yellow-grid", name: "Yellow grid", before: 12, after: 30, corrections: 15, clip: 5 },
  { id: "uneven", name: "Uneven surface", before: 10, after: 30, corrections: 20, clip: 6 },
];

export const primitives = [
  {
    name: "Enveloping grasp",
    examples: [
      ["orange", "Orange"],
      ["grasp-grapes", "Grapes"],
      ["grasp-bread", "Bread"],
    ],
  },
  {
    name: "Three-finger pinch",
    examples: [
      ["pinch-three", "Pig figurine"],
      ["pinch-milk", "Bottle"],
      ["pinch-cake", "Cupcake"],
    ],
  },
  {
    name: "Two-finger pinch",
    examples: [
      ["pinch-two", "Egg"],
      ["pinch-tube", "Tube"],
      ["pinch-duck", "Toy duck"],
    ],
  },
] as const;
