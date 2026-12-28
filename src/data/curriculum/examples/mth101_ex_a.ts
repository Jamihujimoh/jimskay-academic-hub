export const MTH101_EXAMPLES_A: Record<string, string> = {
  'mth101-t01': `

## Step-by-Step Worked Examples Bank: Set Theory

### Example 1 — 3-Set Survey With an Unknown Center ($x$)
**Problem:** Out of $120$ engineering freshmen: $70$ take MTH 101 ($M$), $60$ take PHY 101 ($P$), $50$ take CHM 101 ($C$); $30$ take $M$ and $P$, $25$ take $P$ and $C$, $22$ take $M$ and $C$; and $17$ take **none** of the three. Find **(a)** how many take all three, **(b)** how many take **exactly one**, and **(c)** how many take **exactly two**.

**Step-by-Step Solution:**
- **Step 1 — Find the union $n(M \\cup P \\cup C)$:**
  Since $17$ take none, those taking **at least one** course number:
  $$n(M \\cup P \\cup C) = 120 - 17 = 103$$
- **Step 2 — Apply 3-set Inclusion–Exclusion to solve for $x = n(M \\cap P \\cap C)$:**
  $$n(M\\cup P\\cup C) = n(M)+n(P)+n(C) - n(M\\cap P) - n(P\\cap C) - n(M\\cap C) + x$$
  $$103 = (70 + 60 + 50) - (30 + 25 + 22) + x = 180 - 77 + x = 103 + x$$
  $$\\implies \\mathbf{x = 0}$$
  *(Sanity check: zero students take all three simultaneously!)*
- **Step 3 — Fill all 8 Venn regions from the center outward:**
  - Center ($M\\cap P\\cap C$): $0$
  - $M$ & $P$ only: $30 - 0 = 30$ | $P$ & $C$ only: $25 - 0 = 25$ | $M$ & $C$ only: $22 - 0 = 22$
  - $M$ only: $70 - (30 + 22 + 0) = 18$
  - $P$ only: $60 - (30 + 25 + 0) = 5$
  - $C$ only: $50 - (22 + 25 + 0) = 3$
  - Outside (none): $17$
- **Step 4 — Check grand total:** $0 + 30 + 25 + 22 + 18 + 5 + 3 + 17 = 120$. $\\checkmark$
- **Final Answers:** **(a)** $0$, **(b)** $18 + 5 + 3 = \\mathbf{26}$, **(c)** $30 + 25 + 22 = \\mathbf{77}$.

### Example 2 — Formal Double-Inclusion Proof (Symmetric Difference)
**Problem:** Prove that $(A \\cup B) - (A \\cap B) = (A - B) \\cup (B - A)$.

**Step-by-Step Solution:**
- **Step 1 — Rewrite using $X - Y = X \\cap Y'$:**
  $$(A \\cup B) - (A \\cap B) = (A \\cup B) \\cap (A \\cap B)'$$
- **Step 2 — Apply De Morgan's Law to $(A \\cap B)' = A' \\cup B'$:**
  $$= (A \\cup B) \\cap (A' \\cup B')$$
- **Step 3 — Apply the Distributive Law carefully:**
  $$= [A \\cap (A' \\cup B')] \\cup [B \\cap (A' \\cup B')]$$
  $$= [(A \\cap A') \\cup (A \\cap B')] \\cup [(B \\cap A') \\cup (B \\cap B')]$$
- **Step 4 — Apply Complement Law ($A\\cap A'=\\varnothing,\\; B\\cap B'=\\varnothing$) and Identity Law:**
  $$= [\\varnothing \\cup (A \\cap B')] \\cup [(B \\cap A') \\cup \\varnothing] = (A \\cap B') \\cup (B \\cap A') = \\mathbf{(A - B) \\cup (B - A)} \\quad \\square$$`,

  'mth101-t02': `

## Step-by-Step Worked Examples Bank: Real Number System

### Example 1 — Converting a Mixed Recurring Decimal to Lowest-Terms Fraction
**Problem:** Express $x = 2.3\\overline{45}$ as a simplified rational number $\\frac{p}{q}$.

**Step-by-Step Solution:**
- **Step 1 — Shift the decimal to sit just BEFORE the repeating block (\`45\`):**
  Multiply both sides by $10$:
  $$10x = 23.\\overline{45} \\quad \\text{(Eq. 1)}$$
- **Step 2 — Shift past ONE full repeating block ($2$ digits $\\implies \\times 100$):**
  $$1000x = 2345.\\overline{45} \\quad \\text{(Eq. 2)}$$
- **Step 3 — Subtract (Eq. 1) from (Eq. 2) so the infinite tail cancels exactly:**
  $$1000x - 10x = 2345.\\overline{45} - 23.\\overline{45} \\implies 990x = 2322$$
- **Step 4 — Solve and reduce to lowest terms:**
  Divide numerator and denominator by $18$ (note $2+3+2+2=9$ and both are even!):
  $$x = \\frac{2322}{990} = \\frac{2322 \\div 18}{990 \\div 18} = \\mathbf{\\frac{129}{55}}$$
- **Verification:** $55 \\times 2 = 110$, remainder $19$; $19 / 55 = 0.3454545\\dots$ $\\checkmark$

### Example 2 — Double Absolute-Value Equation by Interval Splitting
**Problem:** Solve $|x - 2| + |x + 3| = 7$ for all real $x$.

**Step-by-Step Solution:**
- **Step 1 — Find the critical points (where each inside expression equals $0$):**
  $x + 3 = 0 \\implies x = -3$, and $x - 2 = 0 \\implies x = 2$. These split $\\mathbb{R}$ into **3 intervals**.
- **Step 2 — Case 1: $x < -3$** (both expressions negative, so flip both signs!):
  $$-(x - 2) - (x + 3) = 7 \\implies -2x - 1 = 7 \\implies -2x = 8 \\implies x = -4$$
  *Domain check:* Is $-4 < -3$? **YES!** Keep $\\mathbf{x = -4}$.
- **Step 3 — Case 2: $-3 \\le x < 2$** ($x-2 < 0$ flips sign; $x+3 \\ge 0$ stays same!):
  $$-(x - 2) + (x + 3) = 7 \\implies 5 = 7 \\quad (\\text{FALSE — no solution here!})$$
- **Step 4 — Case 3: $x \\ge 2$** (both non-negative, keep both as is!):
  $$(x - 2) + (x + 3) = 7 \\implies 2x + 1 = 7 \\implies 2x = 6 \\implies x = 3$$
  *Domain check:* Is $3 \\ge 2$? **YES!** Keep $\\mathbf{x = 3}$.
- **Final Answer:** $\\mathbf{x = -4 \\text{ or } x = 3}$. *(Geometric check: distance from $x$ to $2$ plus distance to $-3$ equals $7$, which extends $1$ unit beyond the $5$-unit gap on each side!)*`,

  'mth101-t03': `

## Step-by-Step Worked Examples Bank: Algebraic Expressions

### Example 1 — Conditional Cyclic Identity Proof
**Problem:** Given $a + b + c = 0$, prove without assigning numbers that:
$$\\frac{a^2}{bc} + \\frac{b^2}{ca} + \\frac{c^2}{ab} = 3$$

**Step-by-Step Solution:**
- **Step 1 — Combine all three fractions over the common denominator $abc$ (assuming $a,b,c\\ne 0$):**
  $$\\text{LHS} = \\frac{a^3}{abc} + \\frac{b^3}{abc} + \\frac{c^3}{abc} = \\frac{a^3 + b^3 + c^3}{abc}$$
- **Step 2 — Isolate $c$ using $a + b + c = 0 \\implies c = -(a + b)$:**
  Cube both sides:
  $$c^3 = -(a + b)^3 = -(a^3 + 3a^2b + 3ab^2 + b^3) = -a^3 - b^3 - 3ab(a + b)$$
- **Step 3 — Replace $(a + b)$ with $-c$:**
  $$c^3 = -a^3 - b^3 - 3ab(-c) = -a^3 - b^3 + 3abc \\implies a^3 + b^3 + c^3 = 3abc$$
- **Step 4 — Substitute back into LHS:**
  $$\\text{LHS} = \\frac{3abc}{abc} = \\mathbf{3} \\quad \\square$$

### Example 2 — Multi-Stage Factorisation of a 6-Degree Expression
**Problem:** Factorise $x^6 - 64$ completely over $\\mathbb{R}$.

**Step-by-Step Solution:**
- **Step 1 — ALWAYS do Difference of Squares FIRST when exponent is a multiple of $6$!**
  *(Why? Doing difference of cubes first gives a harder quartic!)*
  $$x^6 - 64 = (x^3)^2 - 8^2 = (x^3 - 8)(x^3 + 8)$$
- **Step 2 — Apply Difference & Sum of Cubes (SOAP rule!) to each bracket:**
  - $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$
  - $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$
- **Step 3 — Check whether the quadratics factor over $\\mathbb{R}$:**
  Discriminant of $x^2 \\pm 2x + 4$: $\\Delta = 4 - 16 = -12 < 0$ (irreducible over $\\mathbb{R}$!).
- **Final Answer:** $\\mathbf{(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)}$.`,

  'mth101-t04': `

## Step-by-Step Worked Examples Bank: Indices & Logarithms

### Example 1 — Simultaneous Exponential System
**Problem:** Solve for $x$ and $y$: $4^{x+y} = 64$ and $3^{2x-y} = \\frac{1}{27}$.

**Step-by-Step Solution:**
- **Step 1 — Rewrite every base as its smallest prime power:**
  - First eq.: $(2^2)^{x+y} = 2^6 \\implies 2^{2x+2y} = 2^6$.
  - Second eq.: $3^{2x-y} = 3^{-3}$.
- **Step 2 — Equate exponents (valid because exponential functions are one-to-one!):**
  $$2x + 2y = 6 \\implies x + y = 3 \\quad \\text{(Eq. 1)}$$
  $$2x - y = -3 \\quad \\text{(Eq. 2)}$$
- **Step 3 — Add (Eq. 1) and (Eq. 2) to eliminate $y$:**
  $$3x = 0 \\implies \\mathbf{x = 0}$$
- **Step 4 — Substitute $x = 0$ into (Eq. 1):** $0 + y = 3 \\implies \\mathbf{y = 3}$.
- **Verification:** $4^{0+3} = 4^3 = 64\\;\\checkmark$ and $3^{0-3} = 3^{-3} = \\frac{1}{27}\\;\\checkmark$.

### Example 2 — Logarithmic Equation With a Domain Trap
**Problem:** Solve $\\log_2(x + 2) + \\log_2(x - 1) = 2$.

**Step-by-Step Solution:**
- **Step 1 — State the legal domain FIRST (before combining logs!):**
  - $x + 2 > 0 \\implies x > -2$
  - $x - 1 > 0 \\implies x > 1$
  - Combined requirement: **$\\mathbf{x > 1}$**.
- **Step 2 — Combine LHS using product rule $\\log a + \\log b = \\log(ab)$:**
  $$\\log_2[(x + 2)(x - 1)] = 2$$
- **Step 3 — Convert from log form to exponential form ($2^2 = 4$):**
  $$(x + 2)(x - 1) = 4 \\implies x^2 + x - 2 = 4 \\implies x^2 + x - 6 = 0$$
- **Step 4 — Factor and solve:**
  $$(x + 3)(x - 2) = 0 \\implies x = -3 \\text{ or } x = 2$$
- **Step 5 — Check against domain $x > 1$:**
  Reject $x = -3$ (makes $\\log_2(-1)$ undefined!). Keep $\\mathbf{x = 2}$.
- **Verification:** $\\log_2(4) + \\log_2(1) = 2 + 0 = 2$. $\\checkmark$`,

  'mth101-t05': `

## Step-by-Step Worked Examples Bank: Surds

### Example 1 — Evaluating a Rationalised Expression Indirectly
**Problem:** If $x = \\frac{\\sqrt{5} + \\sqrt{3}}{\\sqrt{5} - \\sqrt{3}}$ and $y = \\frac{\\sqrt{5} - \\sqrt{3}}{\\sqrt{5} + \\sqrt{3}}$, find the exact value of $x^2 + y^2 - xy$.

**Step-by-Step Solution:**
- **Step 1 — Rationalise $x$ (multiply top & bottom by $\\sqrt{5}+\\sqrt{3}$):**
  $$x = \\frac{(\\sqrt{5}+\\sqrt{3})^2}{5 - 3} = \\frac{5 + 2\\sqrt{15} + 3}{2} = \\frac{8 + 2\\sqrt{15}}{2} = 4 + \\sqrt{15}$$
- **Step 2 — By symmetry, rationalise $y$:**
  $$y = 4 - \\sqrt{15}$$
- **Step 3 — Compute sum $x + y$ and product $xy$ (much faster than squaring separately!):**
  - $x + y = (4 + \\sqrt{15}) + (4 - \\sqrt{15}) = 8$
  - $xy = (4 + \\sqrt{15})(4 - \\sqrt{15}) = 16 - 15 = 1$
- **Step 4 — Rewrite target expression using $(x+y)^2 = x^2 + 2xy + y^2$:**
  $$x^2 + y^2 - xy = (x + y)^2 - 3xy = 8^2 - 3(1) = 64 - 3 = \\mathbf{61}$$

### Example 2 — Radical Equation Requiring Two Squarings
**Problem:** Solve $\\sqrt{x + 7} + \\sqrt{x} = 7$.

**Step-by-Step Solution:**
- **Step 1 — Domain check:** $x \\ge 0$. Isolate the larger radical first:
  $$\\sqrt{x + 7} = 7 - \\sqrt{x}$$
- **Step 2 — Square both sides (don't forget the middle $-2ab$ term on RHS!):**
  $$x + 7 = 49 - 14\\sqrt{x} + x$$
- **Step 3 — Cancel $x$ and isolate $\\sqrt{x}$:**
  $$14\\sqrt{x} = 49 - 7 = 42 \\implies \\sqrt{x} = 3$$
- **Step 4 — Square again:** $\\mathbf{x = 9}$.
- **Step 5 — Mandatory check in ORIGINAL equation:** $\\sqrt{9+7} + \\sqrt{9} = 4 + 3 = 7$. $\\checkmark$`,

  'mth101-t06': `

## Step-by-Step Worked Examples Bank: Algebraic Equations

### Example 1 — Joint Work-Rate Problem (Pipes Filling a Tank)
**Problem:** Pipe $A$ fills a tank in $6$ hours; Pipe $B$ fills it in $4$ hours; Drain Pipe $C$ empties it in $12$ hours. If all three are opened together from empty, how long to fill the tank?

**Step-by-Step Solution:**
- **Step 1 — Convert every time to a **1-hour rate** (fraction of tank per hour):**
  - Pipe $A$ rate $= +\\frac{1}{6}$ tank/h | Pipe $B$ rate $= +\\frac{1}{4}$ tank/h | Drain $C$ rate $= -\\frac{1}{12}$ tank/h *(negative because it empties!)*
- **Step 2 — Add rates together (LCM of $6, 4, 12$ is $12$):**
  $$R_{\\text{net}} = \\frac{1}{6} + \\frac{1}{4} - \\frac{1}{12} = \\frac{2 + 3 - 1}{12} = \\frac{4}{12} = \\frac{1}{3}\\text{ tank/hour}$$
- **Step 3 — Take the reciprocal to get total time:**
  $$t = \\frac{1}{R_{\\text{net}}} = \\mathbf{3\\text{ hours}}$$
- **Sanity check:** In $3$ h, $A$ adds $\\frac{1}{2}$, $B$ adds $\\frac{3}{4}$, $C$ drains $\\frac{1}{4}$ $\\implies \\frac{1}{2}+\\frac{3}{4}-\\frac{1}{4} = 1$ full tank! $\\checkmark$

### Example 2 — Non-Linear Simultaneous System (Line + Circle)
**Problem:** Solve $x + y = 7$ and $x^2 + y^2 = 25$.

**Step-by-Step Solution:**
- **Step 1 — Isolate $y$ from the linear equation:** $y = 7 - x$.
- **Step 2 — Substitute into the quadratic:**
  $$x^2 + (7 - x)^2 = 25 \\implies x^2 + 49 - 14x + x^2 = 25 \\implies 2x^2 - 14x + 24 = 0$$
- **Step 3 — Divide by $2$ and factor:**
  $$x^2 - 7x + 12 = 0 \\implies (x - 3)(x - 4) = 0 \\implies x = 3 \\text{ or } x = 4$$
- **Step 4 — Pair each $x$ with its exact $y = 7 - x$:**
  - $x = 3 \\implies y = 4$ | $x = 4 \\implies y = 3$
- **Final Answer:** $\\mathbf{(3, 4) \\text{ and } (4, 3)}$.`,

  'mth101-t07': `

## Step-by-Step Worked Examples Bank: Inequalities

### Example 1 — Rational Inequality With a Repeated Factor
**Problem:** Solve $\\dfrac{(x - 2)^2(x + 1)}{x - 4} \\le 0$.

**Step-by-Step Solution:**
- **Step 1 — Identify all critical numbers:**
  - Numerator zeros (included because of $\\le$): $x = -1$, $x = 2$.
  - Denominator zero (**ALWAYS excluded!**): $x = 4$.
- **Step 2 — Note the even power $(x - 2)^2 \\ge 0$ everywhere!** It equals $0$ at $x = 2$ and is strictly positive on both sides — do **NOT** flip sign across $x = 2$!
- **Step 3 — Build the sign chart across $(-\\infty,-1),\\; (-1,2),\\; (2,4),\\; (4,\\infty)$:**
  - At $x = -2$: $\\frac{(+)(-)}{(-)} > 0$ ($+$)
  - At $x = 0$: $\\frac{(+)(+)}{(-)} < 0$ ($-$) $\\checkmark$
  - At $x = 3$: $\\frac{(+)(+)}{(-)} < 0$ ($-$) $\\checkmark$
  - At $x = 5$: $\\frac{(+)(+)}{(+)} > 0$ ($+$)
- **Step 4 — Combine negative regions + closed zero points (note $x=2$ connects $(-1,2)$ and $(2,4)$ smoothly!):**
  **Final Answer:** $\\mathbf{[-1, 4)}$.

### Example 2 — Double-Sided Modulus Inequality
**Problem:** Solve $|3x - 2| > |x + 4|$.

**Step-by-Step Solution:**
- **Step 1 — Both sides are $\\ge 0$, so squaring preserves the inequality:**
  $$(3x - 2)^2 > (x + 4)^2 \\implies (3x - 2)^2 - (x + 4)^2 > 0$$
- **Step 2 — Factor using Difference of Squares $A^2 - B^2 = (A-B)(A+B)$ (no messy expansion!):**
  $$[(3x - 2) - (x + 4)][(3x - 2) + (x + 4)] > 0$$
  $$(2x - 6)(4x + 2) > 0 \\implies 4(x - 3)(2x + 1) > 0$$
- **Step 3 — Roots are $-\\frac{1}{2}$ and $3$; upward parabola is $>0$ **outside** the roots:**
  **Final Answer:** $\\mathbf{x < -\\frac{1}{2} \\text{ or } x > 3}$, i.e., $(-\\infty, -\\frac{1}{2}) \\cup (3, \\infty)$.`,

  'mth101-t08': `

## Step-by-Step Worked Examples Bank: Functions & Relations

### Example 1 — Composite Inverse Verification $(g\\circ f)^{-1} = f^{-1}\\circ g^{-1}$
**Problem:** Let $f(x) = 2x + 3$ and $g(x) = \\frac{x - 1}{4}$. Find **(a)** $(g\\circ f)(x)$, **(b)** $(g\\circ f)^{-1}(x)$, and verify it equals $(f^{-1}\\circ g^{-1})(x)$.

**Step-by-Step Solution:**
- **Step 1 — Compute $(g\\circ f)(x) = g(f(x))$:**
  Substitute $f(x) = 2x + 3$ into every $x$ of $g$:
  $$g(2x + 3) = \\frac{(2x + 3) - 1}{4} = \\frac{2x + 2}{4} = \\mathbf{\\frac{x + 1}{2}}$$
- **Step 2 — Find $(g\\circ f)^{-1}(x)$ directly:**
  Set $y = \\frac{x+1}{2} \\implies 2y = x + 1 \\implies x = 2y - 1$. Swap $x, y$:
  $$(g\\circ f)^{-1}(x) = \\mathbf{2x - 1}$$
- **Step 3 — Compute $f^{-1}(x)$ and $g^{-1}(x)$ separately:**
  - $f^{-1}(x) = \\frac{x - 3}{2}$ | $g^{-1}(x) = 4x + 1$.
- **Step 4 — Compose in REVERSE order $(f^{-1}\\circ g^{-1})(x)$:**
  $$f^{-1}(4x + 1) = \\frac{(4x + 1) - 3}{2} = \\frac{4x - 2}{2} = \\mathbf{2x - 1} \\quad \\checkmark$$

### Example 2 — Exact Domain of a Combined Radical & Fraction
**Problem:** Find the domain of $h(x) = \\dfrac{\\sqrt{x + 5}}{\\ln(3 - x)}$.

**Step-by-Step Solution:**
- **Condition 1 (numerator square root):** $x + 5 \\ge 0 \\implies x \\ge -5$.
- **Condition 2 (log argument strictly positive):** $3 - x > 0 \\implies x < 3$.
- **Condition 3 (denominator $\\ne 0$):** $\\ln(3 - x) \\ne 0 \\implies 3 - x \\ne 1 \\implies x \\ne 2$.
- **Intersect all 3 conditions:** $\\mathbf{[-5, 2) \\cup (2, 3)}$.`,

  'mth101-t09': `

## Step-by-Step Worked Examples Bank: Coordinate Geometry

### Example 1 — Circle Through Three Given Points
**Problem:** Find the equation of the circle passing through $A(1, 0)$, $B(0, 1)$, and $C(3, 2)$.

**Step-by-Step Solution:**
- **Step 1 — Use the general circle form** $x^2 + y^2 + 2gx + 2fy + c = 0$.
- **Step 2 — Substitute all three points:**
  - $A(1, 0)$: $1 + 0 + 2g + 0 + c = 0 \\implies 2g + c = -1$ (Eq. 1)
  - $B(0, 1)$: $0 + 1 + 0 + 2f + c = 0 \\implies 2f + c = -1$ (Eq. 2)
  - $C(3, 2)$: $9 + 4 + 6g + 4f + c = 0 \\implies 6g + 4f + c = -13$ (Eq. 3)
- **Step 3 — Subtract (Eq. 2) from (Eq. 1):** $2g - 2f = 0 \\implies g = f$.
- **Step 4 — Substitute $f = g$ and $c = -1 - 2g$ into (Eq. 3):**
  $$6g + 4g + (-1 - 2g) = -13 \\implies 8g = -12 \\implies g = -\\frac{3}{2},\\; f = -\\frac{3}{2}$$
- **Step 5 — Find $c$:** $c = -1 - 2(-\\frac{3}{2}) = -1 + 3 = 2$.
- **Final Answer:** $\\mathbf{x^2 + y^2 - 3x - 3y + 2 = 0}$ *(centre $(\\frac{3}{2}, \\frac{3}{2})$, radius $\\frac{\\sqrt{10}}{2}$).*
- **Verification:** Plug $C(3,2)$: $9+4-9-6+2 = 0$. $\\checkmark$

### Example 2 — Perpendicular Distance & Circle Tangency Check
**Problem:** Show that the line $3x + 4y - 25 = 0$ is tangent to the circle $x^2 + y^2 = 25$, and find the point of contact.

**Step-by-Step Solution:**
- **Step 1 — Compute perpendicular distance from centre $O(0,0)$ to the line:**
  $$d = \\frac{|3(0) + 4(0) - 25|}{\\sqrt{3^2 + 4^2}} = \\frac{25}{5} = 5 = r \\implies \\mathbf{\\text{TANGENT!}}$$
- **Step 2 — Normal from $O(0,0)$ has slope $\\frac{4}{3}$ (perp. to line slope $-\\frac{3}{4}$):** $y = \\frac{4}{3}x$.
- **Step 3 — Intersect $y = \\frac{4}{3}x$ with $3x + 4y = 25$:**
  $$3x + \\frac{16}{3}x = 25 \\implies \\frac{25}{3}x = 25 \\implies x = 3,\\; y = 4$$
- **Point of Contact:** $\\mathbf{(3, 4)}$.`,

  'mth101-t10': `

## Step-by-Step Worked Examples Bank: Quadratic Equations

### Example 1 — Deep Vieta's Symmetric Powers Calculation
**Problem:** If $\\alpha$ and $\\beta$ are roots of $2x^2 - 6x + 3 = 0$, evaluate **(a)** $\\alpha^2 + \\beta^2$, **(b)** $\\alpha^3 + \\beta^3$, and **(c)** $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$.

**Step-by-Step Solution:**
- **Step 1 — Read sum & product carefully (check signs!):**
  $$\\alpha + \\beta = -\\frac{-6}{2} = 3, \\qquad \\alpha\\beta = \\frac{3}{2}$$
- **Step 2 — Part (a):**
  $$\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = 3^2 - 2\\left(\\frac{3}{2}\\right) = 9 - 3 = \\mathbf{6}$$
- **Step 3 — Part (b):**
  $$\\alpha^3 + \\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta) = 27 - 3\\left(\\frac{3}{2}\\right)(3) = 27 - \\frac{27}{2} = \\mathbf{\\frac{27}{2}}$$
- **Step 4 — Part (c):**
  $$\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{6}{3/2} = \\mathbf{4}$$

### Example 2 — Condition for a Quadratic to Be Positive for All Real $x$
**Problem:** Find the range of $k$ such that $x^2 + 2(k - 1)x + (k + 5) > 0$ for **all** $x \\in \\mathbb{R}$.

**Step-by-Step Solution:**
- **Step 1 — Check leading coefficient $a$:** Here $a = 1 > 0$ (opens upward! $\\checkmark$).
- **Step 2 — Enforce strictly negative discriminant $\\Delta < 0$ (never touches $x$-axis!):**
  $$[2(k - 1)]^2 - 4(1)(k + 5) < 0$$
- **Step 3 — Divide by $4$ and expand:**
  $$(k^2 - 2k + 1) - (k + 5) < 0 \\implies k^2 - 3k - 4 < 0$$
- **Step 4 — Factor:** $(k - 4)(k + 1) < 0$. Since it opens up, strictly negative **between** roots:
  **Final Answer:** $\\mathbf{-1 < k < 4}$.`,
};
