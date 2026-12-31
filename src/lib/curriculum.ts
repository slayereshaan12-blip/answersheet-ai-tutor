export type MistakeType =
  | "conceptual"
  | "calculation"
  | "incomplete"
  | "wrong-formula"
  | "careless";

export type SubjectId = "math" | "physics" | "chemistry" | "biology";

export type PracticeQ = {
  prompt: string;
  hint: string;
  answer: string;
  difficulty: 1 | 2 | 3;
};

export type BankItem = {
  number: string;
  topic: string;
  marks: number;
  prompt: string;
  studentWrote: string;
  correct: string;
  whyWrong: string;
  concept: string;
  working: string;
  type: MistakeType;
  severity: "minor" | "major";
  wasWrong: boolean;
  practice: PracticeQ[];
};

export type Chapter = {
  id: string;
  name: string;
  items: BankItem[];
};

export type Subject = {
  id: SubjectId;
  name: string;
  chapters: Chapter[];
};

export const BOARDS = ["CBSE", "ICSE", "JEE", "NEET", "State board"] as const;

export const SUBJECTS: Subject[] = [
  {
    id: "math",
    name: "Math",
    chapters: [
      {
        id: "quadratic",
        name: "Quadratic equations",
        items: [
          {
            number: "1",
            topic: "Nature of roots",
            marks: 2,
            prompt: "For x² − 5x + 6 = 0, state the nature of the roots.",
            studentWrote: "Discriminant = 25 − 24 = 1, so roots are real and equal.",
            correct: "D = 1 > 0, so roots are real and unequal.",
            whyWrong: "D > 0 means two distinct real roots. Equal roots need D = 0.",
            concept:
              "The discriminant D = b² − 4ac tells you how many real roots a quadratic has. Positive: two different real roots. Zero: one repeated real root. Negative: no real roots.",
            working: "a=1, b=−5, c=6. D = 25 − 24 = 1 > 0. Roots are real and distinct: 2 and 3.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Nature of roots of x² + 4x + 4 = 0?", hint: "Compute D first.", answer: "D = 0, real and equal roots (−2, −2).", difficulty: 1 },
              { prompt: "Nature of roots of 2x² + 3x + 5 = 0?", hint: "D = b² − 4ac.", answer: "D = 9 − 40 = −31 < 0, no real roots.", difficulty: 2 },
              { prompt: "For which k does x² − 2kx + 9 = 0 have equal roots?", hint: "Set D = 0.", answer: "4k² − 36 = 0 ⇒ k = ±3.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Factorisation",
            marks: 3,
            prompt: "Solve x² − 5x + 6 = 0 by factorisation.",
            studentWrote: "(x − 2)(x − 3) = 0 so x = 2 or x = 3.",
            correct: "x = 2 or x = 3.",
            whyWrong: "This one is correct.",
            concept: "Look for two numbers that multiply to c and add to b.",
            working: "2 × 3 = 6 and 2 + 3 = 5, so (x − 2)(x − 3) = 0.",
            type: "careless",
            severity: "minor",
            wasWrong: false,
            practice: [
              { prompt: "Factor x² − 7x + 12.", hint: "Pairs of 12.", answer: "(x − 3)(x − 4).", difficulty: 1 },
              { prompt: "Solve 2x² − 7x + 3 = 0.", hint: "Split the middle term.", answer: "(2x − 1)(x − 3) = 0, x = 1/2 or 3.", difficulty: 2 },
              { prompt: "Solve x² − 5x − 14 = 0.", hint: "One positive, one negative factor.", answer: "(x − 7)(x + 2) = 0, x = 7 or −2.", difficulty: 2 },
            ],
          },
          {
            number: "3",
            topic: "Quadratic formula",
            marks: 4,
            prompt: "Solve 2x² + 3x − 2 = 0 using the quadratic formula.",
            studentWrote: "x = (−3 ± √(9 + 16)) / 2 = (−3 ± 5) / 2.",
            correct: "x = 1/2 or x = −2.",
            whyWrong: "The denominator is 2a = 4, not 2. You also dropped the factor of a.",
            concept:
              "The formula is x = (−b ± √(b² − 4ac)) / (2a). The 2a in the denominator is the most common slip.",
            working: "a=2, b=3, c=−2. D = 9 + 16 = 25. x = (−3 ± 5) / 4. So x = 2/4 = 1/2 or x = −8/4 = −2.",
            type: "wrong-formula",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Write the quadratic formula from memory.", hint: "2a is the whole denominator.", answer: "x = (−b ± √(b² − 4ac)) / (2a).", difficulty: 1 },
              { prompt: "Solve x² + 2x − 8 = 0 with the formula.", hint: "a = 1.", answer: "x = (−2 ± 6) / 2 ⇒ x = 2 or −4.", difficulty: 2 },
              { prompt: "Solve 3x² − 5x − 2 = 0.", hint: "D = 25 + 24.", answer: "x = (5 ± 7) / 6 ⇒ x = 2 or x = −1/3.", difficulty: 3 },
            ],
          },
        ],
      },
      {
        id: "trig",
        name: "Trigonometric identities",
        items: [
          {
            number: "1",
            topic: "Pythagorean identity",
            marks: 2,
            prompt: "Prove that sin²θ + cos²θ = 1 is consistent with sin 30° and cos 30°.",
            studentWrote: "sin 30 = 1/2, cos 30 = 1/2, so (1/2)² + (1/2)² = 1/2 ≠ 1. Identity fails.",
            correct: "cos 30° = √3/2, and (1/2)² + (√3/2)² = 1.",
            whyWrong: "cos 30° was memorised as 1/2. That value belongs to sin 30° and cos 60°.",
            concept: "Standard angles: sin 30 = 1/2, cos 30 = √3/2, sin 60 = √3/2, cos 60 = 1/2. They swap.",
            working: "(1/2)² + (√3/2)² = 1/4 + 3/4 = 1.",
            type: "careless",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "State sin 45° and cos 45°.", hint: "They are equal.", answer: "Both are 1/√2.", difficulty: 1 },
              { prompt: "Evaluate sin²60° + cos²60°.", hint: "You should not need a calculator.", answer: "3/4 + 1/4 = 1.", difficulty: 2 },
              { prompt: "If sin θ = 3/5 and θ is acute, find cos θ.", hint: "Use 1 − sin².", answer: "cos θ = 4/5.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "tan identity",
            marks: 3,
            prompt: "Simplify (1 − cos²A) / sin A.",
            studentWrote: "sin²A / sin A = sin A. Left the domain unstated.",
            correct: "sin A, for sin A ≠ 0.",
            whyWrong: "The algebra is right, but cancelling sin A needs sin A ≠ 0. The mark scheme wants the restriction.",
            concept: "Cancelling a factor is only valid where that factor is not zero.",
            working: "1 − cos²A = sin²A, so sin²A / sin A = sin A when sin A ≠ 0.",
            type: "incomplete",
            severity: "minor",
            wasWrong: true,
            practice: [
              { prompt: "Simplify tan A · cos A.", hint: "tan = sin/cos.", answer: "sin A, cos A ≠ 0.", difficulty: 1 },
              { prompt: "Simplify (sec²A − 1) / tan A.", hint: "sec² − 1 = tan².", answer: "tan A, tan A ≠ 0.", difficulty: 2 },
              { prompt: "Simplify sin A / (1 + cos A) + (1 + cos A) / sin A.", hint: "Common denominator.", answer: "2 / sin A = 2 csc A.", difficulty: 3 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    chapters: [
      {
        id: "motion",
        name: "Motion in a straight line",
        items: [
          {
            number: "1",
            topic: "Equations of motion",
            marks: 3,
            prompt: "A car starts from rest and reaches 20 m/s in 4 s. Find acceleration and distance.",
            studentWrote: "a = v/t = 5 m/s². s = ut + at = 0 + 5×4 = 20 m.",
            correct: "a = 5 m/s², s = 40 m.",
            whyWrong: "The distance equation used was missing the ½. s = ut + ½at².",
            concept:
              "From rest, distance is half of acceleration times time squared, not a×t. Average speed is (u+v)/2, which also gives 10 × 4 = 40 m.",
            working: "a = (20 − 0)/4 = 5 m/s². s = 0 + ½ × 5 × 16 = 40 m.",
            type: "wrong-formula",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Write the three equations of motion.", hint: "v, s, v².", answer: "v = u + at; s = ut + ½at²; v² = u² + 2as.", difficulty: 1 },
              { prompt: "u = 0, a = 2 m/s², t = 5 s. Find s.", hint: "½at².", answer: "25 m.", difficulty: 2 },
              { prompt: "u = 10 m/s, v = 0, a = −2 m/s². Find s.", hint: "v² = u² + 2as.", answer: "s = 25 m.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Graphs",
            marks: 2,
            prompt: "What does the slope of a velocity–time graph represent?",
            studentWrote: "Distance.",
            correct: "Acceleration.",
            whyWrong: "Slope is rise/run = Δv/Δt, which is acceleration. Area under the graph is displacement.",
            concept: "On a v–t graph, slope = acceleration and area = displacement. Students often swap the two.",
            working: "slope = Δv / Δt = a. Area = ∫v dt = s.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "What does the area under a v–t graph give?", hint: "Not the slope.", answer: "Displacement.", difficulty: 1 },
              { prompt: "A horizontal line on a v–t graph means what acceleration?", hint: "Slope is zero.", answer: "Zero acceleration (constant velocity).", difficulty: 2 },
              { prompt: "v–t is a straight line from (0, 0) to (4 s, 8 m/s). Find a and s.", hint: "Slope and triangle area.", answer: "a = 2 m/s², s = 16 m.", difficulty: 3 },
            ],
          },
        ],
      },
      {
        id: "electricity",
        name: "Current electricity",
        items: [
          {
            number: "1",
            topic: "Ohm's law",
            marks: 2,
            prompt: "A 12 V battery drives 0.5 A through a resistor. Find R.",
            studentWrote: "R = I/V = 0.5/12 = 0.042 Ω.",
            correct: "R = 24 Ω.",
            whyWrong: "Ohm's law is V = IR, so R = V/I, not I/V.",
            concept: "Resistance is how many volts you need per ampere. Larger R means smaller current for the same voltage.",
            working: "R = 12 / 0.5 = 24 Ω.",
            type: "wrong-formula",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "State Ohm's law in symbols.", hint: "V, I, R.", answer: "V = IR.", difficulty: 1 },
              { prompt: "R = 10 Ω, V = 5 V. Find I.", hint: "I = V/R.", answer: "0.5 A.", difficulty: 1 },
              { prompt: "Two 6 Ω resistors in series on a 12 V battery. Find current.", hint: "Series resistances add.", answer: "R = 12 Ω, I = 1 A.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Series resistors",
            marks: 3,
            prompt: "3 Ω and 6 Ω in series. Equivalent resistance?",
            studentWrote: "1/R = 1/3 + 1/6 so R = 2 Ω.",
            correct: "9 Ω.",
            whyWrong: "The reciprocal rule is for parallel resistors. Series resistors add directly.",
            concept: "Series: same current, voltages add, R = R1 + R2. Parallel: same voltage, currents add, 1/R = 1/R1 + 1/R2.",
            working: "R = 3 + 6 = 9 Ω.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "4 Ω and 4 Ω in series.", hint: "Add.", answer: "8 Ω.", difficulty: 1 },
              { prompt: "4 Ω and 4 Ω in parallel.", hint: "Reciprocal.", answer: "2 Ω.", difficulty: 2 },
              { prompt: "2 Ω in series with a parallel pair of 6 Ω and 3 Ω.", hint: "Do the parallel pair first.", answer: "Parallel = 2 Ω, total = 4 Ω.", difficulty: 3 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    chapters: [
      {
        id: "mole",
        name: "Mole concept",
        items: [
          {
            number: "1",
            topic: "Molar mass",
            marks: 2,
            prompt: "How many moles are in 88 g of CO₂? (C=12, O=16)",
            studentWrote: "Molar mass = 12 + 16 = 28 g. Moles = 88/28 = 3.14.",
            correct: "2 moles.",
            whyWrong: "CO₂ has two oxygen atoms. Molar mass is 12 + 32 = 44 g/mol.",
            concept: "Count every atom in the formula before adding atomic masses. The subscript multiplies that element only.",
            working: "M(CO₂) = 12 + 2×16 = 44 g/mol. n = 88/44 = 2 mol.",
            type: "calculation",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Molar mass of H₂O?", hint: "Two hydrogens.", answer: "18 g/mol.", difficulty: 1 },
              { prompt: "Moles in 36 g of water?", hint: "Divide by 18.", answer: "2 mol.", difficulty: 1 },
              { prompt: "Mass of 0.25 mol of CaCO₃ (Ca=40, C=12, O=16).", hint: "M = 100.", answer: "25 g.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Stoichiometry",
            marks: 3,
            prompt: "2H₂ + O₂ → 2H₂O. Moles of water from 4 mol H₂ with excess O₂?",
            studentWrote: "4 mol water, because 4 mol hydrogen were used.",
            correct: "4 mol water.",
            whyWrong: "This one is correct — the ratio H₂ : H₂O is 2 : 2.",
            concept: "Use the coefficient ratio, not the number of substances.",
            working: "2 mol H₂ → 2 mol H₂O, so 4 mol H₂ → 4 mol H₂O.",
            type: "conceptual",
            severity: "minor",
            wasWrong: false,
            practice: [
              { prompt: "From the same equation, moles of O₂ needed for 4 mol H₂?", hint: "Ratio 2 : 1.", answer: "2 mol O₂.", difficulty: 2 },
              { prompt: "N₂ + 3H₂ → 2NH₃. Moles of NH₃ from 6 mol H₂?", hint: "3 H₂ give 2 NH₃.", answer: "4 mol.", difficulty: 2 },
              { prompt: "If only 1 mol O₂ is available with 4 mol H₂, which is limiting and how much water forms?", hint: "O₂ runs out first.", answer: "O₂ is limiting; 2 mol water.", difficulty: 3 },
            ],
          },
        ],
      },
      {
        id: "acids",
        name: "Acids, bases and salts",
        items: [
          {
            number: "1",
            topic: "pH",
            marks: 2,
            prompt: "A solution has [H⁺] = 1×10⁻³ mol/L. Find pH and say if it is acid or base.",
            studentWrote: "pH = 3, so it is basic.",
            correct: "pH = 3, acidic.",
            whyWrong: "The number is right. The classification is not: pH below 7 is acidic.",
            concept: "pH = −log[H⁺]. Lower pH means more acidic. 7 is neutral at 25 °C, above 7 is basic.",
            working: "pH = −log(10⁻³) = 3 < 7, so acidic.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "pH of [H⁺] = 10⁻⁷?", hint: "−log.", answer: "7, neutral.", difficulty: 1 },
              { prompt: "Is pH 9 acid or base?", hint: "Compare with 7.", answer: "Basic.", difficulty: 1 },
              { prompt: "[H⁺] if pH = 2?", hint: "10^(−pH).", answer: "1×10⁻² mol/L.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Neutralisation",
            marks: 3,
            prompt: "Complete: HCl + NaOH → ?",
            studentWrote: "NaCl + H₂.",
            correct: "NaCl + H₂O.",
            whyWrong: "Acid plus base gives salt and water, not hydrogen gas. Hydrogen gas is from acid plus metal.",
            concept: "Neutralisation: H⁺ from the acid and OH⁻ from the base form water. The leftover ions form the salt.",
            working: "HCl + NaOH → NaCl + H₂O.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "H₂SO₄ + 2KOH → ?", hint: "Salt + water.", answer: "K₂SO₄ + 2H₂O.", difficulty: 2 },
              { prompt: "Which gas from Zn + HCl?", hint: "Metal + acid.", answer: "Hydrogen.", difficulty: 1 },
              { prompt: "Why is neutralisation exothermic?", hint: "H⁺ + OH⁻.", answer: "Forming water from H⁺ and OH⁻ releases heat.", difficulty: 3 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "biology",
    name: "Biology",
    chapters: [
      {
        id: "cell",
        name: "Cell — the unit of life",
        items: [
          {
            number: "1",
            topic: "Organelles",
            marks: 2,
            prompt: "Which organelle is the site of photosynthesis, and which makes ATP in respiration?",
            studentWrote: "Both happen in the chloroplast.",
            correct: "Photosynthesis: chloroplast. Aerobic respiration ATP: mitochondrion.",
            whyWrong: "Chloroplasts capture light. Mitochondria run aerobic respiration in both plant and animal cells.",
            concept:
              "Plant cells have both. Chloroplast = food making. Mitochondrion = releasing energy from food. Animals have mitochondria only.",
            working: "Light reactions and Calvin cycle: chloroplast. Krebs cycle and electron transport: mitochondrion.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Name the organelle called the powerhouse.", hint: "ATP.", answer: "Mitochondrion.", difficulty: 1 },
              { prompt: "Do animal cells have chloroplasts?", hint: "They do not photosynthesise.", answer: "No.", difficulty: 1 },
              { prompt: "Where are ribosomes found, and what do they make?", hint: "Not only on rough ER.", answer: "Free in cytosol and on rough ER; they make proteins.", difficulty: 3 },
            ],
          },
          {
            number: "2",
            topic: "Cell membrane",
            marks: 3,
            prompt: "Why is the plasma membrane called selectively permeable?",
            studentWrote: "It lets every small molecule in and blocks every large one.",
            correct: "It allows some substances through and blocks others, using both size and specific transport proteins.",
            whyWrong: "Size is only part of it. Glucose is larger than many ions yet enters through transporters, while some small molecules are blocked.",
            concept: "Selective permeability means the cell chooses, via lipids and proteins, not a simple size sieve.",
            working: "O₂ and CO₂ diffuse through lipids. Ions and glucose need channels or carriers. The membrane can refuse either.",
            type: "incomplete",
            severity: "minor",
            wasWrong: true,
            practice: [
              { prompt: "Name one molecule that crosses by simple diffusion.", hint: "Small and nonpolar.", answer: "Oxygen or carbon dioxide.", difficulty: 1 },
              { prompt: "What is osmosis?", hint: "A special case of diffusion.", answer: "Diffusion of water across a selectively permeable membrane.", difficulty: 2 },
              { prompt: "A plant cell in very salty water. What happens and why?", hint: "Water leaves.", answer: "It plasmolyses: water leaves by osmosis toward the higher solute outside.", difficulty: 3 },
            ],
          },
        ],
      },
      {
        id: "heredity",
        name: "Heredity",
        items: [
          {
            number: "1",
            topic: "Mendelian ratio",
            marks: 3,
            prompt: "A heterozygous tall pea (Tt) is crossed with another Tt. Give the phenotypic ratio.",
            studentWrote: "1 tall : 1 short.",
            correct: "3 tall : 1 short.",
            whyWrong: "That 1:1 ratio is for Tt × tt (a test cross), not Tt × Tt.",
            concept:
              "Tt × Tt gives TT, Tt, Tt, tt. Tall is dominant, so three of the four offspring show tall.",
            working: "Gametes T and t from each parent. Punnett: TT, Tt, Tt, tt. Phenotypes 3:1.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Genotypic ratio of Tt × Tt?", hint: "Count TT, Tt, tt separately.", answer: "1 TT : 2 Tt : 1 tt.", difficulty: 2 },
              { prompt: "Phenotypic ratio of Tt × tt if T is dominant?", hint: "Test cross.", answer: "1 tall : 1 short.", difficulty: 2 },
              { prompt: "Both parents are tt. Can any offspring be tall?", hint: "No T allele is present.", answer: "No. All offspring are tt, short.", difficulty: 1 },
            ],
          },
          {
            number: "2",
            topic: "Sex determination",
            marks: 2,
            prompt: "In humans, who determines the sex of the child, and why?",
            studentWrote: "The mother, because she carries the child.",
            correct: "The father. Sperm carry either X or Y; eggs carry only X.",
            whyWrong: "The mother always contributes an X. The sperm contributes X (XX, girl) or Y (XY, boy).",
            concept: "Human females are XX, males are XY. The father's gamete decides the pair.",
            working: "Egg: X. Sperm: X or Y with equal chance. XX or XY.",
            type: "conceptual",
            severity: "major",
            wasWrong: true,
            practice: [
              { prompt: "Sex chromosomes of a human male?", hint: "One is Y.", answer: "XY.", difficulty: 1 },
              { prompt: "Can a mother pass a Y chromosome to her son?", hint: "She does not have one.", answer: "No.", difficulty: 2 },
              { prompt: "Why is the expected ratio about 1:1?", hint: "Two sperm types.", answer: "Half the sperm carry X and half carry Y.", difficulty: 2 },
            ],
          },
        ],
      },
    ],
  },
];

export function findSubject(id: string) {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}

export function findChapter(subjectId: string, chapterId: string) {
  const subject = findSubject(subjectId);
  return subject.chapters.find((c) => c.id === chapterId) ?? subject.chapters[0];
}
