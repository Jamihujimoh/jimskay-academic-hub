import type { Course, Topic, Question, PastPaper, Announcement, PlannerEvent } from '../types/academic';
import { CHEM_COVER_IMAGE, MATH_COVER_IMAGE, PHY_COVER_IMAGE, PLATFORM_DEFAULTS } from '../lib/platformConfig';
import { getCurriculumForCourse } from './curriculum';

function curriculumTitles(courseId: string, fallback: string[]): string[] {
  const c = getCurriculumForCourse(courseId);
  return c ? c.topics.map((t) => t.title) : fallback;
}

/**
 * Proposed initial OAU 100-level course catalogue.
 * Clearly labeled as "proposed" — subject to official verification against current OAU records.
 */
export const STARTER_COURSES: Course[] = [
  {
    id: 'mth-101',
    code: 'MTH 101',
    title: 'Elementary Mathematics I (Algebra & Trigonometry)',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Mathematics',
    level: '100 Level',
    semester: 'Harmattan',
    units: 3,
    description: 'Sets, real numbers, quadratic theory, sequences, binomial theorem, mathematical induction, complex numbers, and circular functions.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: MATH_COVER_IMAGE,
    learningObjectives: [
      'Perform set operations and construct simple logical proofs.',
      'Solve quadratic equations, inequalities, and polynomial problems.',
      'Apply the binomial theorem and principle of mathematical induction.',
      'Work fluently with complex numbers and trigonometric identities.',
    ],
    outlineTopics: curriculumTitles('mth-101', []),
    status: 'published',
  },
  {
    id: 'mth-103',
    code: 'MTH 103',
    title: 'Elementary Mathematics III (Vectors & Coordinate Geometry)',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Mathematics',
    level: '100 Level',
    semester: 'Harmattan',
    units: 3,
    description: 'Vector algebra in two and three dimensions, straight lines, circles, conic sections, and introductory kinematics.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: MATH_COVER_IMAGE,
    learningObjectives: [
      'Compute dot products, cross products, and vector projections.',
      'Derive equations of lines, circles, parabolas, ellipses, and hyperbolas.',
    ],
    outlineTopics: curriculumTitles('mth-103', []),
    status: 'published',
  },
  {
    id: 'chm-101',
    code: 'CHM 101',
    title: 'Introductory General Chemistry I',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Chemistry',
    level: '100 Level',
    semester: 'Harmattan',
    units: 3,
    description: 'Atomic structure, periodicity, chemical bonding, stoichiometry, gases, thermochemistry, and chemical equilibrium.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: CHEM_COVER_IMAGE,
    learningObjectives: [
      'Relate electron configuration to periodic properties.',
      'Apply stoichiometry and gas laws to quantitative chemical problems.',
      'Predict bonding types and molecular geometry using VSEPR theory.',
    ],
    outlineTopics: curriculumTitles('chm-101', []),
    status: 'published',
  },
  {
    id: 'chm-107',
    code: 'CHM 107',
    title: 'Experimental General Chemistry I',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Chemistry',
    level: '100 Level',
    semester: 'Harmattan',
    units: 1,
    description: 'Laboratory safety, volumetric analysis, acid-base titrations, qualitative inorganic analysis, and measurement uncertainty.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: CHEM_COVER_IMAGE,
    learningObjectives: ['Calculate molarities, dilutions, and titration equivalence accurately.', 'Document laboratory observations and error analysis rigorously.'],
    outlineTopics: ['Laboratory Safety & Apparatus', 'Significant Figures & Error Analysis', 'Volumetric Titrations', 'Redox Titrimetry', 'Qualitative Ion Tests'],
    status: 'published',
  },
  {
    id: 'phy-101',
    code: 'PHY 101',
    title: 'General Physics I (Mechanics & Properties of Matter)',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Physics and Engineering Physics',
    level: '100 Level',
    semester: 'Harmattan',
    units: 3,
    description: 'Units and dimensions, kinematics, Newton’s laws, work and energy, momentum, rotational dynamics, gravitation, and elasticity.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: PHY_COVER_IMAGE,
    learningObjectives: [
      'Verify physical equations using dimensional analysis.',
      'Analyze linear and projectile motion with constant acceleration.',
      'Apply conservation of momentum and mechanical energy.',
    ],
    outlineTopics: curriculumTitles('phy-101', []),
    status: 'published',
  },
  {
    id: 'phy-103',
    code: 'PHY 103',
    title: 'General Physics III (Thermal Physics & Oscillations)',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Physics and Engineering Physics',
    level: '100 Level',
    semester: 'Harmattan',
    units: 2,
    description: 'Temperature, calorimetry, heat transfer, laws of thermodynamics, simple harmonic motion, and introductory wave phenomena.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: PHY_COVER_IMAGE,
    learningObjectives: ['Solve heat capacity and phase-change problems.', 'Model simple harmonic oscillators mathematically.'],
    outlineTopics: curriculumTitles('phy-103', []),
    status: 'published',
  },
  {
    id: 'phy-107',
    code: 'PHY 107',
    title: 'Experimental Physics I',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Physics and Engineering Physics',
    level: '100 Level',
    semester: 'Harmattan',
    units: 1,
    description: 'Vernier calipers, micrometer screw gauge, error propagation, linearizing graphs, and classical mechanics practical experiments.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    coverImage: PHY_COVER_IMAGE,
    learningObjectives: ['Propagate random and systematic measurement uncertainties.', 'Extract physical constants from linear regression plots.'],
    outlineTopics: ['Precision Instruments', 'Significant Figures & Uncertainties', 'Error Propagation', 'Graph Plotting & Slope Analysis', 'Pendulum & Hooke’s Law Labs'],
    status: 'published',
  },
  {
    id: 'get-101',
    code: 'GET 101',
    title: 'Engineer in Society',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Technology',
    department: 'General Engineering',
    level: '100 Level',
    semester: 'Harmattan',
    units: 1,
    description: 'Foundations of engineering practice, ethics, safety, sustainability, professional bodies, and societal responsibility.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    learningObjectives: ['Evaluate engineering decisions against ethical and safety frameworks.', 'Identify major Nigerian and global engineering regulatory bodies.'],
    outlineTopics: curriculumTitles('get-101', []),
    status: 'published',
  },
  {
    id: 'gst-111',
    code: 'GST 111',
    title: 'Communication in English',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'General Studies',
    department: 'Use of English',
    level: '100 Level',
    semester: 'Harmattan',
    units: 2,
    description: 'Academic reading, note-taking, grammar, sentence structure, paragraph coherence, vocabulary, and clear scholarly writing.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    learningObjectives: ['Analyze academic passages for main ideas and inferences.', 'Apply grammatical concord, punctuation, and logical transitions accurately.'],
    outlineTopics: curriculumTitles('gst-111', []),
    status: 'published',
  },
  {
    id: 'mee-101',
    code: 'MEE 101',
    title: 'Introduction to Mechanical Engineering',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Technology',
    department: 'Mechanical Engineering',
    level: '100 Level',
    semester: 'Harmattan',
    units: 2,
    description: 'History, philosophy, branches, applied mechanics, fluid and thermal systems, industrial production, professional ethics, sustainability, and renewable energy systems (provisional outline).',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Provisional v1.0',
    learningObjectives: [
      'Explain the historical evolution, scope, and major branches of mechanical engineering.',
      'Relate core principles of mechanics, thermodynamics, fluids, and manufacturing to real systems.',
      'Evaluate professional ethics, sustainability, and renewable energy challenges.',
    ],
    outlineTopics: curriculumTitles('mee-101', []),
    status: 'published',
  },
  {
    id: 'lib-001',
    code: 'LIB 001',
    title: 'Use of Library & Study Skills',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'General Studies',
    department: 'Library & Information',
    level: '100 Level',
    semester: 'Harmattan',
    units: 0,
    description: 'Information literacy, cataloguing and classification systems (LC, Dewey), citation ethics, plagiarism avoidance, and digital research.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    learningObjectives: ['Locate books and journals using standard classification schemes.', 'Apply accurate referencing and avoid academic plagiarism.'],
    outlineTopics: curriculumTitles('lib-001', []),
    status: 'published',
  },
  {
    id: 'bio-101',
    code: 'BIO 101',
    title: 'General Biology I',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Botany & Zoology',
    level: '100 Level',
    semester: 'Harmattan',
    units: 2,
    description: 'Cell structure and organization, biomolecules, genetics, inheritance, evolution, and basic principles of ecology.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Proposed v1.0',
    learningObjectives: ['Compare prokaryotic and eukaryotic cellular organelles.', 'Apply Mendelian ratios to monohybrid and dihybrid crosses.'],
    outlineTopics: curriculumTitles('bio-101', []),
    status: 'published',
  },
  {
    id: 'cee-101',
    code: 'CEE 101',
    title: 'Introduction to Civil Engineering',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Technology',
    department: 'Civil Engineering',
    level: '100 Level',
    semester: 'Harmattan',
    units: 2,
    description:
      'History, branches, engineering materials, building construction, surveying, structural fundamentals, soil & foundations, water/environmental systems, transportation, construction management, professional bodies (NSE, COREN, NICE, ICE, ASCE), ethics, careers, and allied professions.',
    verificationStatus: 'proposed',
    targetQuestionCount: 5000,
    syllabusVersion: 'Provisional v1.0',
    learningObjectives: [
      'Trace the historical evolution, major branches, and societal impact of civil engineering globally and in Nigeria.',
      'Explain fundamental principles of materials, building construction, surveying, structures, geotechnics, water/environment, transport, and construction management.',
      'Distinguish the mandates of NSE, COREN, NICE, and international bodies alongside roles in government, industry, academia, and allied professions.',
    ],
    outlineTopics: curriculumTitles('cee-101', []),
    status: 'published',
  },
];

export const STARTER_TOPICS: Topic[] = [
  {
    id: 'mth101-sets-logic',
    courseId: 'mth-101',
    orderIndex: 1,
    title: 'Elementary Set Theory & Logic',
    subtopic: 'Set operations, Venn diagrams, cardinality, and De Morgan’s laws',
    introduction:
      'Set theory provides the exact formal language used across algebra, calculus, probability, and computer science to group and relate mathematical objects without ambiguity. Every function, relation, and event space in university mathematics rests on set operations.',
    objectives: [
      'Specify sets unambiguously using roster and set-builder notation.',
      'Evaluate union, intersection, difference, symmetric difference, complement, and Cartesian products.',
      'Prove and apply De Morgan’s laws, distributive laws, and the two- and three-set inclusion-exclusion principles.',
      'Determine subset counts, proper subset counts, and power-set cardinalities.',
    ],
    prerequisites: 'Basic arithmetic, elementary algebraic notation, and logical connectives (and, or, not).',
    notes: `### 1. Sets, Membership & Subsets
A **set** is a well-defined collection of distinct objects called *elements*. Membership is denoted $x \\in A$ (and non-membership $x \\notin A$). Sets can be written in roster form, such as $A = \\{2, 4, 6, 8\\}$, or set-builder form, such as $B = \\{x \\in \\mathbb{Z} : 1 \\le x \\le 5\\}$.

A set $A$ is a **subset** of $B$ ($A \\subseteq B$) if every element of $A$ is also in $B$:

$$\\forall x,\\; (x \\in A \\implies x \\in B)$$

If $A \\subseteq B$ and $A \\ne B$, then $A$ is a **proper subset** ($A \\subset B$). For any finite set $A$ with cardinality $n(A) = n$, the **power set** $\\mathcal{P}(A)$—the set of all subsets of $A$—has cardinality:

$$n(\\mathcal{P}(A)) = 2^n, \\qquad \\text{proper subsets} = 2^n - 1$$

### 2. Core Set Operations (inside Universal Set $U$)
• **Union:** $A \\cup B = \\{x \\in U : x \\in A \\text{ or } x \\in B\\}$.
• **Intersection:** $A \\cap B = \\{x \\in U : x \\in A \\text{ and } x \\in B\\}$.
• **Difference:** $A \\setminus B = A - B = \\{x \\in U : x \\in A \\text{ and } x \\notin B\\} = A \\cap B'$.
• **Symmetric Difference:** $A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.
• **Complement:** $A' = U - A = \\{x \\in U : x \\notin A\\}$.
• **Cartesian Product:** $A \\times B = \\{(a, b) : a \\in A,\\; b \\in B\\}$ with $n(A \\times B) = n(A)\\cdot n(B)$.

### 3. Fundamental Algebraic Laws of Sets
• **Distributive Laws:** $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ and $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$.
• **De Morgan’s Laws:** $(A \\cup B)' = A' \\cap B'$ and $(A \\cap B)' = A' \\cup B'$.
• **Absorption Laws:** $A \\cup (A \\cap B) = A$ and $A \\cap (A \\cup B) = A$.
• **Involution:** $(A')' = A$.

### 4. Inclusion–Exclusion Principle
Counting elements in unions requires correcting for overlaps so shared elements are counted exactly once:

$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$

For three finite sets $A, B, C$:

$$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)$$

When solving word problems, always assign a variable $x$ to the innermost overlap $n(A \\cap B \\cap C)$ first, then work outward using *only* regions (e.g., $n(A \\text{ only})$).`,
    keyDefinitions: [
      'Empty Set ($\\emptyset$): The unique set with no elements; $n(\\emptyset) = 0$, whereas $n(\\{\\emptyset\\}) = 1$.',
      'Disjoint Sets: Two sets $A$ and $B$ sharing no elements ($A \\cap B = \\emptyset$).',
      'Power Set $\\mathcal{P}(A)$: The collection of all subsets of $A$, including $\\emptyset$ and $A$ itself.',
      'Equivalent vs Equal Sets: Equal sets have identical elements; equivalent sets simply share the same cardinality ($n(A) = n(B)$).',
    ],
    formulas: [
      { label: "De Morgan's Law I", expression: "(A \\cup B)' = A' \\cap B'", meaning: 'Complement turns a union into an intersection of complements.' },
      { label: "De Morgan's Law II", expression: "(A \\cap B)' = A' \\cup B'", meaning: 'Complement turns an intersection into a union of complements.' },
      { label: 'Two-Set Inclusion–Exclusion', expression: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', meaning: 'Subtracts the double-counted intersection.' },
      { label: 'Power Set Cardinality', expression: 'n(\\mathcal{P}(A)) = 2^{n(A)}', meaning: 'Each element independently has two choices: in or out.' },
    ],
    workedExamples: [
      {
        problem: 'In a class of $60$ students, $38$ study Physics ($P$), $30$ study Chemistry ($C$), and $12$ study neither. Find the number studying (a) both subjects and (b) Physics only.',
        solution: 'Students studying at least one subject: $n(P \\cup C) = 60 - 12 = 48$. Using inclusion–exclusion: $48 = 38 + 30 - n(P \\cap C) \\implies n(P \\cap C) = 68 - 48 = 20$. For Physics only: $n(P \\setminus C) = 38 - 20 = 18$ students.',
      },
      {
        problem: 'How many proper subsets and non-empty proper subsets does $A = \\{a, b, c, d, e\\}$ possess?',
        solution: 'Since $n(A) = 5$, total subsets $= 2^5 = 32$. Excluding $A$ itself gives $32 - 1 = 31$ proper subsets. Excluding both $\\emptyset$ and $A$ gives $32 - 2 = 30$ non-empty proper subsets.',
      },
      {
        problem: "Simplify $\\left[(A \\cup B)' \\cup (A' \\cap B)\\right]'$ using set laws.",
        solution: "First apply De Morgan to $(A \\cup B)' = A' \\cap B'$. Then $(A' \\cap B') \\cup (A' \\cap B) = A' \\cap (B' \\cup B) = A' \\cap U = A'$. Taking the outer complement gives $(A')' = A$.",
      },
    ],
    applications: 'Relational database queries (SQL JOIN, UNION, INTERSECT), probability event spaces, digital logic gate simplification, and formal algorithm verification.',
    commonMistakes: [
      'Confusing $\\emptyset$ (zero elements) with $\\{\\emptyset\\}$ (one element, which happens to be the empty set).',
      'Forgetting to subtract $n(A \\cap B)$—or failing to add back $n(A \\cap B \\cap C)$ in three-set problems.',
      "Leaving the union symbol unchanged when applying De Morgan’s laws: $(A \\cup B)' \\ne A' \\cup B'$.",
      'Mixing up “$A$” (total in circle $A$) with “$A$ only” ($A \\setminus (B \\cup C)$).',
    ],
    summary: 'Always define the universal set $U$ clearly, count subsets using $2^n$, simplify expressions using De Morgan and distributive laws, and populate Venn diagrams strictly from the innermost intersection outward.',
    quickRevision: "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$ · $n(\\mathcal{P}(A)) = 2^n$ · $(A \\cup B)' = A' \\cap B'$ · $(A \\cap B)' = A' \\cup B'$",
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'mth101-quadratics',
    courseId: 'mth-101',
    orderIndex: 2,
    title: 'Quadratic Equations & Polynomials',
    subtopic: 'Completing the square, discriminant, Vieta’s formulas, and Remainder/Factor theorems',
    introduction:
      'Quadratic equations and higher-degree polynomials model parabolic motion, optimization, circuit resonances, and algebraic factorization. Mastering Vieta’s relations and the Factor Theorem lets you solve root problems cleanly without expanding radicals.',
    objectives: [
      'Derive the quadratic formula by completing the square.',
      'Classify root nature using the discriminant $\\Delta = b^2 - 4ac$.',
      'Evaluate symmetric functions of roots ($\\alpha^2 + \\beta^2$, $\\alpha^3 + \\beta^3$, $1/\\alpha + 1/\\beta$) using Vieta’s formulas.',
      'Factor cubic and higher polynomials via the Remainder and Factor Theorems.',
    ],
    prerequisites: 'Linear equations, algebraic expansion, and basic factorization.',
    notes: `### 1. Derivation of the Quadratic Formula
Consider the general quadratic $ax^2 + bx + c = 0$ with $a \\ne 0$. Divide through by $a$ and complete the square:

$$x^2 + \\frac{b}{a}x = -\\frac{c}{a} \\implies \\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}$$

Taking square roots yields the quadratic formula:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

### 2. Nature of Roots (Discriminant $\\Delta = b^2 - 4ac$)
• $\\Delta > 0$: Two distinct real roots (if $\\Delta$ is a perfect square and $a, b, c \\in \\mathbb{Q}$, roots are rational).
• $\\Delta = 0$: Two equal (repeated) real roots $x = -\\frac{b}{2a}$; the curve is tangent to the $x$-axis.
• $\\Delta < 0$: Two complex conjugate roots $p \\pm qi$ ($q \\ne 0$); no real $x$-intercepts.

### 3. Vieta’s Formulas (Sum & Product of Roots)
If $\\alpha$ and $\\beta$ are the roots of $ax^2 + bx + c = 0$:

$$\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}$$

A new quadratic with roots $\\gamma, \\delta$ is written as $x^2 - (\\gamma + \\delta)x + \\gamma\\delta = 0$. Essential symmetric identities:
• $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$
• $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$
• $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$

### 4. Remainder & Factor Theorems
When polynomial $P(x)$ is divided by $(x - k)$, the remainder is $R = P(k)$. More generally, dividing by $(ax - b)$ leaves remainder $P(b/a)$. By the **Factor Theorem**, $(x - k)$ is a factor of $P(x)$ if and only if $P(k) = 0$.`,
    keyDefinitions: [
      'Discriminant ($\\Delta$): $b^2 - 4ac$, determining whether roots are distinct real, repeated real, or complex conjugate.',
      'Symmetric Function of Roots: An expression in $\\alpha, \\beta$ unchanged when $\\alpha$ and $\\beta$ are swapped.',
      'Monic Polynomial: A polynomial whose leading coefficient equals $1$.',
    ],
    formulas: [
      { label: 'Quadratic Formula', expression: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', meaning: 'Exact roots of $ax^2 + bx + c = 0$ for $a \\ne 0$.' },
      { label: 'Sum of Roots', expression: '\\alpha + \\beta = -\\frac{b}{a}', meaning: 'Vieta sum relation.' },
      { label: 'Product of Roots', expression: '\\alpha\\beta = \\frac{c}{a}', meaning: 'Vieta product relation.' },
      { label: 'Remainder Theorem', expression: 'R = P\\!\\left(\\frac{b}{a}\\right)', meaning: 'Remainder on dividing $P(x)$ by $(ax - b)$.' },
    ],
    workedExamples: [
      {
        problem: 'If $\\alpha$ and $\\beta$ are the roots of $2x^2 - 7x + 3 = 0$, compute $\\alpha^2 + \\beta^2$ and $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$.',
        solution: 'Here $a=2, b=-7, c=3$, so $\\alpha + \\beta = \\frac{7}{2}$ and $\\alpha\\beta = \\frac{3}{2}$. Thus $\\alpha^2 + \\beta^2 = \\left(\\frac{7}{2}\\right)^2 - 2\\left(\\frac{3}{2}\\right) = \\frac{49}{4} - \\frac{12}{4} = \\frac{37}{4}$. Also $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha+\\beta}{\\alpha\\beta} = \\frac{7/2}{3/2} = \\frac{7}{3}$.',
      },
      {
        problem: 'Find the value of $k$ such that $(x - 2)$ is a factor of $P(x) = x^3 + kx^2 - 5x + 6$.',
        solution: 'By the Factor Theorem, $P(2) = 0$: $2^3 + k(2^2) - 5(2) + 6 = 0 \\implies 8 + 4k - 10 + 6 = 0 \\implies 4k + 4 = 0 \\implies k = -1$.',
      },
    ],
    applications: 'Projectile peak optimization, RLC circuit damping classification, structural deflection curves, and partial fraction decomposition.',
    commonMistakes: [
      'Forgetting the minus sign in $\\alpha + \\beta = -b/a$ (especially when $b$ is already negative).',
      'Substituting $x = -k$ instead of $x = +k$ when dividing by $(x - k)$.',
      'Dividing by zero when simplifying $ax^2 + bx = 0$ by cancelling $x$ (always factor $x(ax + b) = 0$ instead).',
    ],
    summary: 'Check $\\Delta = b^2 - 4ac$ to predict root type, use Vieta identities instead of solving messy roots, and evaluate $P(k)$ directly for polynomial remainders.',
    quickRevision: '$\\Delta = b^2 - 4ac$ · $\\alpha + \\beta = -b/a$ · $\\alpha\\beta = c/a$ · $(x-k) \\mid P(x) \\iff P(k) = 0$',
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'mth101-complex',
    courseId: 'mth-101',
    orderIndex: 3,
    title: 'Complex Numbers',
    subtopic: 'Rectangular & polar form, conjugates, Argand diagram, and De Moivre’s theorem',
    introduction:
      'Complex numbers extend the real number line into a two-dimensional plane by introducing the imaginary unit $i$ satisfying $i^2 = -1$. They make AC circuit analysis, signal processing, and every polynomial equation solvable.',
    objectives: [
      'Perform addition, subtraction, multiplication, and conjugate division of complex numbers.',
      'Compute modulus $|z|$ and principal argument $\\arg(z) \\in (-\\pi, \\pi]$ accurately in all four quadrants.',
      'Convert between rectangular ($x + yi$), polar ($r\\operatorname{cis}\\theta$), and Euler ($re^{i\\theta}$) forms.',
      'Apply De Moivre’s theorem to evaluate powers and $n$-th roots of complex numbers.',
    ],
    prerequisites: 'Trigonometric values on all four quadrants and quadratic equations.',
    notes: `### 1. Algebraic Form & Conjugates
A complex number is $z = x + yi$ where $x = \\operatorname{Re}(z) \\in \\mathbb{R}$, $y = \\operatorname{Im}(z) \\in \\mathbb{R}$, and $i^2 = -1$. Powers of $i$ repeat every $4$: $i^1 = i,\\; i^2 = -1,\\; i^3 = -i,\\; i^4 = 1$.

The **complex conjugate** is $\\bar{z} = x - yi$. Multiplying by the conjugate eliminates $i$ from denominators:

$$z\\bar{z} = x^2 + y^2 = |z|^2 \\implies \\frac{z_1}{z_2} = \\frac{z_1\\bar{z}_2}{|z_2|^2}$$

### 2. Modulus & Principal Argument (Argand Plane)
Representing $z = x + yi$ as the point $(x, y)$:

$$r = |z| = \\sqrt{x^2 + y^2}, \\qquad \\tan\\theta = \\frac{y}{x} \\quad (\\text{adjust quadrant!})$$

• **Quadrant I** ($x>0, y>0$): $\\theta = \\alpha$
• **Quadrant II** ($x<0, y>0$): $\\theta = \\pi - \\alpha$
• **Quadrant III** ($x<0, y<0$): $\\theta = -(\\pi - \\alpha)$
• **Quadrant IV** ($x>0, y<0$): $\\theta = -\\alpha$

where $\\alpha = \\arctan(|y/x|)$. Useful modulus rules: $|z_1 z_2| = |z_1||z_2|$ and $|z_1 / z_2| = |z_1| / |z_2|$.

### 3. Polar Form, Euler’s Formula & De Moivre’s Theorem
$$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$$

For any integer $n$, **De Moivre’s Theorem** states:

$$\\big[r(\\cos\\theta + i\\sin\\theta)\\big]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$$

The $n$ distinct $n$-th roots of $z = r(\\cos\\theta + i\\sin\\theta)$ are:

$$w_k = r^{1/n}\\left[\\cos\\left(\\frac{\\theta + 2k\\pi}{n}\\right) + i\\sin\\left(\\frac{\\theta + 2k\\pi}{n}\\right)\\right], \\quad k = 0, 1, \\dots, n-1$$`,
    keyDefinitions: [
      'Imaginary Unit ($i$): Defined by $i^2 = -1$.',
      'Modulus ($|z|$): Euclidean distance from the origin to $(x, y)$ on the Argand diagram.',
      'Principal Argument ($\\operatorname{Arg}(z)$): Angle $\\theta$ measured counterclockwise from the positive real axis, bounded in $(-\\pi, \\pi]$.',
    ],
    formulas: [
      { label: 'Division via Conjugate', expression: '\\frac{a+bi}{c+di} = \\frac{(ac+bd) + (bc-ad)i}{c^2 + d^2}', meaning: 'Rationalizes the denominator using $c - di$.' },
      { label: 'Quotient Modulus', expression: '\\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}', meaning: 'Saves full division when only magnitude is needed.' },
      { label: "De Moivre's Theorem", expression: '(re^{i\\theta})^n = r^n(\\cos n\\theta + i\\sin n\\theta)', meaning: 'Converts exponentiation into angle multiplication.' },
    ],
    workedExamples: [
      {
        problem: 'Find the modulus of $z = \\frac{3 + 4i}{1 - i}$.',
        solution: 'Instead of expanding first, apply the quotient modulus law: $|3 + 4i| = \\sqrt{3^2 + 4^2} = 5$ and $|1 - i| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$. Hence $|z| = \\frac{5}{\\sqrt{2}} = \\frac{5\\sqrt{2}}{2}$.',
      },
      {
        problem: 'Evaluate $(1 + i)^8$ using De Moivre’s theorem.',
        solution: 'For $1 + i$, $r = \\sqrt{2}$ and $\\theta = \\frac{\\pi}{4}$. Therefore $(1 + i)^8 = (\\sqrt{2})^8\\left[\\cos(8\\cdot\\frac{\\pi}{4}) + i\\sin(8\\cdot\\frac{\\pi}{4})\\right] = 16(\\cos 2\\pi + i\\sin 2\\pi) = 16$.',
      },
    ],
    applications: 'AC electrical impedance ($Z = R + j\\omega L$), Fourier transforms, quantum wavefunctions, and 2D rotational transformations.',
    commonMistakes: [
      'Taking $\\arctan(y/x)$ blindly without checking Quadrant II or III signs.',
      'Forgetting the negative sign on $i^2 = -1$ when expanding $(a + bi)(c + di)$.',
      'Missing roots by stopping early instead of running $k = 0, 1, \\dots, n - 1$ for $n$-th roots.',
    ],
    summary: 'Always sketch $z$ on the Argand diagram to verify its quadrant, multiply numerator and denominator by the conjugate when dividing, and switch to polar form for high powers or roots.',
    quickRevision: '$i^2 = -1$ · $|z| = \\sqrt{x^2+y^2}$ · $z\\bar{z} = |z|^2$ · $[r\\operatorname{cis}\\theta]^n = r^n\\operatorname{cis}(n\\theta)$',
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'mth101-sequences-binomial',
    courseId: 'mth-101',
    orderIndex: 4,
    title: 'Sequences, Series & Binomial Theorem',
    subtopic: 'AP, GP, convergence of infinite series, and binomial expansion',
    introduction:
      'Sequences capture discrete patterns—from compound interest and algorithm runtimes to polynomial approximations. The Binomial Theorem gives a closed-form expansion for $(a + b)^n$ without repeated multiplication.',
    objectives: [
      'Compute the $n$-th term and partial sums of Arithmetic (AP) and Geometric (GP) Progressions.',
      'Determine convergence and compute $S_\\infty$ when $|r| < 1$.',
      'Apply the general binomial term $T_{r+1}$ to find specific coefficients or constant terms.',
    ],
    prerequisites: 'Indices, factorial notation $n!$, and algebraic simplification.',
    notes: `### 1. Arithmetic & Geometric Progressions
For an **Arithmetic Progression** (first term $a$, common difference $d$):

$$T_n = a + (n - 1)d, \\qquad S_n = \\frac{n}{2}\\big[2a + (n - 1)d\\big] = \\frac{n}{2}(a + l)$$

For a **Geometric Progression** (first term $a$, common ratio $r \\ne 1$):

$$T_n = ar^{n-1}, \\qquad S_n = \\frac{a(1 - r^n)}{1 - r} \\quad (|r| < 1 \\implies S_\\infty = \\frac{a}{1 - r})$$

### 2. The Binomial Theorem (Positive Integer $n$)
$$(a + b)^n = \\sum_{r=0}^{n} \\binom{n}{r} a^{n-r} b^r, \\qquad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$

The **$(r+1)$-th term** is $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$. To find the **term independent of $x$** (constant term), simplify the total power of $x$ in $T_{r+1}$ as a linear function of $r$, set that exponent equal to $0$, and substitute $r$ back in.

For rational or negative index $n$ with $|x| < 1$:

$$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\cdots$$`,
    keyDefinitions: [
      'Common Ratio ($r$): Constant ratio $T_{k+1}/T_k$ between consecutive terms of a GP.',
      'Convergence: An infinite GP sums to a finite limit $S_\\infty$ if and only if $|r| < 1$.',
      'Binomial Coefficient $\\binom{n}{r}$: Number of ways to choose $r$ objects from $n$ without regard to order.',
    ],
    formulas: [
      { label: 'AP Sum', expression: 'S_n = \\frac{n}{2}[2a + (n-1)d]', meaning: 'Sum of first $n$ terms of an arithmetic progression.' },
      { label: 'Infinite GP Sum', expression: 'S_\\infty = \\frac{a}{1-r}, \\; |r| < 1', meaning: 'Convergent sum of an infinite geometric series.' },
      { label: 'Binomial General Term', expression: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r', meaning: 'Gives the $(r+1)$-th term directly without expanding everything.' },
    ],
    workedExamples: [
      {
        problem: 'Find the term independent of $x$ in the expansion of $\\left(x^2 + \\frac{1}{x}\\right)^6$.',
        solution: 'General term: $T_{r+1} = \\binom{6}{r}(x^2)^{6-r}(x^{-1})^r = \\binom{6}{r} x^{12 - 3r}$. Setting the exponent to zero gives $12 - 3r = 0 \\implies r = 4$. Thus the constant term is $\\binom{6}{4} = \\frac{6 \\times 5}{2} = 15$.',
      },
      {
        problem: 'Express the recurring decimal $0.363636\\dots$ as a fraction in lowest terms using an infinite GP.',
        solution: '$0.36 + 0.0036 + 0.000036 + \\cdots$ is a GP with $a = 0.36$ and $r = 0.01 < 1$. Therefore $S_\\infty = \\frac{0.36}{1 - 0.01} = \\frac{36}{99} = \\frac{4}{11}$.',
      },
    ],
    applications: 'Compound finance, numerical approximations of roots, discrete probability (Binomial distribution), and Taylor expansions in calculus.',
    commonMistakes: [
      'Confusing the index $r$ with the term position $(r+1)$ (e.g., the 5th term uses $r = 4$).',
      'Applying $S_\\infty = a/(1-r)$ when $|r| \\ge 1$, where the series actually diverges.',
    ],
    summary: 'Identify AP vs GP first, verify $|r| < 1$ before using $S_\\infty$, and always isolate the exponent of $x$ in $T_{r+1}$ for binomial coefficient questions.',
    quickRevision: '$T_n(\\text{AP}) = a+(n-1)d$ · $S_\\infty = \\frac{a}{1-r}$ · $T_{r+1} = \\binom{n}{r}a^{n-r}b^r$',
    estimatedMinutes: 40,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'mth103-vectors',
    courseId: 'mth-103',
    orderIndex: 1,
    title: 'Vectors in 2D and 3D & Vector Products',
    subtopic: 'Components, unit vectors, dot product, cross product, and projections',
    introduction:
      'Vectors encode both magnitude and direction, forming the backbone of coordinate geometry, mechanics, electromagnetism, and computer graphics. Mastery of dot and cross products turns 3D spatial problems into straightforward algebra.',
    objectives: [
      'Express vectors in standard basis $\\hat{\\mathbf{i}}, \\hat{\\mathbf{j}}, \\hat{\\mathbf{k}}$ and compute magnitudes and unit vectors.',
      'Calculate scalar (dot) products, angles between vectors, and orthogonal projections.',
      'Evaluate vector (cross) products via $3\\times 3$ determinants to find perpendicular vectors and parallelogram/triangle areas.',
      'Test vectors for orthogonality, parallelism, and coplanarity.',
    ],
    prerequisites: 'Pythagoras’ theorem, basic trigonometry, and $2\\times 2$ / $3\\times 3$ determinants.',
    notes: `### 1. Components, Magnitude & Unit Vector
In three dimensions, $\\mathbf{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k} = \\langle a_1, a_2, a_3 \\rangle$. Its magnitude and unit vector are:

$$|\\mathbf{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}, \\qquad \\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|}$$

### 2. Scalar (Dot) Product
The dot product returns a **scalar**:

$$\\mathbf{a}\\cdot\\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$$

• Non-zero vectors are **perpendicular (orthogonal)** iff $\\mathbf{a}\\cdot\\mathbf{b} = 0$.
• Scalar projection of $\\mathbf{a}$ onto $\\mathbf{b}$: $\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|}$.

### 3. Vector (Cross) Product
The cross product returns a **vector** perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$ (right-hand rule):

$$\\mathbf{a}\\times\\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad |\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$$

• Anti-commutative: $\\mathbf{a}\\times\\mathbf{b} = -(\\mathbf{b}\\times\\mathbf{a})$.
• Non-zero vectors are **parallel** iff $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{0}$.
• Area of parallelogram spanned by $\\mathbf{a}, \\mathbf{b}$ is $|\\mathbf{a}\\times\\mathbf{b}|$; area of the triangle is $\\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|$.

### 4. Scalar Triple Product & Coplanarity
Three vectors $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ are **coplanar** if and only if the volume of the parallelepiped they span vanishes: $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}) = 0$.`,
    keyDefinitions: [
      'Unit Vector ($\\hat{\\mathbf{a}}$): A vector of length $1$ pointing in the direction of $\\mathbf{a}$.',
      'Orthogonal Vectors: Non-zero vectors meeting at $90^\\circ$, satisfying $\\mathbf{a}\\cdot\\mathbf{b} = 0$.',
      'Scalar Triple Product: $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$, whose absolute value equals parallelepiped volume.',
    ],
    formulas: [
      { label: 'Angle Between Vectors', expression: '\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}', meaning: 'Exact angle in $[0, \\pi]$ from dot product.' },
      { label: 'Triangle Area', expression: 'A = \\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|', meaning: 'Half the magnitude of the cross product of adjacent side vectors.' },
      { label: 'Scalar Projection', expression: '\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|}', meaning: 'Signed component of $\\mathbf{a}$ along $\\mathbf{b}$.' },
    ],
    workedExamples: [
      {
        problem: 'Find $\\mathbf{a}\\cdot\\mathbf{b}$ and the angle between $\\mathbf{a} = 2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$ and $\\mathbf{b} = \\mathbf{i} + 2\\mathbf{j} - 2\\mathbf{k}$.',
        solution: '$\\mathbf{a}\\cdot\\mathbf{b} = 2(1) + (-1)(2) + 2(-2) = -4$. Magnitudes: $|\\mathbf{a}| = \\sqrt{4+1+4} = 3$ and $|\\mathbf{b}| = \\sqrt{1+4+4} = 3$. Thus $\\cos\\theta = \\frac{-4}{9} \\implies \\theta = \\arccos(-4/9) \\approx 116.4^\\circ$.',
      },
      {
        problem: 'Calculate $\\mathbf{a}\\times\\mathbf{b}$ for $\\mathbf{a} = \\langle 1, 2, 0 \\rangle$ and $\\mathbf{b} = \\langle 0, 3, 4 \\rangle$.',
        solution: '$\\mathbf{a}\\times\\mathbf{b} = (2\\cdot 4 - 0\\cdot 3)\\mathbf{i} - (1\\cdot 4 - 0\\cdot 0)\\mathbf{j} + (1\\cdot 3 - 2\\cdot 0)\\mathbf{k} = 8\\mathbf{i} - 4\\mathbf{j} + 3\\mathbf{k}$. Check orthogonality: $\\mathbf{a}\\cdot(\\mathbf{a}\\times\\mathbf{b}) = 8 - 8 + 0 = 0$.',
      },
    ],
    applications: 'Work ($W = \\mathbf{F}\\cdot\\mathbf{d}$), torque ($\\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F}$), Lorentz force, normal vectors of planes, and 3D lighting shaders.',
    commonMistakes: [
      'Forgetting the alternating minus sign on the $\\mathbf{j}$-component when expanding a $3\\times 3$ determinant.',
      'Assuming $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{b}\\times\\mathbf{a}$ (order flips the sign).',
      'Using $\\mathbf{a}\\cdot\\mathbf{b} = 0$ to test parallelism instead of orthogonality.',
    ],
    summary: 'Use the dot product for angles, projections, and perpendicularity checks; use the cross product for normal vectors, torque, parallelism, and areas.',
    quickRevision: '$\\mathbf{a}\\cdot\\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$ · $|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$ · $\\mathbf{a}\\perp\\mathbf{b} \\iff \\mathbf{a}\\cdot\\mathbf{b}=0$',
    estimatedMinutes: 50,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with MTH 103 vector notes.',
    authorId: 'system-starter',
  },
  {
    id: 'chm101-stoichiometry',
    courseId: 'chm-101',
    orderIndex: 1,
    title: 'Atoms, Molecules & Stoichiometry',
    subtopic: 'Mole concept, limiting reactants, solution molarity, and percentage yield',
    introduction:
      'Stoichiometry transforms balanced chemical equations into exact quantitative predictions of mass, solution concentration, gas volume, and product yield—essential for laboratory titrations and industrial synthesis.',
    objectives: [
      'Convert fluently between mass, moles, particles, molarity, and ideal gas volume.',
      'Identify the limiting reactant and excess reagent remaining after reaction.',
      'Compute empirical formulas, molecular formulas, theoretical yield, and percentage yield.',
    ],
    prerequisites: 'Balancing chemical equations and reading relative atomic masses from the periodic table.',
    notes: `### 1. The Mole & Avogadro’s Constant
One mole contains exactly $N_A = 6.022 \\times 10^{23}$ elementary entities (atoms, molecules, or ions).

$$n = \\frac{m}{M} = \\frac{N}{N_A} = C \\cdot V = \\frac{PV}{RT}$$

Always check units: mass $m$ in $\\text{g}$, molar mass $M$ in $\\text{g mol}^{-1}$, solution volume $V$ in $\\text{dm}^3$ ($1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ cm}^3$), and temperature $T$ in Kelvin ($T = t(^\\circ\\text{C}) + 273.15$).

### 2. Limiting Reactant Procedure
Consider a general balanced reaction:

$$\\ce{aA + bB -> cC + dD}$$

1. Convert every given reactant quantity into moles ($n_A, n_B$).
2. Divide each by its stoichiometric coefficient: compare $\\frac{n_A}{a}$ and $\\frac{n_B}{b}$.
3. The **smallest ratio** identifies the **limiting reactant**, which dictates the exact maximum moles of product formed.

### 3. Yield & Percentage Purity
$$\\text{Percentage Yield} = \\frac{\\text{Actual Yield}}{\\text{Theoretical Yield}} \\times 100\\%, \\qquad \\text{Percentage Purity} = \\frac{\\text{Mass of Pure Substance}}{\\text{Total Sample Mass}} \\times 100\\%$$`,
    keyDefinitions: [
      'Limiting Reactant: The reactant completely consumed first, capping product formation.',
      'Molarity ($C$): Moles of solute per $\\text{dm}^3$ ($\\text{L}$) of solution.',
      'Empirical Formula: Simplest whole-number ratio of atoms in a compound.',
    ],
    formulas: [
      { label: 'Moles from Mass', expression: 'n = \\frac{m}{M}', meaning: 'Mass in grams divided by molar mass in $\\text{g mol}^{-1}$.' },
      { label: 'Solution Moles', expression: 'n = C \\cdot V', meaning: 'Concentration ($\\text{mol dm}^{-3}$) times volume ($\\text{dm}^3$).' },
      { label: 'Ideal Gas Law', expression: 'PV = nRT', meaning: '$R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$ (SI) or $0.08206\\text{ L atm mol}^{-1}\\text{ K}^{-1}$.' },
      { label: 'Percentage Yield', expression: '\\%\\text{ Yield} = \\frac{\\text{Actual}}{\\text{Theoretical}} \\times 100\\%', meaning: 'Actual laboratory yield relative to stoichiometric limit.' },
    ],
    workedExamples: [
      {
        problem: 'How many grams of water form when $4.0\\text{ g}$ of $\\ce{H2}$ ($M = 2.0\\text{ g/mol}$) reacts with $48.0\\text{ g}$ of $\\ce{O2}$ ($M = 32.0\\text{ g/mol}$)?',
        solution: 'Balanced equation: $\\ce{2H2 + O2 -> 2H2O}$. Moles: $n(\\ce{H2}) = \\frac{4.0}{2.0} = 2.0\\text{ mol}$ (ratio $2.0/2 = 1.0$) and $n(\\ce{O2}) = \\frac{48.0}{32.0} = 1.5\\text{ mol}$ (ratio $1.5/1 = 1.5$). Thus $\\ce{H2}$ is limiting. Water formed $= 2.0\\text{ mol} \\times 18.0\\text{ g/mol} = 36.0\\text{ g}$ (with $0.5\\text{ mol} = 16.0\\text{ g}$ $\\ce{O2}$ in excess).',
      },
      {
        problem: 'Calculate the volume of $0.25\\text{ mol dm}^{-3}$ $\\ce{H2SO4}$ needed to neutralize $25.0\\text{ cm}^3$ of $0.40\\text{ mol dm}^{-3}$ $\\ce{NaOH}$.',
        solution: '$\\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$. Using $\\frac{C_A V_A}{C_B V_B} = \\frac{1}{2}$: $V_A = \\frac{0.40 \\times 25.0}{2 \\times 0.25} = 20.0\\text{ cm}^3$.',
      },
    ],
    applications: 'Acid–base and redox titrimetry (CHM 107), pharmaceutical compounding, industrial Haber synthesis, and environmental emissions calculation.',
    commonMistakes: [
      'Comparing raw masses instead of dividing moles by stoichiometric coefficients.',
      'Forgetting to convert $\\text{cm}^3$ to $\\text{dm}^3$ (divide by $1000$) when calculating $n = CV$.',
      'Plugging Celsius temperature into $PV = nRT$ instead of Kelvin.',
    ],
    summary: 'Always balance first, convert to moles second, identify the limiting reagent by dividing by coefficients, and double-check unit conversions ($\\text{cm}^3 \\to \\text{dm}^3$, $^\\circ\\text{C} \\to \\text{K}$).',
    quickRevision: '$n = m/M = CV$ · $N_A = 6.022 \\times 10^{23}$ · $\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B}$ · $PV = nRT$',
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'chm101-equilibria',
    courseId: 'chm-101',
    orderIndex: 2,
    title: 'Chemical Equilibria, pH & Le Chatelier’s Principle',
    subtopic: 'Equilibrium constants $K_c, K_p$, reaction quotient $Q$, and weak/strong acid pH',
    introduction:
      'Many reactions are reversible and reach a dynamic state where forward and reverse rates balance. Equilibrium constants quantify product yield, while Le Chatelier’s principle predicts how systems respond to concentration, pressure, or temperature shifts.',
    objectives: [
      'Write correct expressions for $K_c$ and $K_p$ excluding pure solids and pure liquids.',
      'Convert between $K_p$ and $K_c$ using $K_p = K_c(RT)^{\\Delta n}$.',
      'Predict reaction direction by comparing $Q$ with $K$, and predict shifts with Le Chatelier’s principle.',
      'Calculate pH, pOH, and $[\\ce{H+}]$ for strong acids and bases.',
    ],
    prerequisites: 'Stoichiometry, gas laws, and base-10 logarithms.',
    notes: `### 1. Equilibrium Law ($K_c$ and $K_p$)
For the reversible gaseous equilibrium:

$$\\ce{aA(g) + bB(g) <=> cC(g) + dD(g)}$$

the equilibrium constants are:

$$K_c = \\frac{[\\ce{C}]^c[\\ce{D}]^d}{[\\ce{A}]^a[\\ce{B}]^b}, \\qquad K_p = \\frac{P_C^c P_D^d}{P_A^a P_B^b} = K_c(RT)^{\\Delta n}$$

where $\\Delta n = (c + d) - (a + b)$ counts **gaseous moles only**. Pure solids and pure liquids are omitted because their activities equal $1$.

### 2. Reaction Quotient $Q$ & Le Chatelier’s Principle
• If $Q < K$: net reaction proceeds **forward** (toward products).
• If $Q = K$: system is at **dynamic equilibrium**.
• If $Q > K$: net reaction proceeds **reverse** (toward reactants).

**Effect of Stress:**
• Increasing concentration of a reactant shifts equilibrium right; removing product shifts right.
• Increasing pressure (decreasing volume) favors the side with **fewer moles of gas**.
• Increasing temperature favors the **endothermic** direction ($\\Delta H > 0$); *only temperature changes the numerical value of $K$*.
• Catalysts speed up both directions equally and **do not** shift equilibrium position.

### 3. Acids, Bases & the pH Scale (at $25^\\circ\\text{C}$)
$$K_w = [\\ce{H+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$$

$$\\text{pH} = -\\log_{10}[\\ce{H+}], \\qquad \\text{pOH} = -\\log_{10}[\\ce{OH-}], \\qquad \\text{pH} + \\text{pOH} = 14$$`,
    keyDefinitions: [
      'Dynamic Equilibrium: Forward and reverse reaction rates are equal, keeping macroscopic concentrations constant.',
      'Reaction Quotient ($Q$): Instantaneous product-to-reactant ratio evaluated away from equilibrium.',
      'Le Chatelier’s Principle: A system at equilibrium adjusts to counteract an imposed disturbance.',
    ],
    formulas: [
      { label: 'Kp–Kc Relation', expression: 'K_p = K_c(RT)^{\\Delta n}', meaning: '$\\Delta n$ is gaseous moles of products minus reactants.' },
      { label: 'pH Definition', expression: '\\text{pH} = -\\log_{10}[\\ce{H+}]', meaning: 'Valid for dilute aqueous solutions.' },
      { label: 'Water Autoionization', expression: 'K_w = [\\ce{H+}][\\ce{OH-}] = 10^{-14}', meaning: 'Implies $\\text{pH} + \\text{pOH} = 14$ at $25^\\circ\\text{C}$.' },
    ],
    workedExamples: [
      {
        problem: 'In the Haber process $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $\\Delta H = -92\\text{ kJ mol}^{-1}$. Predict the effect on ammonia yield of (a) raising pressure and (b) raising temperature.',
        solution: '(a) Left side has $1+3 = 4$ gas moles; right side has $2$ gas moles. Raising pressure favors fewer gas moles, shifting **right** (more $\\ce{NH3}$). (b) Forward reaction is exothermic, so raising temperature favors the endothermic **reverse** direction (less $\\ce{NH3}$, lower $K$).',
      },
      {
        problem: 'Find the pH of a $0.005\\text{ mol dm}^{-3}$ solution of $\\ce{Ba(OH)2}$ (strong dibasic base) at $25^\\circ\\text{C}$.',
        solution: 'Each mole yields $2$ mol $\\ce{OH-}$, so $[\\ce{OH-}] = 2 \\times 0.005 = 0.010 = 10^{-2}\\text{ mol dm}^{-3}$. Hence $\\text{pOH} = -\\log_{10}(10^{-2}) = 2$, and $\\text{pH} = 14 - 2 = 12$.',
      },
    ],
    applications: 'Industrial Haber–Bosch and Contact processes, blood bicarbonate buffering, ocean acidification, and solubility equilibria.',
    commonMistakes: [
      'Including solid ($s$) or pure liquid ($l$) species in $K_c$ or $K_p$ expressions.',
      'Claiming a catalyst shifts equilibrium yield or changes $K$.',
      'Forgetting the factor of $2$ for diprotic acids ($\\ce{H2SO4}$) or dibasic bases ($\\ce{Ba(OH)2}$).',
    ],
    summary: 'Exclude solids/liquids from $K$, remember only temperature changes $K$, use $\\Delta n$ for $K_p$–$K_c$, and link pH/pOH through $14$ at $25^\\circ\\text{C}$.',
    quickRevision: '$K_p = K_c(RT)^{\\Delta n}$ · Catalyst ≠ shift · $\\text{pH} = -\\log[\\ce{H+}]$ · $\\text{pH}+\\text{pOH}=14$',
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with CHM 101 equilibria slides.',
    authorId: 'system-starter',
  },
  {
    id: 'chm101-thermochemistry',
    courseId: 'chm-101',
    orderIndex: 3,
    title: 'Thermochemistry, Hess’s Law & Spontaneity',
    subtopic: 'Enthalpy changes, calorimetry, entropy, and Gibbs free energy',
    introduction:
      'Thermochemistry measures heat exchanged in chemical reactions, while entropy and Gibbs free energy reveal whether a process occurs spontaneously under given temperature and pressure conditions.',
    objectives: [
      'Distinguish exothermic ($\\Delta H < 0$) and endothermic ($\\Delta H > 0$) reactions.',
      'Apply Hess’s Law using enthalpies of formation, combustion, and average bond energies.',
      'Predict spontaneity using $\\Delta G = \\Delta H - T\\Delta S$.',
    ],
    prerequisites: 'Balancing chemical equations and basic algebra.',
    notes: `### 1. Calorimetry & Enthalpy ($\\Delta H$)
Heat absorbed or released at constant pressure equals the enthalpy change:

$$q = mc\\Delta T, \\qquad \\Delta H = \\frac{-q}{n}$$

### 2. Hess’s Law & Standard Enthalpy Forms
Because enthalpy is a **state function**, $\\Delta H$ depends only on initial and final states, not the pathway:

$$\\Delta H^\\circ_{\\text{rxn}} = \\sum \\Delta H^\\circ_f(\\text{products}) - \\sum \\Delta H^\\circ_f(\\text{reactants})$$

Using average bond enthalpies (gas phase):

$$\\Delta H_{\\text{rxn}} \\approx \\sum BE(\\text{bonds broken}) - \\sum BE(\\text{bonds formed})$$

### 3. Gibbs Free Energy & Spontaneity
$$\\Delta G = \\Delta H - T\\Delta S$$

• $\\Delta G < 0$: **Spontaneous** in the forward direction.
• $\\Delta G = 0$: System at **equilibrium** ($T_{\\text{eq}} = \\Delta H / \\Delta S$).
• $\\Delta G > 0$: **Non-spontaneous** (reverse process is spontaneous).

Note the **unit trap**: $\\Delta H$ is almost always given in $\\text{kJ mol}^{-1}$ while $\\Delta S$ is in $\\text{J mol}^{-1}\\text{ K}^{-1}$—always convert $\\Delta S$ by dividing by $1000$!`,
    keyDefinitions: [
      'State Function: Property depending only on current state ($H, S, G, U$), independent of reaction pathway.',
      'Entropy ($\\Delta S$): Measure of dispersal of energy/matter among accessible microstates.',
      'Hess’s Law: Total enthalpy change is identical regardless of the number of intermediate steps.',
    ],
    formulas: [
      { label: 'Calorimetry Heat', expression: 'q = mc\\Delta T', meaning: 'Heat $q$ (J) from mass $m$, specific heat $c$, and $\\Delta T$.' },
      { label: 'Hess (Formation)', expression: '\\Delta H^\\circ_{\\text{rxn}} = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react})', meaning: 'Products minus reactants for standard enthalpies of formation.' },
      { label: 'Gibbs Free Energy', expression: '\\Delta G = \\Delta H - T\\Delta S', meaning: 'Must match kJ or J units before subtracting.' },
    ],
    workedExamples: [
      {
        problem: 'For a reaction with $\\Delta H = +45.0\\text{ kJ mol}^{-1}$ and $\\Delta S = +150\\text{ J mol}^{-1}\\text{ K}^{-1}$, find the minimum temperature at which the reaction becomes spontaneous.',
        solution: 'Convert entropy: $\\Delta S = 0.150\\text{ kJ mol}^{-1}\\text{ K}^{-1}$. Set $\\Delta G = 0$: $T = \\frac{\\Delta H}{\\Delta S} = \\frac{45.0}{0.150} = 300\\text{ K}$ ($26.85^\\circ\\text{C}$). Above $300\\text{ K}$, $\\Delta G < 0$ and the reaction is spontaneous.',
      },
    ],
    applications: 'Fuel energy density calculations, Born–Haber lattice energy cycles, refrigeration cycles, and predicting biochemical ATP coupling.',
    commonMistakes: [
      'Reversing “bonds broken minus bonds formed” with “products minus reactants” (bond enthalpy is **reactants minus products**!).',
      'Forgetting to convert $\\Delta S$ from $\\text{J K}^{-1}$ to $\\text{kJ K}^{-1}$ in $\\Delta G = \\Delta H - T\\Delta S$.',
    ],
    summary: 'Products minus reactants for $\\Delta H_f^\\circ$; bonds broken minus formed for bond energies; convert $\\Delta S$ units before evaluating $\\Delta G = \\Delta H - T\\Delta S$.',
    quickRevision: '$q = mc\\Delta T$ · $\\Delta H = \\text{prod} - \\text{react}$ · $\\Delta G = \\Delta H - T\\Delta S < 0$ (spontaneous)',
    estimatedMinutes: 40,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with CHM 101 thermochemistry slides.',
    authorId: 'system-starter',
  },
  {
    id: 'phy101-kinematics',
    courseId: 'phy-101',
    orderIndex: 1,
    title: 'Kinematics & Projectile Motion',
    subtopic: 'SUVAT equations, free fall, and independent 2D trajectories',
    introduction:
      'Kinematics describes how objects move—position, velocity, and acceleration—without yet examining the forces causing the motion. Separating 2D motion into perpendicular axes makes projectile problems remarkably clean.',
    objectives: [
      'Derive and apply the four constant-acceleration equations (SUVAT).',
      'Analyze vertical free-fall using consistent upward/downward sign conventions.',
      'Resolve projectile launch velocity into horizontal and vertical components to find time of flight, peak height, and range.',
    ],
    prerequisites: 'Basic trigonometry ($\\sin, \\cos$) and solving quadratic equations.',
    notes: `### 1. Constant-Acceleration (SUVAT) Equations
Strictly valid **only when acceleration $a$ is constant**:

$$v = u + at, \\qquad s = ut + \\tfrac{1}{2}at^2, \\qquad v^2 = u^2 + 2as, \\qquad s = \\tfrac{1}{2}(u + v)t$$

### 2. Projectile Motion (Neglecting Air Drag)
For a particle launched at speed $u$ and angle $\\theta$ above the horizontal from level ground:
• **Horizontal axis ($a_x = 0$):** $u_x = u\\cos\\theta$ (constant throughout flight); $x(t) = (u\\cos\\theta)t$.
• **Vertical axis ($a_y = -g$):** $u_y = u\\sin\\theta$; $v_y(t) = u\\sin\\theta - gt$; $y(t) = (u\\sin\\theta)t - \\tfrac{1}{2}gt^2$.

At the **highest point**, $v_y = 0$, while horizontal velocity $v_x = u\\cos\\theta$ is unchanged (so total speed is $u\\cos\\theta$, *not* zero!).

$$T = \\frac{2u\\sin\\theta}{g}, \\qquad H = \\frac{u^2\\sin^2\\theta}{2g}, \\qquad R = \\frac{u^2\\sin 2\\theta}{g}$$

Eliminating $t$ yields the **trajectory equation** (a parabola):

$$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$$

On level ground, range $R$ is maximized at $\\theta = 45^\\circ$, and complementary launch angles $\\theta$ and $90^\\circ - \\theta$ produce identical horizontal ranges.`,
    keyDefinitions: [
      'Displacement ($s$): Shortest directed vector from initial position to final position (m).',
      'Velocity ($v$): Rate of change of displacement with time, $v = \\frac{ds}{dt}$ ($\\text{m s}^{-1}$).',
      'Range ($R$): Horizontal distance between launch and landing points at equal elevation.',
    ],
    formulas: [
      { label: 'Time of Flight', expression: 'T = \\frac{2u\\sin\\theta}{g}', meaning: 'Total flight time for level launch and landing.' },
      { label: 'Maximum Height', expression: 'H = \\frac{u^2\\sin^2\\theta}{2g}', meaning: 'Vertical apex where $v_y = 0$.' },
      { label: 'Horizontal Range', expression: 'R = \\frac{u^2\\sin 2\\theta}{g}', meaning: 'Maximum at $\\theta = 45^\\circ$.' },
      { label: 'Velocity–Position Link', expression: 'v^2 = u^2 + 2as', meaning: 'Best when time $t$ is neither given nor requested.' },
    ],
    workedExamples: [
      {
        problem: 'A stone is projected from level ground at $40\\text{ m s}^{-1}$ at $30^\\circ$ above the horizontal ($g = 10\\text{ m s}^{-2}$). Find $T$, $H$, and $R$.',
        solution: '$u_x = 40\\cos 30^\\circ = 20\\sqrt{3}\\text{ m s}^{-1}$, $u_y = 40\\sin 30^\\circ = 20\\text{ m s}^{-1}$. Then $T = \\frac{2(20)}{10} = 4.0\\text{ s}$, $H = \\frac{20^2}{2(10)} = 20\\text{ m}$, and $R = u_x T = 20\\sqrt{3}(4) = 80\\sqrt{3} \\approx 138.6\\text{ m}$.',
      },
      {
        problem: 'A car accelerates uniformly from $12\\text{ m s}^{-1}$ to $30\\text{ m s}^{-1}$ over $126\\text{ m}$. Find its acceleration.',
        solution: 'Time is unknown, so use $v^2 = u^2 + 2as$: $30^2 = 12^2 + 2a(126) \\implies 900 - 144 = 252a \\implies a = \\frac{756}{252} = 3.0\\text{ m s}^{-2}$.',
      },
    ],
    applications: 'Ballistics, sports analytics, civil water-jet design, and introductory orbital/aerospace mechanics.',
    commonMistakes: [
      'Saying speed is zero at maximum height (only $v_y = 0$; $v_x = u\\cos\\theta$ remains).',
      'Using level-ground range formula $R = u^2\\sin 2\\theta/g$ when launching from a cliff onto lower ground.',
      'Inconsistent sign conventions between upward $u_y$ and downward $g$.',
    ],
    summary: 'Declare a positive direction first, separate $x$ and $y$ axes cleanly, and link the two directions using flight time $t$.',
    quickRevision: '$v = u + at$ · $s = ut + \\frac{1}{2}at^2$ · $T = \\frac{2u\\sin\\theta}{g}$ · $H = \\frac{u^2\\sin^2\\theta}{2g}$ · $R = \\frac{u^2\\sin 2\\theta}{g}$',
    estimatedMinutes: 45,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
  {
    id: 'phy101-momentum-energy',
    courseId: 'phy-101',
    orderIndex: 2,
    title: 'Momentum, Energy & Conservation Laws',
    subtopic: 'Work–energy theorem, collisions, impulse, and power',
    introduction:
      'Conservation of linear momentum and conservation of mechanical energy solve complex multi-body interactions—collisions, rockets, pendulums, and ramps—without tracking rapidly changing forces.',
    objectives: [
      'Apply the Work–Energy Theorem and conservation of mechanical energy.',
      'Distinguish elastic, inelastic, and completely inelastic collisions.',
      'Compute impulse $J = F\\Delta t = \\Delta p$ and mechanical power $P = Fv$.',
    ],
    prerequisites: 'Newton’s laws of motion and basic vector components.',
    notes: `### 1. Work, Kinetic & Potential Energy
$$W = \\mathbf{F}\\cdot\\mathbf{s} = Fs\\cos\\theta, \\qquad K = \\tfrac{1}{2}mv^2, \\qquad U_g = mgh, \\qquad U_s = \\tfrac{1}{2}kx^2$$

The **Work–Energy Theorem** states that net work done equals the change in kinetic energy: $W_{\\text{net}} = \\Delta K$. When only conservative forces act, total mechanical energy is conserved:

$$K_i + U_i = K_f + U_f$$

### 2. Linear Momentum & Collisions
Linear momentum $\\mathbf{p} = m\\mathbf{v}$. In an isolated system (zero net external force), total momentum is **always** conserved:

$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$

• **Elastic collision:** Both momentum AND kinetic energy are conserved; relative speed of separation equals relative speed of approach ($e = 1$).
• **Inelastic collision:** Momentum conserved, some kinetic energy lost to heat/sound ($0 < e < 1$).
• **Completely inelastic collision:** Bodies stick together with common velocity $v = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ ($e = 0$).

### 3. Power
$$P = \\frac{W}{t} = \\mathbf{F}\\cdot\\mathbf{v} = Fv\\cos\\theta \\qquad (1\\text{ W} = 1\\text{ J s}^{-1})$$`,
    keyDefinitions: [
      'Impulse ($J$): Change in linear momentum, $J = \\int F\\,dt = \\Delta p$ ($\\text{N s}$).',
      'Conservative Force: Force whose work is path-independent (gravity, ideal spring).',
      'Coefficient of Restitution ($e$): Ratio $(v_2 - v_1)/(u_1 - u_2)$ measuring collision elasticity.',
    ],
    formulas: [
      { label: 'Work–Energy Theorem', expression: 'W_{\\text{net}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2', meaning: 'Net work transforms directly into kinetic energy.' },
      { label: 'Momentum Conservation', expression: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2', meaning: 'Valid for all isolated collisions (elastic or inelastic).' },
      { label: 'Instantaneous Power', expression: 'P = Fv\\cos\\theta', meaning: 'Rate of doing mechanical work.' },
    ],
    workedExamples: [
      {
        problem: 'A $2\\text{ kg}$ trolley moving at $6\\text{ m s}^{-1}$ collides and sticks to a stationary $4\\text{ kg}$ trolley. Find their final velocity and kinetic energy lost.',
        solution: 'Momentum: $2(6) + 0 = (2+4)v \\implies v = 2.0\\text{ m s}^{-1}$. Initial $K_i = \\frac{1}{2}(2)(6^2) = 36\\text{ J}$. Final $K_f = \\frac{1}{2}(6)(2^2) = 12\\text{ J}$. Kinetic energy dissipated as heat/sound $= 36 - 12 = 24\\text{ J}$.',
      },
    ],
    applications: 'Vehicle crumple-zone safety, ballistic pendulums, hydroelectric turbines, and rocket thrust.',
    commonMistakes: [
      'Assuming kinetic energy is conserved during an inelastic collision where objects stick together.',
      'Forgetting that momentum is a vector (opposite velocities require opposite signs!).',
    ],
    summary: 'Momentum is always conserved in isolated impacts; kinetic energy is conserved only when the collision is elastic or friction is absent.',
    quickRevision: '$K = \\frac{1}{2}mv^2$ · $p = mv$ · $J = \\Delta p$ · $P = W/t = Fv$',
    estimatedMinutes: 40,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with PHY 101 energy & momentum slides.',
    authorId: 'system-starter',
  },
  {
    id: 'phy103-shm',
    courseId: 'phy-103',
    orderIndex: 1,
    title: 'Simple Harmonic Motion & Oscillations',
    subtopic: 'Differential equation of SHM, pendulums, mass–spring systems, and energy',
    introduction:
      'Simple Harmonic Motion (SHM) arises whenever a restoring force is directly proportional to displacement and opposite in direction—governing pendulums, springs, molecular bonds, and AC circuits.',
    objectives: [
      'Identify SHM from $a = -\\omega^2 x$ and write $x(t) = A\\cos(\\omega t + \\phi)$.',
      'Calculate period and frequency for simple pendulums and mass–spring systems.',
      'Evaluate kinetic, potential, and total mechanical energy at any displacement $x$.',
    ],
    prerequisites: 'Circular motion angular frequency $\\omega = 2\\pi f$ and conservation of energy.',
    notes: `### 1. Defining Equation of SHM
$$a = \\frac{d^2 x}{dt^2} = -\\omega^2 x \\implies x(t) = A\\cos(\\omega t + \\phi)$$

Velocity and acceleration as functions of displacement $x$:

$$v = \\pm\\omega\\sqrt{A^2 - x^2}, \\qquad v_{\\max} = \\omega A \\;(\\text{at } x=0), \\qquad a_{\\max} = \\omega^2 A \\;(\\text{at } x=\\pm A)$$

### 2. Canonical Periods
• **Mass–spring oscillator:** $T = 2\\pi\\sqrt{\\frac{m}{k}}$
• **Simple pendulum (small angle $\\theta \\lesssim 10^\\circ$):** $T = 2\\pi\\sqrt{\\frac{L}{g}}$

### 3. Energy in SHM
$$K = \\tfrac{1}{2}m\\omega^2(A^2 - x^2), \\qquad U = \\tfrac{1}{2}m\\omega^2 x^2, \\qquad E_{\\text{total}} = K + U = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2 A^2$$`,
    keyDefinitions: [
      'Amplitude ($A$): Maximum magnitude of displacement from equilibrium.',
      'Angular Frequency ($\\omega$): $\\omega = 2\\pi f = 2\\pi / T$ ($\\text{rad s}^{-1}$).',
    ],
    formulas: [
      { label: 'SHM Acceleration', expression: 'a = -\\omega^2 x', meaning: 'Restoring acceleration directed toward equilibrium.' },
      { label: 'Simple Pendulum Period', expression: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', meaning: 'Independent of bob mass for small angles.' },
      { label: 'Total SHM Energy', expression: 'E = \\frac{1}{2}m\\omega^2 A^2', meaning: 'Constant sum of kinetic and elastic potential energy.' },
    ],
    workedExamples: [
      {
        problem: 'A simple pendulum of length $1.0\\text{ m}$ swings on Earth ($g = 9.8\\text{ m s}^{-2}$). Calculate its period $T$.',
        solution: '$T = 2\\pi\\sqrt{\\frac{1.0}{9.8}} = 2\\pi(0.3194) \\approx 2.01\\text{ s}$.',
      },
    ],
    applications: 'Seismometers, quartz clocks, bridge resonance engineering, and acoustic waves.',
    commonMistakes: [
      'Assuming a heavier pendulum bob changes the period $T$ (mass cancels out!).',
      'Confusing frequency $f$ (Hz) with angular frequency $\\omega = 2\\pi f$ (rad/s).',
    ],
    summary: 'Every SHM problem hinges on identifying $\\omega$ first; from $\\omega$, you immediately obtain $T = 2\\pi/\\omega$, $v_{\\max} = \\omega A$, and $a_{\\max} = \\omega^2 A$.',
    quickRevision: '$a = -\\omega^2 x$ · $T_{\\text{spring}} = 2\\pi\\sqrt{m/k}$ · $T_{\\text{pend}} = 2\\pi\\sqrt{L/g}$ · $E = \\frac{1}{2}kA^2$',
    estimatedMinutes: 35,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with PHY 101/103 oscillation slides.',
    authorId: 'system-starter',
  },
  {
    id: 'bio101-genetics-cells',
    courseId: 'bio-101',
    orderIndex: 1,
    title: 'Cell Structure & Mendelian Genetics',
    subtopic: 'Organelles, mitosis vs meiosis, and monohybrid/dihybrid ratios',
    introduction:
      'Living organisms share cellular organization and heritable DNA instructions. Understanding eukaryotic organelles and Mendelian probability links molecular cell biology directly to population genetics and ecology.',
    objectives: [
      'Distinguish prokaryotic and eukaryotic cells and state functions of major organelles.',
      'Compare mitosis (growth/repair) with meiosis (gamete formation and variation).',
      'Predict phenotypic and genotypic ratios from monohybrid and dihybrid crosses.',
    ],
    prerequisites: 'Basic fractions and ratios.',
    notes: `### 1. Key Eukaryotic Organelles
• **Nucleus:** Houses chromosomal DNA and coordinates gene transcription.
• **Mitochondrion:** Double-membraned site of aerobic respiration and ATP synthesis via oxidative phosphorylation.
• **Ribosomes (80S in eukaryotes):** Non-membranous complexes synthesizing proteins from mRNA.
• **Rough ER & Golgi Apparatus:** Folding, modification, and vesicular packaging of secreted proteins.
• **Chloroplast (plants/algae):** Site of photosynthesis: $\\ce{6CO2 + 6H2O ->[\\text{light}] C6H12O6 + 6O2}$.

### 2. Mendelian Inheritance Laws
• **Law of Segregation:** Allele pairs separate during gamete formation (meiosis) so each gamete carries one allele.
• **Monohybrid cross ($Tt \\times Tt$):** Genotypes $1\\,TT : 2\\,Tt : 1\\,tt$; Phenotypes $3$ dominant : $1$ recessive.
• **Dihybrid cross ($TtRr \\times TtRr$, unlinked):** Phenotypic ratio $9 : 3 : 3 : 1$.`,
    keyDefinitions: [
      'Homozygous vs Heterozygous: Identical alleles ($TT$ or $tt$) vs different alleles ($Tt$).',
      'Crossing Over: Exchange of chromatid segments during Prophase I of meiosis generating genetic diversity.',
    ],
    formulas: [
      { label: 'Photosynthesis Equation', expression: '\\ce{6CO2 + 6H2O ->[light] C6H12O6 + 6O2}', meaning: 'Solar energy converts carbon dioxide and water into glucose.' },
      { label: 'Aerobic Respiration', expression: '\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O + ATP}', meaning: 'Releases stored chemical energy inside mitochondria.' },
    ],
    workedExamples: [
      {
        problem: 'In pea plants, tall ($T$) is dominant over dwarf ($t$). Cross $Tt \\times tt$ and state the genotypic and phenotypic ratios.',
        solution: 'Gametes: $T, t$ from the first parent and $t$ from the second. Offspring: $50\\%$ $Tt$ (tall) and $50\\%$ $tt$ (dwarf) — a $1:1$ test-cross ratio.',
      },
    ],
    applications: 'Medical pedigree analysis, agricultural selective breeding, and ecological population studies.',
    commonMistakes: [
      'Confusing genotype ratio ($1:2:1$) with phenotype ratio ($3:1$) in a $Tt \\times Tt$ cross.',
      'Assuming crossing over occurs in mitosis (it is unique to Meiosis I).',
    ],
    summary: 'Separate genotype from phenotype, always draw Punnett squares for test crosses, and remember mitochondria synthesize ATP while ribosomes assemble proteins.',
    quickRevision: '$Tt \\times Tt \\to 1:2:1$ (geno), $3:1$ (pheno) · $TtRr \\times TtRr \\to 9:3:3:1$',
    estimatedMinutes: 35,
    status: 'published',
    verificationNote: 'Original starter textbook note — aligned with BIO 101 lectures.',
    authorId: 'system-starter',
  },
  {
    id: 'gst111-concord',
    courseId: 'gst-111',
    orderIndex: 1,
    title: 'Parts of Speech & Grammatical Concord',
    subtopic: 'Subject–verb agreement and clarity in formal university writing',
    introduction:
      'Clear scholarly writing depends on precise agreement between subjects, verbs, and pronouns—even inside long academic sentences with intervening phrases and subordinate clauses.',
    objectives: [
      'Identify the true head subject inside complex noun phrases.',
      'Apply singular/plural concord correctly with “along with”, “as well as”, “neither/nor”, and indefinite pronouns.',
      'Eliminate pronoun–antecedent ambiguity in essays and lab reports.',
    ],
    prerequisites: 'Recognition of nouns, pronouns, and finite verbs.',
    notes: `### 1. Core Subject–Verb Agreement Rules
• **Intervening Phrases:** Expressions such as *along with*, *as well as*, *together with*, and *in addition to* do **not** pluralize a singular head subject. Example: *“The lecturer, along with two assistants, **is** present.”*
• **Proximity Rule (*either…or / neither…nor*):** The verb agrees with the subject **closest** to it. Example: *“Neither the notes nor the textbook **was** submitted.”*
• **Indefinite Pronouns:** *Each*, *everyone*, *everybody*, *anyone*, *neither*, and *nobody* take **singular** verbs.
• **Collective Nouns:** Singular when acting as one unified body (*“The committee **has** approved the report”*); plural when members act individually.
• **Fraction & Quantity Phrases:** *“One of the students **is**…”* (always singular), whereas *“A number of students **are**…”* (plural) vs *“The number of students **is**…”* (singular).`,
    keyDefinitions: [
      'Head Subject: The main noun controlling verb agreement inside a noun phrase.',
      'Proximity Concord: Agreement governed by the nearer noun in correlative *or/nor* clauses.',
    ],
    formulas: [],
    workedExamples: [
      {
        problem: 'Choose the correct verb: “The number of registered freshers (has / have) increased, while a number of students (is / are) still completing onboarding.”',
        solution: '*“The number”* refers to one single figure → **has**. *“A number of”* means several individuals → **are**.',
      },
    ],
    applications: 'Laboratory reports, examination essays, technical proposals, and formal academic correspondence.',
    commonMistakes: [
      'Letting a plural noun inside a prepositional phrase (*of the students*) dictate the verb instead of the singular head (*One* or *Each*).',
      'Confusing *“the number of”* (singular) with *“a number of”* (plural).',
    ],
    summary: 'Cross out intervening phrases mentally, locate the true head subject, apply proximity with *or/nor*, and treat *each/everyone* as singular.',
    quickRevision: 'Ignore “as well as / together with” · Neither/Nor → nearest noun · Each/One of → singular',
    estimatedMinutes: 25,
    status: 'published',
    verificationNote: 'Original starter textbook note — pending official faculty review.',
    authorId: 'system-starter',
  },
];

export const STARTER_QUESTIONS: Question[] = [
  // MTH 101
  {
    id: 'q-mth101-01',
    courseId: 'mth-101',
    topicId: 'mth101-sets-logic',
    topicTitle: 'Elementary Set Theory & Logic',
    subtopic: 'Cardinality & Power Sets',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'If set $A = \\{2, 4, 6, 8, 10\\}$, how many elements are in the power set $\\mathcal{P}(A)$?',
    options: ['10', '16', '25', '32'],
    correctAnswer: '32',
    explanation: 'A set with $n$ distinct elements has $2^n$ subsets in its power set. Here $n = 5$, so $|\\mathcal{P}(A)| = 2^5 = 32$.',
    workedSolution: '$n(A) = 5 \\implies |\\mathcal{P}(A)| = 2^5 = 32$ (including $\\emptyset$ and $A$ itself).',
    formula: '|\\mathcal{P}(A)| = 2^n',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    sourceReference: 'Jimskay Original Practice Bank',
    authorId: 'system-starter',
    status: 'published',
    tags: ['sets', 'power-set'],
    version: 1,
  },
  {
    id: 'q-mth101-02',
    courseId: 'mth-101',
    topicId: 'mth101-sets-logic',
    topicTitle: 'Elementary Set Theory & Logic',
    subtopic: 'Inclusion-Exclusion',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'In a survey of $80$ engineering freshmen, $52$ take MTH 101, $45$ take PHY 101, and $8$ take neither. How many students take both courses?',
    options: ['17', '25', '29', '37'],
    correctAnswer: '25',
    explanation: 'Students taking at least one course $= 80 - 8 = 72$. By inclusion–exclusion, $n(M \\cap P) = 52 + 45 - 72 = 25$.',
    workedSolution: '$n(M \\cup P) = 80 - 8 = 72$\n$n(M \\cup P) = n(M) + n(P) - n(M \\cap P)$\n$72 = 52 + 45 - x \\implies x = 97 - 72 = 25$.',
    formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
    marks: 2,
    estimatedSeconds: 75,
    sourceClassification: 'original',
    sourceReference: 'Jimskay Original Practice Bank',
    authorId: 'system-starter',
    status: 'published',
    tags: ['venn-diagram', 'inclusion-exclusion'],
    version: 1,
  },
  {
    id: 'q-mth101-03',
    courseId: 'mth-101',
    topicId: 'mth101-quadratics',
    topicTitle: 'Quadratic Equations & Polynomials',
    subtopic: 'Sum and Product of Roots',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'If $\\alpha$ and $\\beta$ are the roots of $2x^2 - 7x + 3 = 0$, what is the value of $\\alpha^2 + \\beta^2$?',
    options: ['$\\frac{37}{4}$', '$\\frac{49}{4}$', '$\\frac{25}{4}$', '$\\frac{43}{4}$'],
    correctAnswer: '$\\frac{37}{4}$',
    explanation: 'From Vieta’s formulas, $\\alpha + \\beta = \\frac{7}{2}$ and $\\alpha\\beta = \\frac{3}{2}$. Therefore $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = \\frac{49}{4} - 3 = \\frac{37}{4}$.',
    workedSolution: '$\\alpha + \\beta = -\\frac{-7}{2} = \\frac{7}{2}$\n$\\alpha\\beta = \\frac{3}{2}$\n$\\alpha^2 + \\beta^2 = \\left(\\frac{7}{2}\\right)^2 - 2\\left(\\frac{3}{2}\\right) = \\frac{49}{4} - \\frac{12}{4} = \\frac{37}{4}$.',
    formula: '\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta',
    marks: 2,
    estimatedSeconds: 90,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['quadratics', 'vieta'],
    version: 1,
  },
  {
    id: 'q-mth101-04',
    courseId: 'mth-101',
    topicId: 'mth101-complex',
    topicTitle: 'Complex Numbers',
    subtopic: 'Modulus and Division',
    difficulty: 'advanced',
    questionType: 'mcq_single',
    stem: 'Find the modulus of the complex number $z = \\frac{3 + 4i}{1 - i}$.',
    options: ['$\\frac{5\\sqrt{2}}{2}$', '$5$', '$\\sqrt{5}$', '$5\\sqrt{2}$'],
    correctAnswer: '$\\frac{5\\sqrt{2}}{2}$',
    explanation: 'The modulus of a quotient equals the quotient of moduli: $|3 + 4i| = 5$ and $|1 - i| = \\sqrt{2}$. So $|z| = \\frac{5}{\\sqrt{2}} = \\frac{5\\sqrt{2}}{2}$.',
    workedSolution: '$|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.\n$|1 - i| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$.\n$|z| = \\frac{5}{\\sqrt{2}} = \\frac{5\\sqrt{2}}{2}$.',
    formula: '\\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}',
    marks: 2,
    estimatedSeconds: 80,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['complex-numbers', 'modulus'],
    version: 1,
  },
  {
    id: 'q-mth101-05',
    courseId: 'mth-101',
    topicId: 'mth101-sequences-binomial',
    topicTitle: 'Sequences, Series & Binomial Theorem',
    subtopic: 'Binomial Expansion',
    difficulty: 'expert',
    questionType: 'mcq_single',
    stem: 'What is the term independent of $x$ in the expansion of $\\left(x^2 + \\frac{1}{x}\\right)^6$?',
    options: ['15', '20', '6', '12'],
    correctAnswer: '15',
    explanation: 'The general term is $\\binom{6}{r}(x^2)^{6-r}(x^{-1})^r = \\binom{6}{r} x^{12-3r}$. Setting $12 - 3r = 0$ gives $r = 4$, so the term is $\\binom{6}{4} = 15$.',
    workedSolution: 'Power of $x = 2(6-r) - r = 12 - 3r$.\nSet $12 - 3r = 0 \\implies r = 4$.\nTerm $= \\binom{6}{4} = \\frac{6 \\times 5}{2} = 15$.',
    formula: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r',
    marks: 3,
    estimatedSeconds: 120,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['binomial-theorem'],
    version: 1,
  },
  {
    id: 'q-mth101-06',
    courseId: 'mth-101',
    topicId: 'mth101-sets-logic',
    topicTitle: 'Elementary Set Theory & Logic',
    subtopic: 'De Morgan Laws',
    difficulty: 'beginner',
    questionType: 'true_false',
    stem: 'True or False: For any two subsets $A$ and $B$ of a universal set $U$, $(A \\cap B)\' = A\' \\cup B\'$.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'This is the second De Morgan law: an element is outside the intersection of $A$ and $B$ if and only if it is outside $A$, or outside $B$, or both.',
    formula: "(A \\cap B)' = A' \\cup B'",
    marks: 1,
    estimatedSeconds: 30,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['logic', 'sets'],
    version: 1,
  },

  // MTH 103
  {
    id: 'q-mth103-01',
    courseId: 'mth-103',
    topicId: 'mth103-vectors',
    topicTitle: 'Vectors in 2D and 3D & Vector Products',
    subtopic: 'Orthogonality & Dot Product',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'For what value of $k$ are the vectors $\\mathbf{a} = 3\\mathbf{i} + k\\mathbf{j} - 2\\mathbf{k}$ and $\\mathbf{b} = 2\\mathbf{i} - 4\\mathbf{j} + 5\\mathbf{k}$ orthogonal (perpendicular)?',
    options: ['$-1$', '$1$', '$-4$', '$4$'],
    correctAnswer: '$-1$',
    explanation: 'Two non-zero vectors are orthogonal iff $\\mathbf{a}\\cdot\\mathbf{b} = 0$. Here $(3)(2) + k(-4) + (-2)(5) = 0 \\implies 6 - 4k - 10 = 0 \\implies -4k = 4 \\implies k = -1$.',
    workedSolution: '$\\mathbf{a}\\cdot\\mathbf{b} = 6 - 4k - 10 = 0$\n$-4k - 4 = 0$\n$k = -1$.',
    formula: '\\mathbf{a}\\cdot\\mathbf{b} = 0',
    marks: 2,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['vectors', 'dot-product'],
    version: 1,
  },
  {
    id: 'q-mth103-02',
    courseId: 'mth-103',
    topicId: 'mth103-vectors',
    topicTitle: 'Vectors in 2D and 3D & Vector Products',
    subtopic: 'Cross Product Magnitude',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'Given $|\\mathbf{a}| = 4$, $|\\mathbf{b}| = 5$, and the angle between them is $\\theta = 30^\\circ$, find $|\\mathbf{a} \\times \\mathbf{b}|$.',
    options: ['$10$', '$10\\sqrt{3}$', '$20$', '$20\\sqrt{3}$'],
    correctAnswer: '$10$',
    explanation: 'Using $|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta = (4)(5)\\sin 30^\\circ = 20(0.5) = 10$.',
    formula: '|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['vectors', 'cross-product'],
    version: 1,
  },

  // PHY 101
  {
    id: 'q-phy101-01',
    courseId: 'phy-101',
    topicTitle: 'Units, Measurements & Dimensional Analysis',
    subtopic: 'Derived Quantities',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'What are the base dimensions of Work ($W = \\mathbf{F}\\cdot\\mathbf{s}$)?',
    options: ['$[MLT^{-2}]$', '$[ML^2T^{-2}]$', '$[ML^2T^{-3}]$', '$[ML^{-1}T^{-2}]$'],
    correctAnswer: '$[ML^2T^{-2}]$',
    explanation: 'Force has dimensions $[MLT^{-2}]$. Multiplying by displacement $[L]$ gives $[ML^2T^{-2}]$, identical to energy.',
    workedSolution: '$[W] = [F][s] = [MLT^{-2}] \\times [L] = [ML^2T^{-2}]$.',
    formula: '[W] = [ML^2T^{-2}]',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['dimensions'],
    version: 1,
  },
  {
    id: 'q-phy101-02',
    courseId: 'phy-101',
    topicId: 'phy101-kinematics',
    topicTitle: 'Kinematics & Projectile Motion',
    subtopic: 'Maximum Height',
    difficulty: 'intermediate',
    questionType: 'numerical',
    stem: 'A ball is thrown vertically upward at $30\\text{ m s}^{-1}$. Taking $g = 10\\text{ m s}^{-2}$, calculate the maximum height reached in metres.',
    options: [],
    correctAnswer: '45',
    explanation: 'At maximum height $v = 0$. Using $v^2 = u^2 - 2gH$ gives $H = \\frac{u^2}{2g} = \\frac{900}{20} = 45\\text{ m}$.',
    workedSolution: '$0 = 30^2 - 2(10)H$\n$20H = 900$\n$H = 45\\text{ m}$.',
    formula: 'v^2 = u^2 - 2gH',
    marks: 2,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['kinematics', 'vertical-motion'],
    version: 1,
  },
  {
    id: 'q-phy101-03',
    courseId: 'phy-101',
    topicId: 'phy101-kinematics',
    topicTitle: 'Kinematics & Projectile Motion',
    subtopic: 'Horizontal Range',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'For a given launch speed on level ground (neglecting air resistance), which pair of projection angles yields the same horizontal range?',
    options: ['$20^\\circ$ and $60^\\circ$', '$30^\\circ$ and $60^\\circ$', '$25^\\circ$ and $45^\\circ$', '$40^\\circ$ and $80^\\circ$'],
    correctAnswer: '$30^\\circ$ and $60^\\circ$',
    explanation: 'Range $R \\propto \\sin 2\\theta$. Complementary angles ($\\theta$ and $90^\\circ - \\theta$) give equal range because $\\sin(180^\\circ - 2\\theta) = \\sin 2\\theta$.',
    formula: 'R = \\frac{u^2\\sin 2\\theta}{g}',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['projectiles'],
    version: 1,
  },
  {
    id: 'q-phy101-04',
    courseId: 'phy-101',
    topicId: 'phy101-momentum-energy',
    topicTitle: 'Momentum, Energy & Conservation Laws',
    subtopic: 'Inelastic Collision',
    difficulty: 'advanced',
    questionType: 'mcq_single',
    stem: 'A $2\\text{ kg}$ trolley moving at $6\\text{ m s}^{-1}$ collides with and sticks to a stationary $4\\text{ kg}$ trolley on a frictionless track. What is their common velocity after impact?',
    options: ['$1.5\\text{ m s}^{-1}$', '$2.0\\text{ m s}^{-1}$', '$3.0\\text{ m s}^{-1}$', '$4.0\\text{ m s}^{-1}$'],
    correctAnswer: '$2.0\\text{ m s}^{-1}$',
    explanation: 'By conservation of linear momentum, $m_1 u_1 + m_2 u_2 = (m_1 + m_2)v \\implies (2)(6) + 0 = (2 + 4)v \\implies v = \\frac{12}{6} = 2.0\\text{ m s}^{-1}$.',
    workedSolution: '$p_{\\text{before}} = 2 \\times 6 = 12\\text{ kg m s}^{-1}$\n$p_{\\text{after}} = 6v$\n$v = \\frac{12}{6} = 2.0\\text{ m s}^{-1}$.',
    formula: 'm_1 u_1 + m_2 u_2 = (m_1 + m_2)v',
    marks: 2,
    estimatedSeconds: 75,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['momentum', 'collisions'],
    version: 1,
  },
  {
    id: 'q-phy101-05',
    courseId: 'phy-101',
    topicId: 'phy101-momentum-energy',
    topicTitle: 'Momentum, Energy & Conservation Laws',
    subtopic: 'Power and Velocity',
    difficulty: 'expert',
    questionType: 'mcq_single',
    stem: 'A pump lifts $600\\text{ kg}$ of water vertically through $15\\text{ m}$ in $30\\text{ s}$. Taking $g = 10\\text{ m s}^{-2}$, what minimum power output is required?',
    options: ['$1.5\\text{ kW}$', '$2.0\\text{ kW}$', '$3.0\\text{ kW}$', '$4.5\\text{ kW}$'],
    correctAnswer: '$3.0\\text{ kW}$',
    explanation: 'Work done $= mgh = 600 \\times 10 \\times 15 = 90{,}000\\text{ J}$. Power $= \\frac{W}{t} = \\frac{90{,}000}{30} = 3{,}000\\text{ W} = 3.0\\text{ kW}$.',
    workedSolution: '$W = mgh = 600 \\times 10 \\times 15 = 90{,}000\\text{ J}$\n$P = \\frac{W}{t} = \\frac{90{,}000}{30} = 3.0\\text{ kW}$.',
    formula: 'P = \\frac{mgh}{t}',
    marks: 2,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['power', 'work-energy'],
    version: 1,
  },

  // PHY 103
  {
    id: 'q-phy103-01',
    courseId: 'phy-103',
    topicId: 'phy103-shm',
    topicTitle: 'Simple Harmonic Motion & Oscillations',
    subtopic: 'Pendulum Period Scaling',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'If the length $L$ of a simple pendulum is quadrupled ($4L$), how does its period $T$ change?',
    options: ['Halves ($T/2$)', 'Unchanged ($T$)', 'Doubles ($2T$)', 'Quadruples ($4T$)'],
    correctAnswer: 'Doubles ($2T$)',
    explanation: 'Since $T = 2\\pi\\sqrt{L/g} \\propto \\sqrt{L}$, multiplying $L$ by $4$ multiplies $T$ by $\\sqrt{4} = 2$.',
    formula: 'T = 2\\pi\\sqrt{\\frac{L}{g}}',
    marks: 1,
    estimatedSeconds: 40,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['shm', 'pendulum'],
    version: 1,
  },

  // CHM 101
  {
    id: 'q-chm101-01',
    courseId: 'chm-101',
    topicId: 'chm101-stoichiometry',
    topicTitle: 'Atoms, Molecules & Stoichiometry',
    subtopic: 'Molarity Calculation',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'How many moles of $\\ce{NaCl}$ are present in $250\\text{ cm}^3$ of a $0.40\\text{ mol dm}^{-3}$ aqueous solution?',
    options: ['$0.05\\text{ mol}$', '$0.10\\text{ mol}$', '$0.20\\text{ mol}$', '$1.00\\text{ mol}$'],
    correctAnswer: '$0.10\\text{ mol}$',
    explanation: 'Convert volume to $\\text{dm}^3$: $250\\text{ cm}^3 = 0.250\\text{ dm}^3$. Then $n = C \\cdot V = 0.40 \\times 0.250 = 0.10\\text{ mol}$.',
    workedSolution: '$V = \\frac{250}{1000} = 0.250\\text{ dm}^3$\n$n = 0.40 \\times 0.250 = 0.10\\text{ mol}$.',
    formula: 'n = C \\cdot V',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['molarity', 'stoichiometry'],
    version: 1,
  },
  {
    id: 'q-chm101-02',
    courseId: 'chm-101',
    topicTitle: 'Kinetic Theory & Gas Laws',
    subtopic: 'Ideal Gas Equation',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'If the absolute temperature $T$ of a fixed mass of ideal gas is doubled while volume $V$ is kept constant, how does pressure $P$ change?',
    options: ['Halves', 'Remains unchanged', 'Doubles', 'Quadruples'],
    correctAnswer: 'Doubles',
    explanation: 'From $PV = nRT$, at constant $V$ and $n$, $P \\propto T$ (in Kelvin). Doubling $T$ doubles $P$.',
    formula: '\\frac{P_1}{T_1} = \\frac{P_2}{T_2}',
    marks: 1,
    estimatedSeconds: 40,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['gas-laws'],
    version: 1,
  },
  {
    id: 'q-chm101-03',
    courseId: 'chm-101',
    topicTitle: 'Atomic Structure & Quantum Numbers',
    subtopic: 'Maximum Electron Capacity',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'What is the maximum number of electrons that can occupy the principal shell $n = 3$?',
    options: ['8', '14', '18', '32'],
    correctAnswer: '18',
    explanation: 'The maximum electron capacity of shell $n$ is $2n^2$. For $n = 3$: $2(3)^2 = 18$ electrons ($3s^2\\,3p^6\\,3d^{10}$).',
    formula: '\\text{Max } e^- = 2n^2',
    marks: 1,
    estimatedSeconds: 35,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['quantum-numbers'],
    version: 1,
  },
  {
    id: 'q-chm101-04',
    courseId: 'chm-101',
    topicId: 'chm101-equilibria',
    topicTitle: 'Chemical Equilibria, pH & Le Chatelier’s Principle',
    subtopic: 'pH Calculation',
    difficulty: 'advanced',
    questionType: 'mcq_single',
    stem: 'What is the pH of a $0.001\\text{ mol dm}^{-3}$ solution of $\\ce{HCl}$ (a strong monoprotic acid) at $25^\\circ\\text{C}$?',
    options: ['1', '2', '3', '11'],
    correctAnswer: '3',
    explanation: '$\\ce{HCl}$ dissociates completely, so $[\\ce{H+}] = 10^{-3}\\text{ mol dm}^{-3}$. $\\text{pH} = -\\log_{10}(10^{-3}) = 3$.',
    formula: '\\text{pH} = -\\log_{10}[\\ce{H+}]',
    marks: 1,
    estimatedSeconds: 35,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['acids-bases', 'ph'],
    version: 1,
  },
  {
    id: 'q-chm101-05',
    courseId: 'chm-101',
    topicId: 'chm101-equilibria',
    topicTitle: 'Chemical Equilibria, pH & Le Chatelier’s Principle',
    subtopic: 'Kp and Kc Relationship',
    difficulty: 'advanced',
    questionType: 'mcq_single',
    stem: 'For the equilibrium $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, what is the value of $\\Delta n$ in $K_p = K_c(RT)^{\\Delta n}$?',
    options: ['$-2$', '$-1$', '$+2$', '$0$'],
    correctAnswer: '$-2$',
    explanation: '$\\Delta n = n_{\\text{gas, products}} - n_{\\text{gas, reactants}} = 2 - (1 + 3) = -2$.',
    formula: 'K_p = K_c(RT)^{\\Delta n}',
    marks: 2,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['equilibrium', 'kp-kc'],
    version: 1,
  },
  {
    id: 'q-chm101-06',
    courseId: 'chm-101',
    topicId: 'chm101-thermochemistry',
    topicTitle: 'Thermochemistry, Hess’s Law & Spontaneity',
    subtopic: 'Gibbs Free Energy',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'A reaction has $\\Delta H = +45\\text{ kJ mol}^{-1}$ and $\\Delta S = +150\\text{ J mol}^{-1}\\text{ K}^{-1}$. At what minimum Kelvin temperature does it become spontaneous ($\\Delta G < 0$)?',
    options: ['$150\\text{ K}$', '$300\\text{ K}$', '$450\\text{ K}$', '$600\\text{ K}$'],
    correctAnswer: '$300\\text{ K}$',
    explanation: 'Convert $\\Delta S = 0.150\\text{ kJ mol}^{-1}\\text{ K}^{-1}$. Setting $\\Delta G = 0$ gives $T = \\frac{\\Delta H}{\\Delta S} = \\frac{45}{0.150} = 300\\text{ K}$.',
    formula: '\\Delta G = \\Delta H - T\\Delta S',
    marks: 2,
    estimatedSeconds: 60,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['thermochemistry', 'gibbs'],
    version: 1,
  },

  // GST 111
  {
    id: 'q-gst111-01',
    courseId: 'gst-111',
    topicId: 'gst111-concord',
    topicTitle: 'Parts of Speech & Grammatical Concord',
    subtopic: 'Intervening Phrases',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'Choose the correct option: "The head of department, together with the lab technicians, ___ inspecting the equipment now."',
    options: ['are', 'is', 'were', 'have been'],
    correctAnswer: 'is',
    explanation: 'The phrase "together with the lab technicians" does not alter the singular head subject "The head of department", so the singular verb "is" is required.',
    marks: 1,
    estimatedSeconds: 35,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['concord', 'grammar'],
    version: 1,
  },
  {
    id: 'q-gst111-02',
    courseId: 'gst-111',
    topicId: 'gst111-concord',
    topicTitle: 'Parts of Speech & Grammatical Concord',
    subtopic: 'Proximity Rule',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'Select the grammatically accurate sentence:',
    options: [
      'Neither the notes nor the textbook were submitted.',
      'Neither the notes nor the textbook was submitted.',
      'Each of the essays have strong thesis statements.',
      'One of the students are presenting today.',
    ],
    correctAnswer: 'Neither the notes nor the textbook was submitted.',
    explanation: 'With "neither ... nor", the verb agrees with the nearer subject ("textbook", singular), making "was" correct. Both "each" and "one" require singular verbs.',
    marks: 1,
    estimatedSeconds: 45,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['concord', 'proximity'],
    version: 1,
  },

  // BIO 101 & GET 101 & LIB 001
  {
    id: 'q-bio101-01',
    courseId: 'bio-101',
    topicId: 'bio101-genetics-cells',
    topicTitle: 'Cell Structure & Mendelian Genetics',
    subtopic: 'Eukaryotic Organelles',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'Which organelle is primarily responsible for ATP synthesis via oxidative phosphorylation in eukaryotic cells?',
    options: ['Golgi apparatus', 'Mitochondrion', 'Lysosome', 'Peroxisome'],
    correctAnswer: 'Mitochondrion',
    explanation: 'Mitochondria house the electron transport chain and ATP synthase along their inner membrane cristae.',
    marks: 1,
    estimatedSeconds: 30,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['cell-biology'],
    version: 1,
  },
  {
    id: 'q-bio101-02',
    courseId: 'bio-101',
    topicId: 'bio101-genetics-cells',
    topicTitle: 'Cell Structure & Mendelian Genetics',
    subtopic: 'Monohybrid Cross',
    difficulty: 'intermediate',
    questionType: 'mcq_single',
    stem: 'In a monohybrid cross between two heterozygous tall pea plants ($Tt \\times Tt$), what fraction of the offspring is expected to be homozygous recessive ($tt$)?',
    options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$\\frac{1}{8}$'],
    correctAnswer: '$\\frac{1}{4}$',
    explanation: 'The Punnett square yields genotypes $TT : Tt : tt$ in the ratio $1 : 2 : 1$, so $tt$ accounts for $1$ out of $4$ ($25\\%$).',
    marks: 1,
    estimatedSeconds: 40,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['genetics', 'mendel'],
    version: 1,
  },
  {
    id: 'q-get101-01',
    courseId: 'get-101',
    topicTitle: 'Professional Bodies (COREN, NSE)',
    subtopic: 'Nigerian Engineering Regulation',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'Which statutory body regulates and controls the practice of engineering in Nigeria?',
    options: ['NSE', 'COREN', 'NUC', 'SON'],
    correctAnswer: 'COREN',
    explanation: 'The Council for the Regulation of Engineering in Nigeria (COREN) is the statutory regulatory body, while the Nigerian Society of Engineers (NSE) is the professional association.',
    marks: 1,
    estimatedSeconds: 30,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['ethics', 'regulation'],
    version: 1,
  },
  {
    id: 'q-lib001-01',
    courseId: 'lib-001',
    topicTitle: 'Classification Schemes (LC & DDC)',
    subtopic: 'Library of Congress',
    difficulty: 'beginner',
    questionType: 'mcq_single',
    stem: 'In the Library of Congress (LC) classification system used by many university libraries, which letter class covers Science?',
    options: ['Class H', 'Class Q', 'Class T', 'Class K'],
    correctAnswer: 'Class Q',
    explanation: 'In LC classification, Q = Science, T = Technology, H = Social Sciences, and K = Law.',
    marks: 1,
    estimatedSeconds: 30,
    sourceClassification: 'original',
    authorId: 'system-starter',
    status: 'published',
    tags: ['library', 'classification'],
    version: 1,
  },
];

export const STARTER_PAST_PAPERS: PastPaper[] = [
  {
    id: 'pp-mth101-placeholder',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Mathematics',
    level: '100 Level',
    semester: 'Harmattan',
    courseId: 'mth-101',
    courseCode: 'MTH 101',
    session: '2023/2024',
    examType: 'Harmattan Exam',
    sourceContributor: 'Departmental Archive Slot',
    licenseNote: 'Awaiting authorized scanned copy from faculty/content manager. Original practice questions remain separate.',
    verificationStatus: 'awaiting_upload',
    hasVerifiedAnswerKey: false,
    notes: 'Placeholder archive entry so authentic past papers can be uploaded and verified without mixing them into the original practice bank.',
    uploadedBy: 'system-starter',
  },
  {
    id: 'pp-phy101-placeholder',
    institution: PLATFORM_DEFAULTS.defaultInstitution,
    faculty: 'Faculty of Science',
    department: 'Physics and Engineering Physics',
    level: '100 Level',
    semester: 'Harmattan',
    courseId: 'phy-101',
    courseCode: 'PHY 101',
    session: '2023/2024',
    examType: 'Harmattan Exam',
    sourceContributor: 'Departmental Archive Slot',
    licenseNote: 'Awaiting authorized upload. Never fabricated or reconstructed from practice questions.',
    verificationStatus: 'awaiting_upload',
    hasVerifiedAnswerKey: false,
    notes: 'Upload authentic scanned PDF via Lecturer or Admin portal to activate document viewing and answer-key verification.',
    uploadedBy: 'system-starter',
  },
];

export const STARTER_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-welcome',
    title: 'Welcome to Jimskay Academic Hub',
    body: 'This platform launches with a proposed OAU 100-level Harmattan catalogue (12 courses) ready for official verification. Original practice questions and study notes are clearly separated from authentic past examination archives.',
    priority: 'important',
    authorId: 'system-starter',
    authorName: 'Platform Administration',
  },
  {
    id: 'ann-storage',
    title: 'Local Project-File Storage for Lecture Slides',
    body: 'Authorized lecturers and administrators can upload PDF slides, notes, and downloadable documents directly into the project files directory (/uploads) — no external cloud storage quota is consumed.',
    priority: 'normal',
    authorId: 'system-starter',
    authorName: 'Content Management Desk',
  },
];

export const STARTER_INSTITUTIONAL_EVENTS: PlannerEvent[] = [
  {
    id: 'evt-harmattan-rev',
    userId: 'system-starter',
    title: 'Sample Institutional Placeholder: Verify Official OAU Calendar',
    courseCode: 'ALL',
    eventType: 'institutional',
    sourceLabel: 'institutional',
    date: '2026-01-19',
    time: '08:00',
    completed: false,
    notes: 'Administrators should replace this placeholder with official Senate-approved session dates.',
  },
];

export const FORMULA_LIBRARY = [
  { course: 'MTH 101', category: 'Sets', label: "De Morgan's Law", expression: "(A \\cup B)' = A' \\cap B'", note: 'Complement reverses union to intersection.' },
  { course: 'MTH 101', category: 'Algebra', label: 'Quadratic Formula', expression: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', note: 'Real distinct roots when discriminant $b^2 - 4ac > 0$.' },
  { course: 'MTH 101', category: 'Algebra', label: 'Binomial General Term', expression: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r', note: 'Find constant term by setting combined exponent of $x$ to $0$.' },
  { course: 'MTH 103', category: 'Vectors', label: 'Dot Product', expression: '\\mathbf{a}\\cdot\\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta', note: 'Equals zero for orthogonal non-zero vectors.' },
  { course: 'MTH 103', category: 'Vectors', label: 'Cross Product Area', expression: '|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta', note: 'Magnitude equals parallelogram area.' },
  { course: 'PHY 101', category: 'Kinematics', label: 'Constant Acceleration', expression: 'v^2 = u^2 + 2as', note: 'Use when time $t$ is unknown.' },
  { course: 'PHY 101', category: 'Projectiles', label: 'Horizontal Range', expression: 'R = \\frac{u^2\\sin 2\\theta}{g}', note: 'Valid for level launch and landing without drag.' },
  { course: 'PHY 101', category: 'Dynamics', label: 'Momentum Conservation', expression: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2', note: 'Applies to isolated systems with zero net external force.' },
  { course: 'PHY 103', category: 'Oscillations', label: 'Simple Pendulum', expression: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', note: 'Independent of mass for small angles.' },
  { course: 'CHM 101', category: 'Stoichiometry', label: 'Moles from Mass', expression: 'n = \\frac{m}{M}', note: 'Always balance the chemical equation before comparing moles.' },
  { course: 'CHM 101', category: 'Equilibrium', label: 'Kp–Kc Relation', expression: 'K_p = K_c(RT)^{\\Delta n}', note: '$\\Delta n$ counts gaseous moles only.' },
  { course: 'CHM 101', category: 'Thermochemistry', label: 'Gibbs Free Energy', expression: '\\Delta G = \\Delta H - T\\Delta S', note: 'Convert $\\Delta S$ to kJ before subtracting.' },
  { course: 'CHM 101', category: 'Equilibrium', label: 'pH Definition', expression: '\\text{pH} = -\\log_{10}[\\ce{H+}]', note: 'Valid for dilute aqueous solutions.' },
];

export interface EquationTable {
  id: string;
  course: string;
  category: string;
  title: string;
  summary: string;
  markdownTable: string;
  keyTakeaway?: string;
}

export const EQUATION_TABLES: EquationTable[] = [
  {
    id: 'mth101-sets-laws',
    course: 'MTH 101',
    category: 'Set Theory',
    title: 'Algebra of Sets & De Morgan Laws',
    summary: 'Core set identities used for simplification, Venn diagram proofs, and membership-table verification.',
    markdownTable: `| Law | Union Form | Intersection Form |
| :--- | :--- | :--- |
| Commutative | $A \\cup B = B \\cup A$ | $A \\cap B = B \\cap A$ |
| Associative | $(A \\cup B) \\cup C = A \\cup (B \\cup C)$ | $(A \\cap B) \\cap C = A \\cap (B \\cap C)$ |
| Distributive | $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$ | $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ |
| Identity | $A \\cup \\emptyset = A$ | $A \\cap U = A$ |
| Domination | $A \\cup U = U$ | $A \\cap \\emptyset = \\emptyset$ |
| Complement | $A \\cup A' = U$ | $A \\cap A' = \\emptyset$ |
| Idempotent | $A \\cup A = A$ | $A \\cap A = A$ |
| De Morgan | $(A \\cup B)' = A' \\cap B'$ | $(A \\cap B)' = A' \\cup B'$ |
| Absorption | $A \\cup (A \\cap B) = A$ | $A \\cap (A \\cup B) = A$ |
| Difference | $A \\setminus B = A \\cap B'$ | $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$ |`,
    keyTakeaway: 'For cardinality of three sets: $n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)$.',
  },
  {
    id: 'mth101-quadratics',
    course: 'MTH 101',
    category: 'Algebra',
    title: 'Quadratic Roots, Discriminant & Vieta Relations',
    summary: 'Quick classification for $ax^2 + bx + c = 0$ ($a \\neq 0$) with roots $\\alpha$ and $\\beta$.',
    markdownTable: `| Condition / Quantity | Formula / Criterion | Nature of Roots |
| :--- | :--- | :--- |
| Discriminant | $\\Delta = b^2 - 4ac$ | Determines root type |
| Positive Discriminant | $\\Delta > 0$ | Two distinct real roots |
| Zero Discriminant | $\\Delta = 0$ | One repeated (equal) real root: $x = -\\frac{b}{2a}$ |
| Negative Discriminant | $\\Delta < 0$ | Two complex conjugate roots |
| Sum of Roots | $\\alpha + \\beta = -\\frac{b}{a}$ | Always valid |
| Product of Roots | $\\alpha\\beta = \\frac{c}{a}$ | Always valid |
| Sum of Squares | $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$ | Avoids solving for roots directly |
| Difference of Roots | $|\\alpha - \\beta| = \\sqrt{(\\alpha + \\beta)^2 - 4\\alpha\\beta}$ | Equals $\\frac{\\sqrt{\\Delta}}{|a|}$ |`,
    keyTakeaway: 'To form a quadratic equation from roots $\\alpha, \\beta$: $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$.',
  },
  {
    id: 'mth101-series-binomial',
    course: 'MTH 101',
    category: 'Series & Counting',
    title: 'AP, GP & Binomial Expansion Reference',
    summary: 'Standard term and summation formulas for sequences, series, and binomial theorem.',
    markdownTable: `| Progression / Expansion | $n$-th / General Term | Sum Formula | Convergence / Notes |
| :--- | :--- | :--- | :--- |
| Arithmetic Progression (AP) | $T_n = a + (n-1)d$ | $S_n = \\frac{n}{2}[2a + (n-1)d] = \\frac{n}{2}(a + l)$ | Common difference $d = T_n - T_{n-1}$ |
| Geometric Progression (GP) | $T_n = ar^{n-1}$ | $S_n = \\frac{a(1 - r^n)}{1 - r}$ ($r \\neq 1$) | $S_\\infty = \\frac{a}{1 - r}$ for $|r| < 1$ |
| Binomial Theorem | $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$ | $(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$ | $n+1$ terms for $n \\in \\mathbb{N}$ |
| General Binomial | $\\binom{n}{r} = \\frac{n(n-1)\\cdots(n-r+1)}{r!}$ | $(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots$ | Valid for $|x| < 1$ when $n \\notin \\mathbb{N}$ |`,
    keyTakeaway: 'For the term independent of $x$ in $(ax^p + bx^q)^n$, solve $p(n-r) + qr = 0$ for integer $0 \\le r \\le n$.',
  },
  {
    id: 'mth101-matrices',
    course: 'MTH 101',
    category: 'Matrices',
    title: 'Matrices, Determinants & Inverses (2×2 / 3×3)',
    summary: 'Essential matrix operations, singularity tests, and cofactor rules.',
    markdownTable: `| Concept | Formula / Rule | Condition / Remark |
| :--- | :--- | :--- |
| 2×2 Determinant | $\\det\\begin{pmatrix}a & b\\\\c & d\\end{pmatrix} = ad - bc$ | Singular if $ad - bc = 0$ |
| 2×2 Inverse | $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix}d & -b\\\\-c & a\\end{pmatrix}$ | Exists iff $\\det(A) \\neq 0$ |
| 3×3 Cofactor Sign Matrix | $\\begin{pmatrix}+ & - & +\\\\- & + & -\\\\+ & - & +\\end{pmatrix}$ | $C_{ij} = (-1)^{i+j}M_{ij}$ |
| Adjoint & Inverse | $A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$ | $\\operatorname{adj}(A) = C^T$ (transpose of cofactors) |
| Transpose Properties | $(AB)^T = B^T A^T$, $(A^T)^T = A$ | Symmetric: $A^T = A$; Skew: $A^T = -A$ |
| Inverse Properties | $(AB)^{-1} = B^{-1}A^{-1}$, $\\det(A^{-1}) = \\frac{1}{\\det(A)}$ | Order reverses under product |`,
    keyTakeaway: 'For linear system $A\\mathbf{x} = \\mathbf{b}$, a unique solution exists if $\\det(A) \\neq 0$: $\\mathbf{x} = A^{-1}\\mathbf{b}$ or Cramer’s rule $x_i = \\det(A_i)/\\det(A)$.',
  },
  {
    id: 'mth103-vectors-3d',
    course: 'MTH 103',
    category: 'Vectors',
    title: '3D Vector Operations & Component Form',
    summary: 'Given $\\mathbf{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}$ and $\\mathbf{b} = b_1\\mathbf{i} + b_2\\mathbf{j} + b_3\\mathbf{k}$.',
    markdownTable: `| Operation | Component Formula | Result Type |
| :--- | :--- | :--- |
| Addition / Subtraction | $(a_1 \\pm b_1)\\mathbf{i} + (a_2 \\pm b_2)\\mathbf{j} + (a_3 \\pm b_3)\\mathbf{k}$ | Vector |
| Scalar Multiplication | $\\lambda\\mathbf{a} = (\\lambda a_1)\\mathbf{i} + (\\lambda a_2)\\mathbf{j} + (\\lambda a_3)\\mathbf{k}$ | Vector |
| Magnitude (Modulus) | $|\\mathbf{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$ | Scalar ($\\ge 0$) |
| Unit Vector | $\\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|}$ | Vector ($|\\hat{\\mathbf{a}}| = 1$) |
| Position Vector $\\overrightarrow{AB}$ | $\\mathbf{r}_B - \\mathbf{r}_A = (x_B - x_A)\\mathbf{i} + (y_B - y_A)\\mathbf{j} + (z_B - z_A)\\mathbf{k}$ | Vector |
| Direction Cosines | $\\cos\\alpha = \\frac{a_1}{|\\mathbf{a}|},\\; \\cos\\beta = \\frac{a_2}{|\\mathbf{a}|},\\; \\cos\\gamma = \\frac{a_3}{|\\mathbf{a}|}$ | $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ |
| Section Formula (ratio $m:n$) | $\\mathbf{r} = \\frac{n\\mathbf{a} + m\\mathbf{b}}{m + n}$ | Midpoint: $\\frac{\\mathbf{a}+\\mathbf{b}}{2}$ |`,
    keyTakeaway: 'Two non-zero vectors are parallel (collinear) iff $\\mathbf{b} = \\lambda\\mathbf{a}$ for some scalar $\\lambda \\in \\mathbb{R}$.',
  },
  {
    id: 'mth103-dot-vs-cross',
    course: 'MTH 103',
    category: 'Vector Products',
    title: 'Dot Product vs Cross Product Comparison',
    summary: 'Side-by-side comparison of scalar and vector products, geometric meaning, and basis rules.',
    markdownTable: `| Property | Dot (Scalar) Product $\\mathbf{a} \\cdot \\mathbf{b}$ | Cross (Vector) Product $\\mathbf{a} \\times \\mathbf{b}$ |
| :--- | :--- | :--- |
| Output | Scalar | Vector perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$ |
| Geometric Formula | $|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$ | $|\\mathbf{a}||\\mathbf{b}|\\sin\\theta\\,\\hat{\\mathbf{n}}$ |
| Component Form | $a_1b_1 + a_2b_2 + a_3b_3$ | $\\begin{vmatrix}\\mathbf{i} & \\mathbf{j} & \\mathbf{k}\\\\a_1 & a_2 & a_3\\\\b_1 & b_2 & b_3\\end{vmatrix}$ |
| Commutativity | Commutative: $\\mathbf{a}\\cdot\\mathbf{b} = \\mathbf{b}\\cdot\\mathbf{a}$ | Anti-commutative: $\\mathbf{a}\\times\\mathbf{b} = -(\\mathbf{b}\\times\\mathbf{a})$ |
| Same Vector | $\\mathbf{a}\\cdot\\mathbf{a} = |\\mathbf{a}|^2$ | $\\mathbf{a}\\times\\mathbf{a} = \\mathbf{0}$ |
| Zero Test ($\\mathbf{a},\\mathbf{b}\\neq\\mathbf{0}$) | $\\mathbf{a}\\cdot\\mathbf{b} = 0 \\iff \\mathbf{a} \\perp \\mathbf{b}$ (orthogonal) | $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{0} \\iff \\mathbf{a} \\parallel \\mathbf{b}$ (parallel) |
| Basis Vectors | $\\mathbf{i}\\cdot\\mathbf{i}=\\mathbf{j}\\cdot\\mathbf{j}=\\mathbf{k}\\cdot\\mathbf{k}=1$; mixed $= 0$ | $\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\; \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\; \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}$ |
| Geometric Meaning | Projection of $\\mathbf{a}$ onto $\\mathbf{b}$: $\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|}$ | Parallelogram area $= |\\mathbf{a}\\times\\mathbf{b}|$; triangle $= \\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|$ |`,
    keyTakeaway: 'Scalar triple product $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$ gives parallelepiped volume; equals $0$ iff $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ are coplanar.',
  },
  {
    id: 'mth103-independence',
    course: 'MTH 103',
    category: 'Vector Spaces',
    title: 'Linear Independence, Coplanarity & Conditions',
    summary: 'Decision matrix for testing vector sets in $\\mathbb{R}^2$ and $\\mathbb{R}^3$.',
    markdownTable: `| Geometric / Algebraic Test | Condition | Equivalent Determinant / Scalar Check |
| :--- | :--- | :--- |
| Linear Independence of $\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3$ | $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0} \\implies c_1=c_2=c_3=0$ | $\\det[\\mathbf{v}_1\\;\\mathbf{v}_2\\;\\mathbf{v}_3] \\neq 0$ |
| Collinear Points $A, B, C$ | $\\overrightarrow{AB} = \\lambda\\overrightarrow{AC}$ | $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\mathbf{0}$ |
| Coplanar Vectors $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ | $\\mathbf{a} = \\lambda\\mathbf{b} + \\mu\\mathbf{c}$ | $[\\mathbf{a}\\;\\mathbf{b}\\;\\mathbf{c}] = \\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}) = 0$ |
| Closed Triangle Loop | $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\mathbf{0}$ | Net resultant equals null vector $\\mathbf{0}$ |
| Angle Between Vectors | $\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$ | Acute if $\\mathbf{a}\\cdot\\mathbf{b}>0$, obtuse if $<0$ |`,
    keyTakeaway: 'Any four vectors in 3D space $\\mathbb{R}^3$ are always linearly dependent.',
  },
  {
    id: 'chm101-stoich-gases',
    course: 'CHM 101',
    category: 'Stoichiometry & Gases',
    title: 'Stoichiometry & Ideal Gas Laws Summary',
    summary: 'Core mole relations, gas laws, and standard constants ($R = 0.0821\\,\\text{L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1} = 8.314\\,\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$).',
    markdownTable: `| Law / Relation | Equation | Constant / Condition |
| :--- | :--- | :--- |
| Moles from Mass | $n = \\frac{m}{M}$ | $m$ in g, $M$ in $\\text{g mol}^{-1}$ |
| Moles from Concentration | $n = CV$ | $C$ in $\\text{mol dm}^{-3}$ (M), $V$ in $\\text{dm}^3$ (L) |
| Boyle’s Law | $P_1 V_1 = P_2 V_2$ | Constant $T, n$ |
| Charles’s Law | $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ | Constant $P, n$; $T$ in Kelvin ($\\text{K} = {}^\\circ\\text{C} + 273.15$) |
| Combined Gas Law | $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$ | Fixed $n$ |
| Ideal Gas Equation | $PV = nRT$ | Match units of $P, V$ to $R$ |
| Density of Ideal Gas | $\\rho = \\frac{PM}{RT}$ | Derived from $n = m/M$ |
| Dalton’s Partial Pressures | $P_{\\text{total}} = \\sum P_i,\\; P_i = \\chi_i P_{\\text{total}}$ | Mole fraction $\\chi_i = \\frac{n_i}{n_{\\text{total}}}$ |
| Graham’s Effusion Law | $\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}$ | Lighter gases effuse faster |`,
    keyTakeaway: 'At STP ($273.15\\,\\text{K}$, $1\\,\\text{atm}$), $1\\,\\text{mol}$ of an ideal gas occupies $22.4\\,\\text{dm}^3$.',
  },
  {
    id: 'chm101-equilibrium',
    course: 'CHM 101',
    category: 'Chemical Equilibrium',
    title: 'Equilibrium Constants & Le Chatelier Response Matrix',
    summary: 'Predicting shifts for reversible gas-phase reaction $a\\ce{A} + b\\ce{B} \\rightleftharpoons c\\ce{C} + d\\ce{D}$.',
    markdownTable: `| Disturbance / Parameter | Expression / Effect | Shift Direction |
| :--- | :--- | :--- |
| Reaction Quotient $Q$ vs $K$ | $Q < K$ | Forward (toward products) |
| Reaction Quotient $Q$ vs $K$ | $Q = K$ | At dynamic equilibrium (no net shift) |
| Reaction Quotient $Q$ vs $K$ | $Q > K$ | Reverse (toward reactants) |
| $K_p$–$K_c$ Relation | $K_p = K_c (RT)^{\\Delta n_g}$ | $\\Delta n_g = (c+d)-(a+b)$ (gases only) |
| Increase Pressure (decrease $V$) | Favors fewer gas moles | Shifts toward side with smaller $\\sum n_g$ |
| Increase Temperature | Endothermic ($\\Delta H > 0$) | Shifts forward ($K$ increases) |
| Increase Temperature | Exothermic ($\\Delta H < 0$) | Shifts reverse ($K$ decreases) |
| Add Catalyst | Lowers $E_a$ equally both ways | No shift; reaches equilibrium faster |`,
    keyTakeaway: 'Pure solids and pure liquids have unit activity ($1$) and are omitted from $K_c$ and $K_p$ expressions.',
  },
  {
    id: 'chm101-thermodynamics',
    course: 'CHM 101',
    category: 'Thermodynamics',
    title: 'Enthalpy, Entropy & Gibbs Free Energy Spontaneity Matrix',
    summary: 'Determining spontaneity using $\\Delta G = \\Delta H - T\\Delta S$ (watch unit consistency: kJ vs J).',
    markdownTable: `| $\\Delta H$ | $\\Delta S$ | $\\Delta G = \\Delta H - T\\Delta S$ | Spontaneity |
| :--- | :--- | :--- | :--- |
| Negative ($-$) | Positive ($+$) | Always negative ($< 0$) | Spontaneous at **all** temperatures |
| Positive ($+$) | Negative ($-$) | Always positive ($> 0$) | Non-spontaneous at **all** temperatures |
| Negative ($-$) | Negative ($-$) | Negative at low $T$ | Spontaneous **below** $T = \\Delta H / \\Delta S$ |
| Positive ($+$) | Positive ($+$) | Negative at high $T$ | Spontaneous **above** $T = \\Delta H / \\Delta S$ |`,
    keyTakeaway: 'Standard free energy links to equilibrium via $\\Delta G^\\circ = -RT\\ln K$. Convert $\\Delta S$ from $\\text{J K}^{-1}$ to $\\text{kJ K}^{-1}$ before subtracting from $\\Delta H$ in $\\text{kJ}$.',
  },
  {
    id: 'chm101-acid-base',
    course: 'CHM 101',
    category: 'Acids, Bases & Buffers',
    title: 'Acid–Base Equilibrium, pH & Buffer Equations',
    summary: 'Key aqueous equilibrium relations at $25^\\circ\\text{C}$ ($K_w = 1.0 \\times 10^{-14}$).',
    markdownTable: `| Quantity | Formula | Key Note |
| :--- | :--- | :--- |
| pH / pOH | $\\text{pH} = -\\log_{10}[\\ce{H+}]$, $\\text{pOH} = -\\log_{10}[\\ce{OH-}]$ | $\\text{pH} + \\text{pOH} = 14$ at $25^\\circ\\text{C}$ |
| Ionic Product of Water | $K_w = [\\ce{H+}][\\ce{OH-}] = 1.0\\times 10^{-14}$ | Neutral solution: $[\\ce{H+}] = [\\ce{OH-}]$ |
| Weak Acid $K_a$ | $K_a = \\frac{[\\ce{H+}][\\ce{A-}]}{[\\ce{HA}]}$ | Conjugate pair: $K_a K_b = K_w$ |
| $\\text{p}K_a$ / $\\text{p}K_b$ | $\\text{p}K_a = -\\log_{10} K_a$ | $\\text{p}K_a + \\text{p}K_b = 14$; stronger acid has lower $\\text{p}K_a$ |
| Henderson–Hasselbalch (Acid Buffer) | $\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\ce{A-}]}{[\\ce{HA}]}$ | Maximum buffer capacity when $[\\ce{A-}] = [\\ce{HA}]$ |
| Henderson–Hasselbalch (Base Buffer) | $\\text{pOH} = \\text{p}K_b + \\log_{10}\\frac{[\\ce{BH+}]}{[\\ce{B}]}$ | Then $\\text{pH} = 14 - \\text{pOH}$ |`,
    keyTakeaway: 'For a strong acid dilution $C_1 V_1 = C_2 V_2$, always calculate $[\\ce{H+}]$ after total volume adjustment before taking $-\\log_{10}$.',
  },
  {
    id: 'phy101-kinematics',
    course: 'PHY 101',
    category: 'Kinematics',
    title: 'SUVAT Linear Motion & Projectile Matrix',
    summary: 'Equations for constant acceleration $a$ and level-ground projectile launch at angle $\\theta$ with initial speed $u$.',
    markdownTable: `| Equation / Quantity | Formula | Missing Variable / Note |
| :--- | :--- | :--- |
| First SUVAT | $v = u + at$ | No displacement $s$ |
| Second SUVAT | $s = ut + \\frac{1}{2}at^2$ | No final velocity $v$ |
| Third SUVAT | $v^2 = u^2 + 2as$ | No time $t$ |
| Average Velocity Form | $s = \\frac{1}{2}(u + v)t$ | No acceleration $a$ |
| Projectile Components | $u_x = u\\cos\\theta,\\; u_y = u\\sin\\theta$ | $a_x = 0,\\; a_y = -g$ (ignoring drag) |
| Time of Flight | $T = \\frac{2u\\sin\\theta}{g}$ | Level launch & landing |
| Maximum Height | $H = \\frac{u^2\\sin^2\\theta}{2g}$ | Occurs at $v_y = 0$, $t = T/2$ |
| Horizontal Range | $R = \\frac{u^2\\sin 2\\theta}{g}$ | Maximum at $\\theta = 45^\\circ$ |`,
    keyTakeaway: 'Two complementary angles $\\theta$ and $90^\\circ - \\theta$ produce the exact same horizontal range $R$ on level ground.',
  },
  {
    id: 'phy101-energy-momentum',
    course: 'PHY 101',
    category: 'Mechanics',
    title: 'Work, Energy, Power & Momentum Conservation',
    summary: 'Force, impulse, collision diagnostics, and conservation laws.',
    markdownTable: `| Concept | Formula | Condition / Type |
| :--- | :--- | :--- |
| Newton’s Second Law | $F_{\\text{net}} = ma = \\frac{dp}{dt}$ | Valid for constant or variable mass |
| Work Done | $W = \\mathbf{F}\\cdot\\mathbf{s} = Fs\\cos\\theta$ | Zero when $\\mathbf{F} \\perp \\mathbf{s}$ |
| Kinetic / Potential Energy | $K = \\frac{1}{2}mv^2,\\; U_g = mgh,\\; U_s = \\frac{1}{2}kx^2$ | $E_{\\text{mech}} = K + U$ conserved without friction |
| Work–Energy Theorem | $W_{\\text{net}} = \\Delta K = \\frac{1}{2}m(v^2 - u^2)$ | Always holds for rigid translation |
| Power | $P = \\frac{W}{t} = Fv\\cos\\theta$ | Unit: Watt ($1\\,\\text{W} = 1\\,\\text{J s}^{-1}$) |
| Impulse–Momentum | $J = F_{\\text{avg}}\\Delta t = m(v - u) = \\Delta p$ | Area under $F$–$t$ graph |
| Linear Momentum Conservation | $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$ | Holds in all isolated collisions |
| Coefficient of Restitution | $e = \\frac{v_2 - v_1}{u_1 - u_2}$ | $e=1$ elastic; $0<e<1$ inelastic; $e=0$ perfectly inelastic |`,
    keyTakeaway: 'Momentum is conserved in **both** elastic and inelastic collisions; kinetic energy is conserved **only** in elastic collisions.',
  },
  {
    id: 'phy101-si-units',
    course: 'PHY 101',
    category: 'Units & Dimensions',
    title: 'SI Base & Derived Units Reference Table',
    summary: 'Dimensional analysis check table for verifying equations in mechanics and electromagnetism.',
    markdownTable: `| Quantity | SI Unit (Symbol) | Base Unit Expression | Dimension |
| :--- | :--- | :--- | :--- |
| Force | Newton ($\\text{N}$) | $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ | $[MLT^{-2}]$ |
| Work / Energy | Joule ($\\text{J}$) | $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$ | $[ML^2T^{-2}]$ |
| Power | Watt ($\\text{W}$) | $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$ | $[ML^2T^{-3}]$ |
| Pressure | Pascal ($\\text{Pa}$) | $\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$ | $[ML^{-1}T^{-2}]$ |
| Momentum / Impulse | $\\text{N}\\cdot\\text{s}$ | $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$ | $[MLT^{-1}]$ |
| Frequency | Hertz ($\\text{Hz}$) | $\\text{s}^{-1}$ | $[T^{-1}]$ |
| Universal Gravity $G$ | $\\text{N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2}$ | $\\text{m}^3\\cdot\\text{kg}^{-1}\\cdot\\text{s}^{-2}$ | $[M^{-1}L^3T^{-2}]$ |`,
    keyTakeaway: 'An equation that is dimensionally consistent may still omit dimensionless constants (like $\\frac{1}{2}$ or $2\\pi$), so check physics as well as dimensions.',
  },
  {
    id: 'phy103-shm',
    course: 'PHY 103',
    category: 'Oscillations & Waves',
    title: 'Simple Harmonic Motion (SHM) & Phase Summary',
    summary: 'Key kinematic, dynamic, and energy relations for oscillation with angular frequency $\\omega = 2\\pi f = \\frac{2\\pi}{T}$.',
    markdownTable: `| Quantity | Formula | At Mean ($x = 0$) | At Extreme ($x = \\pm A$) |
| :--- | :--- | :--- | :--- |
| Displacement | $x(t) = A\\cos(\\omega t + \\phi)$ | $0$ | $\\pm A$ |
| Velocity | $v = -\\omega A\\sin(\\omega t + \\phi) = \\pm\\omega\\sqrt{A^2 - x^2}$ | $\\pm\\omega A$ (max) | $0$ |
| Acceleration | $a = -\\omega^2 x$ | $0$ | $\\mp\\omega^2 A$ (max) |
| Kinetic Energy | $K = \\frac{1}{2}m\\omega^2(A^2 - x^2)$ | $\\frac{1}{2}kA^2$ (max) | $0$ |
| Potential Energy | $U = \\frac{1}{2}m\\omega^2 x^2 = \\frac{1}{2}kx^2$ | $0$ | $\\frac{1}{2}kA^2$ (max) |
| Mass–Spring Period | $T = 2\\pi\\sqrt{\\frac{m}{k}}$ | Independent of $A$ | Depends on $m$ and $k$ |
| Simple Pendulum Period | $T = 2\\pi\\sqrt{\\frac{L}{g}}$ | Small angles ($\\theta \\lesssim 10^\\circ$) | Independent of mass $m$ |`,
    keyTakeaway: 'Total mechanical energy $E = K + U = \\frac{1}{2}m\\omega^2 A^2$ stays constant in undamped SHM.',
  },
  {
    id: 'bio101-organelles',
    course: 'BIO 101',
    category: 'Cell Biology',
    title: 'Eukaryotic Cell Organelles: Structure & Function',
    summary: 'Rapid exam comparison of major organelles found in plant and animal cells.',
    markdownTable: `| Organelle | Structure | Primary Function | Cell Presence |
| :--- | :--- | :--- | :--- |
| Nucleus | Double membrane (nuclear envelope) with pores | Stores DNA; controls transcription & cell cycle | Animal & Plant |
| Mitochondrion | Double membrane; folded inner **cristae** | Aerobic respiration & ATP synthesis | Animal & Plant |
| Chloroplast | Double membrane; thylakoid stacks (**grana**) & stroma | Photosynthesis (light & Calvin cycles) | Plant & Algae |
| Rough ER | Membrane network studded with ribosomes | Synthesis & folding of secretory/membrane proteins | Animal & Plant |
| Smooth ER | Tubular membranes without ribosomes | Lipid synthesis, detoxification, $\\ce{Ca^{2+}}$ storage | Animal & Plant |
| Golgi Apparatus | Flattened membrane cisternae | Protein modification, packaging & vesicle sorting | Animal & Plant |
| Lysosome | Single membrane containing hydrolytic enzymes | Intracellular digestion & organelle recycling | Mainly Animal |
| Large Central Vacuole | Single membrane (**tonoplast**) | Turgor pressure, water & solute storage | Plant |`,
    keyTakeaway: 'Mitochondria and chloroplasts both contain circular DNA and 70S ribosomes (evidence for the endosymbiotic theory).',
  },
  {
    id: 'bio101-mendelian',
    course: 'BIO 101',
    category: 'Genetics',
    title: 'Mendelian Inheritance Ratios & Cross Outcomes',
    summary: 'Expected genotypic and phenotypic ratios for standard genetic crosses.',
    markdownTable: `| Cross Type | Parental Genotypes | Phenotypic Ratio | Genotypic Ratio |
| :--- | :--- | :--- | :--- |
| Monohybrid (Complete Dominance) | $Aa \\times Aa$ | $3 : 1$ | $1\\,AA : 2\\,Aa : 1\\,aa$ |
| Monohybrid Test Cross | $Aa \\times aa$ | $1 : 1$ | $1\\,Aa : 1\\,aa$ |
| Incomplete Dominance / Codominance | $Aa \\times Aa$ | $1 : 2 : 1$ | $1\\,AA : 2\\,Aa : 1\\,aa$ |
| Dihybrid (Independent Assortment) | $AaBb \\times AaBb$ | $9 : 3 : 3 : 1$ | 9 distinct genotypes |
| Dihybrid Test Cross | $AaBb \\times aabb$ | $1 : 1 : 1 : 1$ | $1:1:1:1$ |`,
    keyTakeaway: 'A $9:3:3:1$ ratio only occurs when two gene loci assort independently (unlinked or far apart on a chromosome).',
  },
];

export const STARTER_WEEKLY_ACTIVITY = [
  { day: 'Mon', minutes: 0, questions: 0 },
  { day: 'Tue', minutes: 0, questions: 0 },
  { day: 'Wed', minutes: 0, questions: 0 },
  { day: 'Thu', minutes: 0, questions: 0 },
  { day: 'Fri', minutes: 0, questions: 0 },
  { day: 'Sat', minutes: 0, questions: 0 },
  { day: 'Sun', minutes: 0, questions: 0 },
];

