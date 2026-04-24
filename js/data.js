// Data module - chỉ chứa nội dung từ transcript Part 1 + vocab pool từ 3 PPT
// Transcript gốc: Northsea Lifeboat Volunteer (IELTS Listening CAM 19 Test 2 Part 2)

const FULL_TRANSCRIPT = "I never really planned to be a lifeboat volunteer when I came to live in Northsea. I'd been working in London as a website designer, but although that was interesting, I didn't like city life. I'd been really keen on boats as a teenager, and I thought if I went to live by the sea, I might be able to pursue that interest a bit more in my free time. Then I found that the Lifeboat Institution was looking for volunteers, so I decided to apply. The Lifeboat Institution building here in Northsea's hard to miss; it's one of the largest in the country. It was built fifteen years ago with funds provided by a generous member of the public, who'd lived here all her life.";

// Vocab pools (for MCQ distractors) - from 3 PPT files
const NOUN_POOL = [
  "a lifeboat volunteer", "a website designer", "city life", "boats", "a teenager",
  "Institution building", "funds", "a generous member", "the public", "interest"
];

const ADJ_POOL = ["interesting", "hard", "the largest"];

const VERB_POOL = [
  "planned", "keen on", "went", "might be able to", "pursue", "found",
  "looking for", "decided", "apply", "miss", "built", "provided"
];

// 25 gaps = 25 vocab items from PPTs (Nouns 10 + Adjectives 3 + Verbs 12)
const GAPS = [
  // --- Sentence 1 ---
  { before: "I never really", answer: "planned", after: "to be a lifeboat volunteer when I came to live in Northsea.", type: "verb" },
  { before: "I never really planned to be", answer: "a lifeboat volunteer", after: "when I came to live in Northsea.", type: "noun", alt: ["lifeboat volunteer"] },

  // --- Sentence 2 ---
  { before: "I'd been working in London as", answer: "a website designer", after: ", but although that was interesting, I didn't like city life.", type: "noun", alt: ["website designer"] },
  { before: "I'd been working in London as a website designer, but although that was", answer: "interesting", after: ", I didn't like city life.", type: "adj" },
  { before: "But although that was interesting, I didn't like", answer: "city life", after: ".", type: "noun" },

  // --- Sentence 3 ---
  { before: "I'd been really", answer: "keen on", after: "boats as a teenager.", type: "verb" },
  { before: "I'd been really keen on", answer: "boats", after: "as a teenager.", type: "noun" },
  { before: "I'd been really keen on boats as", answer: "a teenager", after: ".", type: "noun", alt: ["teenager"] },

  // --- Sentence 4 ---
  { before: "And I thought if I", answer: "went", after: "to live by the sea.", type: "verb" },

  // --- Sentence 5 ---
  { before: "I", answer: "might be able to", after: "pursue that interest a bit more in my free time.", type: "verb" },
  { before: "I might be able to", answer: "pursue", after: "that interest a bit more in my free time.", type: "verb" },
  { before: "I might be able to pursue that", answer: "interest", after: "a bit more in my free time.", type: "noun" },

  // --- Sentence 6 ---
  { before: "Then I", answer: "found", after: "that the Lifeboat Institution was looking for volunteers.", type: "verb" },
  { before: "Then I found that the Lifeboat Institution was", answer: "looking for", after: "volunteers.", type: "verb" },

  // --- Sentence 7 ---
  { before: "So I", answer: "decided", after: "to apply.", type: "verb" },
  { before: "So I decided to", answer: "apply", after: ".", type: "verb" },

  // --- Sentence 8 ---
  { before: "The Lifeboat", answer: "Institution building", after: "here in Northsea is hard to miss.", type: "noun" },
  { before: "The Lifeboat Institution building here in Northsea is", answer: "hard", after: "to miss.", type: "adj" },
  { before: "The Lifeboat Institution building here in Northsea is hard to", answer: "miss", after: ".", type: "verb" },

  // --- Sentence 9 ---
  { before: "It is one of", answer: "the largest", after: "in the country.", type: "adj", alt: ["largest"] },

  // --- Sentence 10 ---
  { before: "It was", answer: "built", after: "fifteen years ago with funds provided by a generous member of the public.", type: "verb" },
  { before: "It was built fifteen years ago with", answer: "funds", after: "provided by a generous member of the public.", type: "noun" },
  { before: "It was built fifteen years ago with funds", answer: "provided", after: "by a generous member of the public.", type: "verb" },
  { before: "It was built fifteen years ago with funds provided by", answer: "a generous member", after: "of the public.", type: "noun", alt: ["generous member"] },
  { before: "It was built fifteen years ago with funds provided by a generous member of", answer: "the public", after: ".", type: "noun", alt: ["public"] }
];

// Helper: get pool by gap type
function poolForType(type) {
  if (type === 'noun') return NOUN_POOL;
  if (type === 'adj') return ADJ_POOL;
  return VERB_POOL;
}

// Helper: generate MCQ options for a gap (4 for noun/verb, 3 for adj)
function buildOptions(gap) {
  const pool = poolForType(gap.type);
  const distractorCount = (gap.type === 'adj') ? 2 : 3;
  const others = pool.filter(w => w !== gap.answer);
  const shuffled = others.slice().sort(() => Math.random() - 0.5);
  const distractors = shuffled.slice(0, distractorCount);
  return [gap.answer].concat(distractors).sort(() => Math.random() - 0.5);
}
