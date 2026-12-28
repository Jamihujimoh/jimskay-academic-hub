export const MTH101_EXAMPLES_B: Record<string, string> = {
  'mth101-t11': `

## Step-by-Step Worked Examples Bank: Polynomials

### Example 1 — Finding a Quadratic Remainder Without Long Division
**Problem:** When polynomial $P(x)$ is divided by $(x - 1)$ the remainder is $5$, and when divided by $(x + 2)$ the remainder is $-4$. Find the remainder when $P(x)$ is divided by $(x - 1)(x + 2)$.

**Step-by-Step Solution:**
- **Step 1 — Write the division algorithm template:**
  Because the divisor has degree $2$, the remainder $R(x)$ has degree **at most $1$**:
  $$P(x) = (x - 1)(x + 2)Q(x) + Ax + B$$
- **Step 2 — Plug $x = 1$ (kills $Q(x)$ immediately!):**
  $$P(1) = 0 + A(1) + B = 5 \\implies A + B = 5 \\quad \\text{(Eq. 1)}$$
- **Step 3 — Plug $x = -2$:**
  $$P(-2) = 0 + A(-2) + B = -4 \\implies -2A + B = -4 \\quad \\text{(Eq. 2)}$$
- **Step 4 — Subtract (Eq. 2) from (Eq. 1):**
  $$3A = 9 \\implies \\mathbf{A = 3} \\implies B = 5 - 3 = \\mathbf{2}$$
- **Final Answer:** Remainder is $\\mathbf{R(x) = 3x + 2}$. *(Check: $R(1)=5\\;\\checkmark$, $R(-2)=-4\\;\\checkmark$.)*

### Example 2 — Factorising a Degree-4 Polynomial via Rational Root Theorem
**Problem:** Factorise completely and solve $P(x) = x^4 - 2x^3 - 7x^2 + 8x + 12 = 0$.

**Step-by-Step Solution:**
- **Step 1 — List possible integer roots (factors of $12$):** $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$.
- **Step 2 — Test $x = -1$:** $1 + 2 - 7 - 8 + 12 = 0 \\implies (x + 1)$ is a factor!
- **Step 3 — Divide by $(x + 1)$ (synthetic division):**
  Coefficients $[1, -2, -7, 8, 12]$ at $-1 \\implies [1, -3, -4, 12, 0]$, giving $x^3 - 3x^2 - 4x + 12$.
- **Step 4 — Factor the cubic by grouping:**
  $$x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4) = (x - 3)(x - 2)(x + 2)$$
- **Final Answer:** $(x + 1)(x - 2)(x + 2)(x - 3) = 0 \\implies \\mathbf{x \\in \\{-2, -1, 2, 3\\}}$.`,

  'mth101-t12': `

## Step-by-Step Worked Examples Bank: Partial Fractions

### Example 1 — Heaviside Cover-Up Method (3 Distinct Linear Factors)
**Problem:** Resolve $\\dfrac{7x^2 - 5x - 6}{(x - 1)(x + 2)(x - 2)}$ into partial fractions.

**Step-by-Step Solution:**
- **Step 1 — Check properness:** numerator deg $2 <$ denominator deg $3$ $\\implies$ **proper!** $\\checkmark$
- **Step 2 — Set template:** $\\dfrac{A}{x-1} + \\dfrac{B}{x+2} + \\dfrac{C}{x-2}$.
- **Step 3 — Cover-up each factor and substitute its root:**
  - **For $A$ ($x = 1$):** cover $(x-1)$: $A = \\dfrac{7(1)^2 - 5(1) - 6}{(1+2)(1-2)} = \\dfrac{-4}{(3)(-1)} = \\mathbf{\\frac{4}{3}}$
  - **For $B$ ($x = -2$):** cover $(x+2)$: $B = \\dfrac{7(4) - 5(-2) - 6}{(-2-1)(-2-2)} = \\dfrac{28 + 10 - 6}{(-3)(-4)} = \\dfrac{32}{12} = \\mathbf{\\frac{8}{3}}$
  - **For $C$ ($x = 2$):** cover $(x-2)$: $C = \\dfrac{7(4) - 5(2) - 6}{(2-1)(2+2)} = \\dfrac{28 - 10 - 6}{(1)(4)} = \\dfrac{12}{4} = \\mathbf{3}$
- **Step 4 — Sanity check at $x = 0$:**
  - LHS $= \\dfrac{-6}{(-1)(2)(-2)} = -\\dfrac{3}{2}$.
  - RHS $= -\\frac{4}{3} + \\frac{4}{3} - \\frac{3}{2} = -\\dfrac{3}{2}$. $\\checkmark$
- **Final Answer:** $\\mathbf{\\frac{4}{3(x-1)} + \\frac{8}{3(x+2)} + \\frac{3}{x-2}}$.

### Example 2 — Proper Fraction With Repeated Factor + Quadratic
**Problem:** Resolve $\\dfrac{2x^2 + 3x + 5}{(x + 1)(x^2 + 4)}$.

**Step-by-Step Solution:**
- **Step 1 — Template:** $\\dfrac{A}{x+1} + \\dfrac{Bx + C}{x^2 + 4}$.
- **Step 2 — Clear denominators:** $2x^2 + 3x + 5 = A(x^2 + 4) + (Bx + C)(x + 1)$.
- **Step 3 — Plug $x = -1$:** $2 - 3 + 5 = A(5) \\implies 4 = 5A \\implies \\mathbf{A = \\frac{4}{5}}$.
- **Step 4 — Equate $x^2$ coefficients:** $2 = A + B \\implies B = 2 - \\frac{4}{5} = \\mathbf{\\frac{6}{5}}$.
- **Step 5 — Plug $x = 0$:** $5 = 4A + C = \\frac{16}{5} + C \\implies C = \\frac{25 - 16}{5} = \\mathbf{\\frac{9}{5}}$.
- **Final Answer:** $\\mathbf{\\frac{4}{5(x+1)} + \\frac{6x + 9}{5(x^2 + 4)}}$.`,

  'mth101-t13': `

## Step-by-Step Worked Examples Bank: Binomial Theorem

### Example 1 — Finding the Exact Term Coefficient in a Product of Binomials
**Problem:** Find the coefficient of $x^3$ in the expansion of $(1 - 2x)(2 + x)^5$.

**Step-by-Step Solution:**
- **Step 1 — Expand $(2 + x)^5$ only up to $x^3$ (ignore $x^4, x^5$!):**
  - $x^0$ term: $\\binom{5}{0}2^5 = 32$
  - $x^1$ term: $\\binom{5}{1}2^4 x = 80x$
  - $x^2$ term: $\\binom{5}{2}2^3 x^2 = 80x^2$
  - $x^3$ term: $\\binom{5}{3}2^2 x^3 = 40x^3$
- **Step 2 — Pick ONLY pairs multiplying to $x^3$:**
  - $1 \\times (40x^3) = 40x^3$
  - $(-2x) \\times (80x^2) = -160x^3$
- **Step 3 — Add coefficients:** $40 - 160 = \\mathbf{-120}$.

### Example 2 — Approximating $\\sqrt[3]{26}$ to 5 Decimal Places
**Problem:** Use the Binomial Series for $(1 + u)^{1/3}$ up to $u^2$ to approximate $\\sqrt[3]{26}$.

**Step-by-Step Solution:**
- **Step 1 — Pull out the nearest perfect cube ($27 = 3^3$):**
  $$\\sqrt[3]{26} = (27 - 1)^{1/3} = 3\\left(1 - \\frac{1}{27}\\right)^{1/3}$$
  *(Check validity: $\\left|-\\frac{1}{27}\\right| < 1$. $\\checkmark$)*
- **Step 2 — Apply $(1 + u)^{1/3} \\approx 1 + \\frac{1}{3}u + \\frac{(1/3)(-2/3)}{2!}u^2 = 1 + \\frac{1}{3}u - \\frac{1}{9}u^2$:**
  Set $u = -\\frac{1}{27}$:
  $$1 + \\frac{1}{3}\\left(-\\frac{1}{27}\\right) - \\frac{1}{9}\\left(\\frac{1}{729}\\right) = 1 - \\frac{1}{81} - \\frac{1}{6561}$$
- **Step 3 — Multiply by $3$:**
  $$3 - \\frac{1}{27} - \\frac{1}{2187} = 3 - 0.037037 - 0.000457 = \\mathbf{2.962506}$$
- **Exact check:** $2.96250^3 \\approx 26.0001$. $\\checkmark$`,

  'mth101-t14': `

## Step-by-Step Worked Examples Bank: Mathematical Induction

### Example 1 — Sum of Squares Formula Proof
**Problem:** Prove by induction that $\\sum_{r=1}^n r^2 = \\dfrac{n(n+1)(2n+1)}{6}$ for all $n \\ge 1$.

**Step-by-Step Solution:**
- **Step 1 — Base Case ($n = 1$):** LHS $= 1^2 = 1$. RHS $= \\frac{1(2)(3)}{6} = 1$. Holds! $\\checkmark$
- **Step 2 — Inductive Hypothesis (IH):** Assume for some integer $k \\ge 1$ that:
  $$1^2 + 2^2 + \\dots + k^2 = \\frac{k(k+1)(2k+1)}{6}$$
- **Step 3 — Inductive Step ($n = k+1$):** Add $(k+1)^2$ to LHS and substitute IH:
  $$\\text{LHS}_{k+1} = \\frac{k(k+1)(2k+1)}{6} + (k+1)^2$$
  **Factor out $\\frac{k+1}{6}$ immediately (do NOT expand everything!):**
  $$= \\frac{k+1}{6}\\left[k(2k+1) + 6(k+1)\\right] = \\frac{k+1}{6}(2k^2 + 7k + 6)$$
  Factor the quadratic $2k^2 + 7k + 6 = (k+2)(2k+3)$:
  $$= \\frac{(k+1)(k+2)(2k+3)}{6} = \\frac{(k+1)[(k+1)+1][2(k+1)+1]}{6} = \\text{RHS}_{k+1}$$
- **Step 4 — Conclusion:** By PMI, the formula holds for all integers $n \\ge 1$. $\\square$

### Example 2 — Divisibility by 9 Proof
**Problem:** Prove $4^n + 15n - 1$ is divisible by $9$ for all integers $n \\ge 1$.

**Step-by-Step Solution:**
- **Step 1 — Base Case ($n = 1$):** $4^1 + 15(1) - 1 = 18 = 9(2)$. Divisible by $9$! $\\checkmark$
- **Step 2 — IH:** Assume $4^k + 15k - 1 = 9m$ ($m \\in \\mathbb{Z}$), so **$4^k = 9m - 15k + 1$**.
- **Step 3 — Inductive Step ($k + 1$):**
  $$4^{k+1} + 15(k+1) - 1 = 4(4^k) + 15k + 14$$
  Substitute $4^k = 9m - 15k + 1$:
  $$= 4(9m - 15k + 1) + 15k + 14 = 36m - 60k + 4 + 15k + 14 = 36m - 45k + 18 = \\mathbf{9(4m - 5k + 2)}$$
- **Step 4 — Conclusion:** Since $4m - 5k + 2 \\in \\mathbb{Z}$, $9 \\mid (4^{k+1} + 15(k+1) - 1)$. By PMI, true for all $n \\ge 1$. $\\square$`,

  'mth101-t15': `

## Step-by-Step Worked Examples Bank: Permutations & Combinations

### Example 1 — Forming 4-Digit Even Numbers Without Repetition
**Problem:** How many **4-digit even numbers** greater than $4000$ can be formed from digits $\\{1, 2, 3, 4, 5, 6\\}$ with **no repetition**?

**Step-by-Step Solution:**
- **Rule:** Whenever the **first** and **last** digits share a common pool (here **4** and **6** are BOTH $>3$ AND even!), **SPLIT into disjoint cases!**
- **Case 1 — Last digit is \`2\` (NOT $\\ge 4$, so zero conflict!):**
  - Last digit: $1$ choice (\`2\`).
  - First digit ($\\ge 4$): $3$ choices (\`4, 5, 6\`).
  - Middle 2 digits from remaining $4$ digits: $4 \\times 3 = 12$.
  - Subtotal $= 1 \\times 3 \\times 12 = 36$.
- **Case 2 — Last digit is \`4\` or \`6\` ($2$ choices):**
  - Last digit: $2$ choices (\`4\` or \`6\`).
  - First digit ($\\ge 4$, excluding the one already used at the end!): $2$ choices!
  - Middle 2 digits from remaining $4$ digits: $4 \\times 3 = 12$.
  - Subtotal $= 2 \\times 2 \\times 12 = 48$.
- **Step 3 — Sum disjoint cases:** $36 + 48 = \\mathbf{84}$ numbers!

### Example 2 — Committee With an Exclusion Pair
**Problem:** From $7$ men and $6$ women, choose a committee of $5$ containing $3$ men and $2$ women, given that Mr. Ade and Mrs. Ade **refuse to serve together**.

**Step-by-Step Solution:**
- **Step 1 — Total unrestricted committees (3M, 2W):**
  $$\\binom{7}{3}\\binom{6}{2} = 35 \\times 15 = 525$$
- **Step 2 — Count forbidden committees where BOTH Mr. & Mrs. Ade serve:**
  Fix both into the committee; choose remaining $2$ men from $6$ and $1$ woman from $5$:
  $$\\binom{6}{2}\\binom{5}{1} = 15 \\times 5 = 75$$
- **Step 3 — Subtract:** $525 - 75 = \\mathbf{450}$ valid committees!`,

  'mth101-t16': `

## Step-by-Step Worked Examples Bank: Sequences & Series

### Example 1 — Telescoping Partial-Fraction Sum
**Problem:** Evaluate $\\sum_{r=1}^{n} \\dfrac{1}{(2r - 1)(2r + 1)}$ and find its sum to infinity.

**Step-by-Step Solution:**
- **Step 1 — Resolve into partial fractions:**
  $$\\frac{1}{(2r - 1)(2r + 1)} = \\frac{1}{2}\\left(\\frac{1}{2r - 1} - \\frac{1}{2r + 1}\\right)$$
  *(Verify: $\\frac{(2r+1)-(2r-1)}{2(2r-1)(2r+1)} = \\frac{2}{2(2r-1)(2r+1)}$. $\\checkmark$)*
- **Step 2 — Write out the first 3 terms and last term to watch cancellation:**
  $$S_n = \\frac{1}{2}\\left[\\left(1 - \\cancel{\\frac{1}{3}}\\right) + \\left(\\cancel{\\frac{1}{3}} - \\cancel{\\frac{1}{5}}\\right) + \\dots + \\left(\\cancel{\\frac{1}{2n-1}} - \\frac{1}{2n+1}\\right)\\right]$$
- **Step 3 — Simplify survivors:**
  $$S_n = \\frac{1}{2}\\left(1 - \\frac{1}{2n + 1}\\right) = \\mathbf{\\frac{n}{2n + 1}}$$
- **Step 4 — Take limit as $n \\to \\infty$:** $\\frac{1}{2n+1} \\to 0 \\implies \\mathbf{S_\\infty = \\frac{1}{2}}$.

### Example 2 — Combined AP + GP Problem
**Problem:** Three distinct positive numbers $a, b, c$ are in AP, while $a, b, c+3$ are in GP. If $a + b + c = 18$, find $a, b, c$.

**Step-by-Step Solution:**
- **Step 1 — Use AP symmetry ($a = b - d,\\; c = b + d$):**
  Sum $= 3b = 18 \\implies \\mathbf{b = 6}$. So $a = 6 - d,\\; c = 6 + d$.
- **Step 2 — Apply GP condition ($b^2 = a(c + 3)$):**
  $$6^2 = (6 - d)(9 + d) \\implies 36 = 54 - 3d - d^2 \\implies d^2 + 3d - 18 = 0$$
- **Step 3 — Factor and reject non-positive case:**
  $$(d + 6)(d - 3) = 0 \\implies d = -6 \\text{ or } d = 3$$
  If $d = -6$, then $c = 6 + (-6) = 0$ (not positive — reject!). Keep $d = 3$.
- **Final Answer:** $\\mathbf{a = 3,\\; b = 6,\\; c = 9}$ (AP: $3, 6, 9$ with $d=3$; GP: $3, 6, 12$ with $r=2$! $\\checkmark$).`,

  'mth101-t17': `

## Step-by-Step Worked Examples Bank: Trigonometry

### Example 1 — Solving a Double-Angle Equation on $[0^\\circ, 360^\\circ]$
**Problem:** Solve $\\cos 2\\theta + 3\\cos\\theta + 2 = 0$ for $0^\\circ \\le \\theta \\le 360^\\circ$.

**Step-by-Step Solution:**
- **Step 1 — Replace $\\cos 2\\theta$ using the form matching $\\cos\\theta$:**
  $$\\cos 2\\theta = 2\\cos^2\\theta - 1$$
- **Step 2 — Substitute and simplify:**
  $$(2\\cos^2\\theta - 1) + 3\\cos\\theta + 2 = 0 \\implies 2\\cos^2\\theta + 3\\cos\\theta + 1 = 0$$
- **Step 3 — Factor as a quadratic in $\\cos\\theta$:**
  $$(2\\cos\\theta + 1)(\\cos\\theta + 1) = 0 \\implies \\cos\\theta = -\\frac{1}{2} \\text{ or } \\cos\\theta = -1$$
- **Step 4 — List ALL angles in $[0^\\circ, 360^\\circ]$:**
  - $\\cos\\theta = -\\frac{1}{2}$ (Q2 & Q3, ref $60^\\circ$): $\\mathbf{120^\\circ,\\; 240^\\circ}$
  - $\\cos\\theta = -1$: $\\mathbf{180^\\circ}$
- **Final Answer:** $\\mathbf{\\theta = 120^\\circ,\\; 180^\\circ,\\; 240^\\circ}$.

### Example 2 — Proving a Multi-Step Fraction Identity
**Problem:** Prove $\\dfrac{\\sin\\theta}{1 - \\cos\\theta} + \\dfrac{1 - \\cos\\theta}{\\sin\\theta} = 2\\csc\\theta$.

**Step-by-Step Solution:**
- **Step 1 — Combine LHS over the common denominator $\\sin\\theta(1 - \\cos\\theta)$:**
  $$\\text{LHS} = \\frac{\\sin^2\\theta + (1 - \\cos\\theta)^2}{\\sin\\theta(1 - \\cos\\theta)}$$
- **Step 2 — Expand $(1 - \\cos\\theta)^2 = 1 - 2\\cos\\theta + \\cos^2\\theta$:**
  $$= \\frac{(\\sin^2\\theta + \\cos^2\\theta) + 1 - 2\\cos\\theta}{\\sin\\theta(1 - \\cos\\theta)}$$
- **Step 3 — Replace $\\sin^2\\theta + \\cos^2\\theta = 1$ and factor out $2$:**
  $$= \\frac{2 - 2\\cos\\theta}{\\sin\\theta(1 - \\cos\\theta)} = \\frac{2(1 - \\cos\\theta)}{\\sin\\theta(1 - \\cos\\theta)} = \\frac{2}{\\sin\\theta} = \\mathbf{2\\csc\\theta} \\quad \\square$$`,

  'mth101-t18': `

## Step-by-Step Worked Examples Bank: Complex Numbers

### Example 1 — Evaluating a High Power Using De Moivre's Theorem
**Problem:** Express $(1 + i\\sqrt{3})^8$ in the form $a + bi$.

**Step-by-Step Solution:**
- **Step 1 — Modulus $r$:** $r = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{4} = 2$.
- **Step 2 — Principal argument $\\theta$ (both parts positive $\\implies$ Q1!):**
  $$\\tan\\theta = \\frac{\\sqrt{3}}{1} = \\sqrt{3} \\implies \\theta = \\frac{\\pi}{3}$$
- **Step 3 — Apply De Moivre: $[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$:**
  $$(1+i\\sqrt{3})^8 = 2^8\\left(\\cos\\frac{8\\pi}{3} + i\\sin\\frac{8\\pi}{3}\\right)$$
- **Step 4 — Reduce $\\frac{8\\pi}{3}$ by subtracting $2\\pi = \\frac{6\\pi}{3}$:**
  $$\\frac{8\\pi}{3} - 2\\pi = \\frac{2\\pi}{3} \\quad (120^\\circ, \\text{ Q2!})$$
- **Step 5 — Plug exact trig values ($\\cos\\frac{2\\pi}{3}=-\\frac{1}{2},\\; \\sin\\frac{2\\pi}{3}=\\frac{\\sqrt{3}}{2}$):**
  $$= 256\\left(-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = \\mathbf{-128 + 128\\sqrt{3}\\,i}$$

### Example 2 — Finding the Cartesian Equation of a Complex Locus
**Problem:** Find the Cartesian equation of the locus $|z - 2 + i| = 2|z + 1|$.

**Step-by-Step Solution:**
- **Step 1 — Substitute $z = x + yi$ and group real & imaginary parts:**
  $$|(x - 2) + (y + 1)i| = 2|(x + 1) + yi|$$
- **Step 2 — Square both sides to remove square roots:**
  $$(x - 2)^2 + (y + 1)^2 = 4[(x + 1)^2 + y^2]$$
- **Step 3 — Expand and simplify:**
  $$x^2 - 4x + 4 + y^2 + 2y + 1 = 4x^2 + 8x + 4 + 4y^2$$
  $$3x^2 + 3y^2 + 12x - 2y - 1 = 0$$
- **Step 4 — Divide by $3$ and note it is a **circle**:** $\\mathbf{x^2 + y^2 + 4x - \\frac{2}{3}y - \\frac{1}{3} = 0}$.`,

  'mth101-t19': `

## Step-by-Step Worked Examples Bank: Matrices & Determinants

### Example 1 — Full $3 \\times 3$ Matrix Inverse (Verified!)
**Problem:** Find $A^{-1}$ for $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{pmatrix}$ and verify $AA^{-1} = I$.

**Step-by-Step Solution:**
- **Step 1 — Compute $\\det(A)$ along row 1:**
  $$\\det(A) = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = \\mathbf{1}$$
  *(Since $\\det(A) = 1 \\ne 0$, $A^{-1}$ exists and has exact integer entries!)*
- **Step 2 — Compute the Cofactor Matrix $C$ using sign checkerboard $\\begin{pmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{pmatrix}$:**
  - Row 1: $C_{11} = +(0-24) = -24$, $C_{12} = -(0-20) = 20$, $C_{13} = +(0-5) = -5$.
  - Row 2: $C_{21} = -(0-18) = 18$, $C_{22} = +(0-15) = -15$, $C_{23} = -(6-10) = 4$.
  - Row 3: $C_{31} = +(8-3) = 5$, $C_{32} = -(4-0) = -4$, $C_{33} = +(1-0) = 1$.
- **Step 3 — TRANSPOSE $C$ to get $\\operatorname{adj}(A) = C^T$ (DO NOT skip this!):**
  $$A^{-1} = \\frac{1}{1}C^T = \\mathbf{\\begin{pmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{pmatrix}}$$
- **Step 4 — Check row 1 of $AA^{-1}$:**
  - $(1)(-24)+(2)(20)+(3)(-5) = -24+40-15 = 1\\;\\checkmark$
  - $(1)(18)+(2)(-15)+(3)(4) = 18-30+12 = 0\\;\\checkmark$
  - $(1)(5)+(2)(-4)+(3)(1) = 5-8+3 = 0\\;\\checkmark$

### Example 2 — Solving a $3 \\times 3$ Linear System Using Cramer's Rule
**Problem:** Solve $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.

**Step-by-Step Solution:**
- **Step 1 — Main determinant $D$:**
  $$D = \\begin{vmatrix}1&1&1\\\\2&-1&1\\\\1&2&-1\\end{vmatrix} = 1(1-2) - 1(-2-1) + 1(4+1) = -1 + 3 + 5 = \\mathbf{7}$$
- **Step 2 — $D_x$ (replace col 1 with $[6, 3, 2]^T$):**
  $$D_x = \\begin{vmatrix}6&1&1\\\\3&-1&1\\\\2&2&-1\\end{vmatrix} = 6(1-2) - 1(-3-2) + 1(6+2) = -6 + 5 + 8 = 7 \\implies \\mathbf{x = \\frac{7}{7} = 1}$$
- **Step 3 — $D_y$ (replace col 2 with $[6, 3, 2]^T$):**
  $$D_y = \\begin{vmatrix}1&6&1\\\\2&3&1\\\\1&2&-1\\end{vmatrix} = 1(-3-2) - 6(-2-1) + 1(4-3) = -5 + 18 + 1 = 14 \\implies \\mathbf{y = \\frac{14}{7} = 2}$$
- **Step 4 — Back-substitute into Eq. 1 for $z$:** $1 + 2 + z = 6 \\implies \\mathbf{z = 3}$.
- **Verification:** Eq. 2: $2-2+3=3\\;\\checkmark$; Eq. 3: $1+4-3=2\\;\\checkmark$.`,
};
