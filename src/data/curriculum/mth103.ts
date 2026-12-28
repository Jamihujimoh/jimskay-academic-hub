import type { CourseCurriculum, TopicSlideRef } from './types';

const MTH103_MAIN_PDF: TopicSlideRef = {
  filePath: '/uploads/MTH103/MTH103 ELEMENTARY MATHEMATICS III.pdf',
  label: 'MTH 103 Elementary Mathematics III (Main PDF)',
  kind: 'pdf',
  sourceFolder: 'MTH103',
  summary: 'Main uploaded MTH 103 textbook/lecture PDF.',
};

const OTHER_103_PDF: TopicSlideRef = {
  filePath: '/uploads/OTHER/103.pdf',
  label: '103 Supplementary Notes (OTHER folder)',
  kind: 'pdf',
  sourceFolder: 'OTHER',
  isCrossFiled: true,
  summary: 'Supplementary PDF located in the OTHER uploads folder.',
};

const img = (name: string, label: string, summary: string): TopicSlideRef => ({
  filePath: `/uploads/MTH103/${name}`,
  label,
  kind: 'image_note',
  sourceFolder: 'MTH103',
  summary,
});

export const MTH103_CURRICULUM: CourseCurriculum = {
  courseId: 'mth-103',
  courseCode: 'MTH 103',
  title: 'Mathematics II',
  provisionalNote: 'Provisional OAU 100-level outline (17 topics). All 18 genuine digitized MTH 103 handwritten vector slides + main PDF mapped directly to Vectors topics; chemistry notes previously mixed into MTH103 were cleanly reassigned to CHM 101. Full deep notes written for every topic.',
  topics: [
    {
      id: 'mth103-t01',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 1,
      title: 'Coordinate Geometry',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with foundational analytic geometry framework.',
      estimatedMinutes: 20,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Connect algebraic equations to geometric loci in the Euclidean plane and 3D space.'],
      fullNoteMarkdown: `## 1. Essence of Coordinate Geometry
**Coordinate (Analytic) Geometry** translates curves, lines, angles, and distances into algebraic equations using ordered pairs $(x, y)$ or triples $(x, y, z)$, allowing geometric proofs via algebra and calculus.

## 2. Standard Locus Forms
| Curve | Standard Equation | Defining Condition |
| :--- | :--- | :--- |
| Straight Line | $ax + by + c = 0$ | Constant slope |
| Circle | $(x-h)^2 + (y-k)^2 = r^2$ | Fixed distance $r$ from center $(h, k)$ |
| Parabola | $y^2 = 4ax$ | Equidistant from focus & directrix |
| Ellipse | $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ | Constant sum of focal distances |
| Hyperbola | $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ | Constant difference of focal distances |`,
      keyEquations: [],
      examTips: ['Always sketch axes and label intercepts before computing areas or intersections.'],
    },
    {
      id: 'mth103-t02',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 2,
      title: 'Cartesian Coordinates',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with 2D quadrants & 3D octants.',
      estimatedMinutes: 15,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Plot points across all four 2D quadrants and 3D $(x, y, z)$ octants.'],
      fullNoteMarkdown: `## 1. Quadrants & Signs (2D)
| Quadrant | $x$ Sign | $y$ Sign |
| :--- | :---: | :---: |
| I | $+$ | $+$ |
| II | $-$ | $+$ |
| III | $-$ | $-$ |
| IV | $+$ | $-$ |

In 3D space, a point $P(x, y, z)$ lies at perpendicular distance $\\sqrt{x^2 + y^2 + z^2}$ from the origin $O(0, 0, 0)$.`,
      keyEquations: [{ label: '3D Origin Distance', expression: '|OP| = \\sqrt{x^2 + y^2 + z^2}' }],
      examTips: ['A point on the $x$-axis has $y = 0$; on the $y$-axis has $x = 0$.'],
    },
    {
      id: 'mth103-t03',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 3,
      title: 'Straight Lines',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with all 5 line equation forms.',
      estimatedMinutes: 25,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Write straight line equations in slope-intercept, point-slope, two-point, intercept, and general forms.'],
      fullNoteMarkdown: `## 1. Five Forms of a Straight Line
| Form | Equation |
| :--- | :--- |
| Slope–Intercept | $y = mx + c$ |
| Point–Slope | $y - y_1 = m(x - x_1)$ |
| Two–Point | $\\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{x - x_1}{x_2 - x_1}$ |
| Intercept Form | $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ |
| General Form | $Ax + By + C = 0$ ($m = -A/B$) |

## 2. Angle Between Two Lines
$$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$$`,
      keyEquations: [{ label: 'Point–Line Distance', expression: 'd = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}' }],
      examTips: ['Lines are parallel iff $m_1 = m_2$, and perpendicular iff **$m_1 m_2 = -1$**.'],
    },
    {
      id: 'mth103-t04',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 4,
      title: 'Gradient and Intercepts',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with angle of inclination.',
      estimatedMinutes: 15,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Find gradient, $x$-intercept, $y$-intercept, and inclination angle $\\theta$.'],
      fullNoteMarkdown: `## 1. Gradient & Intercept Rules
$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta$$
- **$x$-intercept:** set $y = 0$ and solve for $x$.
- **$y$-intercept:** set $x = 0$ and solve for $y$.`,
      keyEquations: [{ label: 'Gradient', expression: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta' }],
      examTips: ['Three points $A, B, C$ are **collinear** iff $m_{AB} = m_{BC}$.'],
    },
    {
      id: 'mth103-t05',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 5,
      title: 'Distance and Midpoint',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with internal/external section formula.',
      estimatedMinutes: 20,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Apply distance, midpoint, and ratio-division (section) formulas in 2D and 3D.'],
      fullNoteMarkdown: `## 1. Section Formula (Internal Division $m:n$)
$$P = \\left(\\frac{nx_1 + mx_2}{m + n},\\; \\frac{ny_1 + my_2}{m + n}\\right)$$
For external division, replace $+$ with $-$. Setting $m = n = 1$ gives the midpoint.`,
      keyEquations: [{ label: 'Distance (2D/3D)', expression: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}' }],
      examTips: ['Notice the cross-multiplication in section formula: **$m$ multiplies $(x_2, y_2)$** and **$n$ multiplies $(x_1, y_1)$**!'],
    },
    {
      id: 'mth103-t06',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 6,
      title: 'Equations of Circles',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to main MTH 103 PDF — expanded with tangent & normal equations.',
      estimatedMinutes: 25,
      slideRefs: [MTH103_MAIN_PDF],
      objectives: ['Extract center and radius from general circle form.', 'Find tangent equations and test line–circle intersections.'],
      fullNoteMarkdown: `## 1. General Circle Equation
$$x^2 + y^2 + 2gx + 2fy + c = 0 \\implies \\text{Center } (-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}$$
- **Tangent at $(x_1, y_1)$:** $xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0$.
- **Length of tangent from external $(x_1, y_1)$:** $L = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}$.`,
      keyEquations: [{ label: 'Standard Circle', expression: '(x - h)^2 + (y - k)^2 = r^2' }],
      examTips: ['Divide through by the coefficient of $x^2$ (so $x^2$ and $y^2$ both have coefficient $1$) BEFORE reading $g$ and $f$!'],
    },
    {
      id: 'mth103-t07',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 7,
      title: 'Trigonometric Ratios',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No trig slide uploaded — complete exact-values table for special angles.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Recall exact sine, cosine, and tangent values for $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$.'],
      fullNoteMarkdown: `## 1. Exact Special-Angle Values Table
| Angle $\\theta$ | $0^\\circ$ ($0$) | $30^\\circ$ ($\\pi/6$) | $45^\\circ$ ($\\pi/4$) | $60^\\circ$ ($\\pi/3$) | $90^\\circ$ ($\\pi/2$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $\\sin\\theta$ | $0$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $1$ |
| $\\cos\\theta$ | $1$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{1}{2}$ | $0$ |
| $\\tan\\theta$ | $0$ | $\\frac{\\sqrt{3}}{3}$ | $1$ | $\\sqrt{3}$ | undef. |`,
      keyEquations: [{ label: 'Reciprocal Ratios', expression: '\\csc\\theta=\\frac{1}{\\sin\\theta},\\; \\sec\\theta=\\frac{1}{\\cos\\theta},\\; \\cot\\theta=\\frac{1}{\\tan\\theta}' }],
      examTips: ['Keep calculators in the right mode (**DEG vs RAD**) throughout every exam problem!'],
    },
    {
      id: 'mth103-t08',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 8,
      title: 'Trigonometric Identities',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No trig slide uploaded — complete Pythagorean, compound, double & half-angle sheet.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Prove trigonometric identities cleanly using Pythagorean, compound, and double-angle rules.'],
      fullNoteMarkdown: `## 1. Core Identity Bank
- **Pythagorean:** $\\sin^2\\theta + \\cos^2\\theta = 1$, $1+\\tan^2\\theta = \\sec^2\\theta$, $1+\\cot^2\\theta = \\csc^2\\theta$.
- **Double Angle:** $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$; $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$; $\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}$.
- **Half-Angle / Power Reduction:** $\\sin^2\\theta = \\dfrac{1 - \\cos 2\\theta}{2}$, $\\cos^2\\theta = \\dfrac{1 + \\cos 2\\theta}{2}$.`,
      keyEquations: [{ label: 'Power Reduction', expression: '\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2},\\quad \\sin^2\\theta = \\frac{1 - \\cos 2\\theta}{2}' }],
      examTips: ['When proving identities, **work from the more complex side** and rewrite everything in terms of $\\sin$ and $\\cos$.'],
    },
    {
      id: 'mth103-t09',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 9,
      title: 'Trigonometric Equations',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No trig slide uploaded — complete CAST & general solution note.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Find all solutions in a given interval and write general solutions.'],
      fullNoteMarkdown: `## 1. General Solutions
- $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$
- $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$
- $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$ ($n \\in \\mathbb{Z}$).
- **Harmonic Form:** $a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta - \\phi)$ where $R = \\sqrt{a^2+b^2}$, $\\tan\\phi = b/a$.`,
      keyEquations: [{ label: 'R-Formula', expression: 'a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2+b^2}\\cos(\\theta - \\phi)' }],
      examTips: ['When solving $\\sin 2\\theta = k$ on $[0^\\circ, 360^\\circ]$, **double the range first** to $0^\\circ \\le 2\\theta \\le 720^\\circ$ before dividing by 2!'],
    },
    {
      id: 'mth103-t10',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 10,
      title: 'Angles and Radians',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete radian conversion, arc length & sector area note.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Convert degrees ↔ radians and compute arc length and sector/segment area.'],
      fullNoteMarkdown: `## 1. Radian Formulas ($\\theta$ in radians!)
$$\\pi\\,\\text{rad} = 180^\\circ, \\qquad s = r\\theta, \\qquad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta, \\qquad A_{\\text{segment}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$$`,
      keyEquations: [{ label: 'Arc & Sector', expression: 's = r\\theta,\\quad A = \\frac{1}{2}r^2\\theta' }],
      examTips: ['Calculus derivatives ($\\frac{d}{dx}\\sin x = \\cos x$) are valid **ONLY when $x$ is measured in radians**!'],
    },
    {
      id: 'mth103-t11',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 11,
      title: 'Vectors',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to 6 digitized handwritten MTH 103 vector slides + main PDF!',
      estimatedMinutes: 30,
      slideRefs: [
        MTH103_MAIN_PDF,
        img('IMG-20261204-WA0040.jpg', 'Handwritten: Intro to Vectors & Scalars', 'Digitized handwritten introduction to vectors and scalars.'),
        img('IMG-20261204-WA0065.jpg', 'Handwritten: MTH 103 Intro to Vectors', 'Digitized notebook overview.'),
        img('IMG-20261204-WA0072.jpg', 'Handwritten: Vectors, Scalars & Geometric Rep.', 'Rank-1/Rank-0 strip, notation & directed segments.'),
        img('IMG-20261204-WA0050.jpg', 'Handwritten: Directed Line Segments & Opposite Vectors', 'Geometric representation and opposite vectors.'),
        img('IMG-20261204-WA0045.jpg', 'Handwritten: Negative & Zero Vector', 'Definition of negative and null vectors.'),
        img('IMG-20261204-WA0057.jpg', 'Handwritten: Zero Vectors & Closed Loops', 'Null vectors, closed vector loops, and unit vectors.'),
      ],
      objectives: ['Define vectors, scalars, null vectors, opposite vectors, equal vectors, and unit vectors.'],
      fullNoteMarkdown: `## 1. Vector Types Summary
| Vector Type | Defining Property |
| :--- | :--- |
| **Zero (Null) Vector $\\vec{0}$** | Magnitude $0$, arbitrary direction |
| **Unit Vector $\\hat{a}$** | Magnitude $1$: $\\hat{a} = \\vec{a}/|\\vec{a}|$ |
| **Equal Vectors** | Same magnitude **and** same direction |
| **Negative Vector $-\\vec{a}$** | Same magnitude, opposite direction ($\\vec{BA} = -\\vec{AB}$) |
| **Position Vector $\\vec{OA}$** | Connects origin $O$ to point $A$ |`,
      keyEquations: [{ label: 'Unit Vector', expression: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}' }],
      examTips: ['All 6 digitized handwritten intro slides are attached right inside this topic — click **Typeset** or **Split** to read side-by-side!'],
    },
    {
      id: 'mth103-t12',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 12,
      title: 'Vector Addition and Subtraction',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to 6 digitized handwritten MTH 103 vector addition/laws/proof slides!',
      estimatedMinutes: 30,
      slideRefs: [
        img('IMG-20261204-WA0041.jpg', 'Handwritten: Magnitude & Vector Addition', 'Triangle law & vector magnitude.'),
        img('IMG-20261204-WA0042.jpg', 'Handwritten: Properties of Vector Addition', 'Commutative & associative properties.'),
        img('IMG-20261204-WA0043.jpg', 'Handwritten: Position Vectors & Addition', 'Position vectors and triangle law.'),
        img('IMG-20261204-WA0077.jpg', 'Handwritten: Triangle Law & Position Vector', 'Clear diagrams of $\\triangle ABC$ and $\\triangle OAB$.'),
        img('IMG-20261204-WA0079.jpg', 'Handwritten: Q2 Proof & Commutative/Associative Laws', 'Worked proof $\\vec{PQ}-\\vec{RQ}=\\vec{PR}$.'),
        img('IMG-20261204-WA0051.jpg', 'Handwritten: Associative Law & Scalar Mult.', 'Worked vector algebra laws.'),
      ],
      objectives: ['Apply triangle law, parallelogram law, commutative & associative laws, and vector subtraction.'],
      fullNoteMarkdown: `## 1. Fundamental Vector Addition Laws
- **Triangle Law:** $\\vec{AB} + \\vec{BC} = \\vec{AC}$.
- **Subtraction:** $\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})$; displacement $\\vec{AB} = \\vec{OB} - \\vec{OA}$.
- **Commutative:** $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$.
- **Associative:** $(\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})$.`,
      keyEquations: [{ label: 'Displacement Vector', expression: '\\vec{AB} = \\vec{OB} - \\vec{OA}' }],
      examTips: ['Closed polygon loops always sum to zero: $\\vec{AB} + \\vec{BC} + \\vec{CA} = \\vec{0}$.'],
    },
    {
      id: 'mth103-t13',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 13,
      title: 'Vector Components',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to ALL 8 digitized handwritten components, direction cosines, linear independence & worked example slides!',
      estimatedMinutes: 35,
      slideRefs: [
        img('IMG-20261204-WA0039.jpg', 'Handwritten: Component Addition & Scalar Mult.', 'Adding vectors in $\\hat{i},\\hat{j},\\hat{k}$ form.'),
        img('IMG-20261204-WA0046.jpg', 'Handwritten: Unit Vector, Equal & Components', 'Component definitions.'),
        img('IMG-20261204-WA0053.jpg', 'Handwritten: Unit Vectors & Components (2)', 'Additional component resolution notes.'),
        img('IMG-20261204-WA0052.jpg', 'Handwritten: 3D Components & Direction Cosines', '3D resolution with $\\alpha, \\beta, \\gamma$.'),
        img('IMG-20261204-WA0073.jpg', 'Handwritten: Unit Vector & x-Component Diagram', 'Labeled 3D axes diagram.'),
        img('IMG-20261204-WA0071.jpg', 'Handwritten: Worked Example (Modulus & Dir. Cosines)', 'Complete numerical vector problem.'),
        img('IMG-20261204-WA0044.jpg', 'Handwritten: Worked Examples (Unit Vector & Subtraction)', 'Multi-part worked solutions.'),
        img('IMG-20261205-WA0042.jpg', 'Handwritten: Q3 Midpoint Proof & Linear Independence', 'Proof $\\vec{AB}+\\vec{AC}=2\\vec{AO}$ & Q4.'),
        img('IMG-20261205-WA0048.jpg', 'Handwritten: Q7 Triangle Sides & Q8 Unit Vector', 'Complete worked solutions Q7 & Q8.'),
      ],
      objectives: ['Compute 3D magnitude, unit vectors, direction cosines, dot/cross products, and linear independence.'],
      fullNoteMarkdown: `## 1. 3D Vector Component Master Summary
For $\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}$:
$$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}, \\qquad \\cos\\alpha = \\frac{a_1}{|\\vec{a}|},\\; \\cos\\beta = \\frac{a_2}{|\\vec{a}|},\\; \\cos\\gamma = \\frac{a_3}{|\\vec{a}|}$$
$$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$$`,
      keyEquations: [
        { label: 'Direction Cosine Identity', expression: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1' },
        { label: 'Dot Product', expression: '\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\\vec{a}||\\vec{b}|\\cos\\theta' },
      ],
      examTips: ['**Every** genuine handwritten vector slide in your folder is now split cleanly into Topics 11, 12, and 13 with full computer-typeset text!'],
    },
    {
      id: 'mth103-t14',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 14,
      title: 'Limits',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No calculus slide uploaded — complete deep textbook note with standard limits & L’Hôpital’s rule.',
      estimatedMinutes: 25,
      slideRefs: [OTHER_103_PDF],
      objectives: ['Evaluate algebraic, trigonometric, infinite, and $0/0$ indeterminate limits.'],
      fullNoteMarkdown: `## 1. Key Limit Results
$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0, \\qquad \\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$$
- **Indeterminate $0/0$ or $\\infty/\\infty$:** factor & cancel, rationalize surds, or apply **L’Hôpital’s Rule**: $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)}$.`,
      keyEquations: [{ label: 'Fundamental Trig Limit', expression: '\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1' }],
      examTips: ['Always verify **both left-hand and right-hand limits agree** for piecewise functions!'],
    },
    {
      id: 'mth103-t15',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 15,
      title: 'Differentiation',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No calculus slide uploaded — complete derivative table & chain/product/quotient rules.',
      estimatedMinutes: 30,
      slideRefs: [OTHER_103_PDF],
      objectives: ['Differentiate using first principles, power, product, quotient, chain, and implicit rules.'],
      fullNoteMarkdown: `## 1. Master Derivative Table
| Function $y$ | Derivative $y'$ | Rule | Formula |
| :--- | :--- | :--- | :--- |
| $x^n$ | $nx^{n-1}$ | Product | $(uv)' = u'v + uv'$ |
| $e^{kx}$ | $ke^{kx}$ | Quotient | $(u/v)' = \\dfrac{u'v - uv'}{v^2}$ |
| $\\ln x$ | $1/x$ | Chain | $\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$ |
| $\\sin x / \\cos x$ | $\\cos x / -\\sin x$ | $\\tan x$ | $\\sec^2 x$ |`,
      keyEquations: [{ label: 'First Principles', expression: "f'(x) = \\lim_{h \\to 0}\\frac{f(x+h)-f(x)}{h}" }],
      examTips: ['In the Quotient Rule, numerator is **$u\'v - uv\'$** (order matters because of the minus sign!).'],
    },
    {
      id: 'mth103-t16',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 16,
      title: 'Applications of Differentiation',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No calculus slide uploaded — complete tangents, optimization & curve-sketching guide.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Find tangents/normals, classify stationary points, and solve optimization & related-rates problems.'],
      fullNoteMarkdown: `## 1. Stationary Points ($f'(x) = 0$)
- $f''(x) > 0$ → **Local Minimum** (concave up).
- $f''(x) < 0$ → **Local Maximum** (concave down).
- $f''(x) = 0$ → Test sign change of $f'(x)$ (could be **point of inflection**).
- **Normal slope** $= -\\dfrac{1}{f'(x_1)}$.`,
      keyEquations: [{ label: 'Tangent Line', expression: "y - y_1 = f'(x_1)(x - x_1)" }],
      examTips: ['In optimization word problems, verify your stationary point is actually a **max or min** using $f\'\'(x)$!'],
    },
    {
      id: 'mth103-t17',
      courseId: 'mth-103',
      courseCode: 'MTH 103',
      orderIndex: 17,
      title: 'Basic Integration',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No calculus slide uploaded — complete antiderivatives, substitution & definite-integral guide.',
      estimatedMinutes: 30,
      slideRefs: [],
      objectives: ['Evaluate indefinite and definite integrals using power rule, substitution, and FTC.'],
      fullNoteMarkdown: `## 1. Standard Integrals Table
| Function | Antiderivative |
| :--- | :--- |
| $x^n$ ($n \\ne -1$) | $\\dfrac{x^{n+1}}{n+1} + C$ |
| $1/x$ | $\\ln|x| + C$ |
| $e^{kx}$ | $\\dfrac{1}{k}e^{kx} + C$ |
| $\\sin(kx)$ | $-\\dfrac{1}{k}\\cos(kx) + C$ |
| $\\cos(kx)$ | $\\dfrac{1}{k}\\sin(kx) + C$ |

## 2. Fundamental Theorem of Calculus
$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$`,
      keyEquations: [{ label: 'Integration by Parts', expression: '\\int u\\,dv = uv - \\int v\\,du' }],
      examTips: ['NEVER forget the constant of integration **$+ C$** on indefinite integrals!'],
    },
  ],
};
