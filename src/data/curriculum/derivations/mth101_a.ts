export const MTH101_DERIVATIONS_A: Record<string, string> = {
  'mth101-t01': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Set Theory Works (Deep Conceptual Explanation)
A **set** is a well-defined collection of distinct objects called **elements**. "Well-defined" means that for any candidate object $x$, there is an unambiguous yes/no test deciding whether $x \\in A$ or $x \\notin A$. Order does not matter ($\\{1,2\\}=\\{2,1\\}$) and repetition adds no new element ($\\{1,1,2\\}=\\{1,2\\}$).

When counting elements in overlapping groups, simply adding $n(A) + n(B)$ double-counts every element in the overlap $A \\cap B$. That single insight powers the **Principle of Inclusion–Exclusion (PIE)** and makes Venn diagrams foolproof in OAU CBT exams.

- **Key edge cases & traps**:
  - The empty set $\\emptyset$ is a subset of *every* set ($\\emptyset \\subseteq A$), and $\\emptyset \\neq \\{\\emptyset\\}$ because $\\{\\emptyset\\}$ has 1 element whereas $\\emptyset$ has 0.
  - $A \\subseteq B$ compares two sets; $x \\in B$ compares an element with a set. Confusing $\\in$ and $\\subseteq$ is the #1 theory-question trap.
  - In De Morgan's Laws, complementing flips **both** the set symbols *and* the connective: union becomes intersection and vice versa.

### 2. First-Principles Derivations

#### A. Inclusion–Exclusion for Two Sets
Partition $A \\cup B$ into three **pairwise disjoint** regions:
$$A \\cup B = (A \\setminus B) \\;\\dot{\\cup}\\; (A \\cap B) \\;\\dot{\\cup}\\; (B \\setminus A)$$
Because disjoint parts add cleanly:
$$n(A \\cup B) = n(A \\setminus B) + n(A \\cap B) + n(B \\setminus A)$$
Similarly, $A$ splits disjointly into $(A \\setminus B)$ and $(A \\cap B)$, so $n(A \\setminus B) = n(A) - n(A \\cap B)$. Likewise $n(B \\setminus A) = n(B) - n(A \\cap B)$. Substituting both into the union equation:
$$n(A \\cup B) = \\bigl(n(A) - n(A \\cap B)\\bigr) + n(A \\cap B) + \\bigl(n(B) - n(A \\cap B)\\bigr) = n(A) + n(B) - n(A \\cap B)$$

#### B. Inclusion–Exclusion for Three Sets
Write $A \\cup B \\cup C = (A \\cup B) \\cup C$ and apply the two-set formula:
$$n(A \\cup B \\cup C) = n(A \\cup B) + n(C) - n((A \\cup B) \\cap C)$$
By the distributive law, $(A \\cup B) \\cap C = (A \\cap C) \\cup (B \\cap C)$. Apply the two-set formula to that intersection term:
$$n((A \\cup B) \\cap C) = n(A \\cap C) + n(B \\cap C) - n(A \\cap B \\cap C)$$
Substitute both back:
$$n(A \\cup B \\cup C) = \\bigl(n(A) + n(B) - n(A \\cap B)\\bigr) + n(C) - \\bigl(n(A \\cap C) + n(B \\cap C) - n(A \\cap B \\cap C)\\bigr)$$
Distribute the minus sign carefully:
$$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)$$

#### C. Why $n(\\mathcal{P}(A)) = 2^n$
Let $n(A) = n$. To construct any subset $S \\subseteq A$, visit each of the $n$ elements in turn and make one independent binary choice: **include** it or **exclude** it (2 choices per element). By the multiplication principle:
$$n(\\mathcal{P}(A)) = \\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{n \\text{ times}} = 2^n$$
The number of **proper** subsets excludes $A$ itself, giving $2^n - 1$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: In a survey of 120 OAU Part 1 students, 70 study MTH 101 ($M$), 60 study PHY 101 ($P$), 50 study CHM 101 ($C$), 30 study $M \\cap P$, 25 study $M \\cap C$, 20 study $P \\cap C$, and 10 study neither of the three.
(a) Find how many study all three courses.
(b) Find how many study **exactly two** courses.

**Step 1 — List given data clearly**:
- Universal set $n(U) = 120$, neither $n((M \\cup P \\cup C)') = 10$
- $n(M) = 70$, $n(P) = 60$, $n(C) = 50$
- $n(M \\cap P) = 30$, $n(M \\cap C) = 25$, $n(P \\cap C) = 20$
- Let $x = n(M \\cap P \\cap C)$.

**Step 2 — Find the union $n(M \\cup P \\cup C)$**:
Since every student is either in the union or in its complement:
$$n(M \\cup P \\cup C) = n(U) - n((M \\cup P \\cup C)') = 120 - 10 = 110$$

**Step 3 — Apply three-set PIE to solve for $x$**:
$$110 = 70 + 60 + 50 - 30 - 25 - 20 + x$$
Sum the positive terms: $70 + 60 + 50 = 180$.
Sum the subtracted terms: $30 + 25 + 20 = 75$.
$$110 = 180 - 75 + x = 105 + x$$
Subtract $105$ from both sides:
$$x = 110 - 105 = 5$$

**Step 4 — Find "exactly two" (remove triple-overlap $x$ from each pair)**:
- $M$ and $P$ only: $n(M \\cap P) - x = 30 - 5 = 25$
- $M$ and $C$ only: $n(M \\cap C) - x = 25 - 5 = 20$
- $P$ and $C$ only: $n(P \\cap C) - x = 20 - 5 = 15$
- Total studying **exactly two** $= 25 + 20 + 15 = 60$.

**Step 5 — Sanity check (add all 8 disjoint Venn regions)**:
- Only $M$: $70 - 25 - 20 - 5 = 20$
- Only $P$: $60 - 25 - 15 - 5 = 15$
- Only $C$: $50 - 20 - 15 - 5 = 10$
- Sum: $(20 + 15 + 10) + (25 + 20 + 15) + 5 + 10 = 45 + 60 + 5 + 10 = 120 = n(U)$ ✓

**Common Mistake**: Adding $30 + 25 + 20 = 75$ for "exactly two" forgets that the 5 students taking all three are counted **three times** inside those pairs ($75 - 3(5) = 60$).
`,

  'mth101-t02': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Real Number System Is Layered (Deep Conceptual Explanation)
Each expansion of the number system fixes an equation that the previous system could not solve:
- $\\mathbb{N} = \\{1,2,3,\\ldots\\}$ cannot solve $x + 5 = 2 \\implies$ introduce $\\mathbb{Z}$.
- $\\mathbb{Z}$ cannot solve $2x = 3 \\implies$ introduce $\\mathbb{Q} = \\{p/q : p,q \\in \\mathbb{Z},\\; q \\neq 0\\}$.
- $\\mathbb{Q}$ cannot solve $x^2 = 2 \\implies$ introduce irrationals $\\mathbb{I}$, giving $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$.
- $\\mathbb{R}$ cannot solve $x^2 + 1 = 0 \\implies$ introduce $\\mathbb{C}$ (covered in Complex Numbers).

A crucial structural fact: **every** rational number has either a terminating decimal or a non-terminating *repeating* decimal, because long division by $q$ has only $q$ possible remainders ($0, 1, \\ldots, q-1$), so by the Pigeonhole Principle a remainder must eventually repeat. Conversely, every repeating decimal is rational.

- **Key edge cases & traps**:
  - Division by $0$ is **undefined** (not $\\infty$): if $0 \\cdot k = 5$, no real number $k$ exists.
  - $0/0$ is **indeterminate**: any $k$ satisfies $0 \\cdot k = 0$.
  - For $x < 0$, $\\sqrt{x^2} = |x| = -x$, **not** $x$.

### 2. First-Principles Derivations

#### A. Proof by Contradiction that $\\sqrt{2}$ Is Irrational
Suppose for contradiction that $\\sqrt{2} \\in \\mathbb{Q}$. Then we can write $\\sqrt{2} = \\frac{p}{q}$ in **lowest terms**, where $p, q \\in \\mathbb{Z}$, $q \\neq 0$, and $\\gcd(p, q) = 1$.
1. Square both sides:
   $$2 = \\frac{p^2}{q^2} \\implies p^2 = 2q^2$$
2. Therefore $p^2$ is even. Since the square of an odd integer $(2k+1)^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$ is always odd, $p$ itself must be even.
3. Write $p = 2m$ for some $m \\in \\mathbb{Z}$, and substitute back:
   $$(2m)^2 = 2q^2 \\implies 4m^2 = 2q^2 \\implies q^2 = 2m^2$$
4. Thus $q^2$ is even, which forces $q$ to be even as well.
5. Both $p$ and $q$ are divisible by $2$, contradicting $\\gcd(p,q) = 1$. Hence $\\sqrt{2} \\notin \\mathbb{Q}$. $\\blacksquare$

#### B. Converting Any Repeating Decimal to a Rational Fraction
Suppose $x = 0.a_1\\ldots a_r \\overline{b_1\\ldots b_k}$ has $r$ non-repeating digits followed by a repeating block of length $k$.
1. Multiply by $10^r$ to align the decimal point right before the repeating block: $10^r x = N.\\overline{B}$.
2. Multiply by $10^{r+k}$ to shift one full repeating block past the decimal point: $10^{r+k} x = NB.\\overline{B}$.
3. Subtract (1) from (2) so the infinite repeating tails cancel identically:
   $$(10^{r+k} - 10^r)x = NB - N \\implies x = \\frac{NB - N}{10^r(10^k - 1)}$$

#### C. Triangle Inequality Derivation
For any $a, b \\in \\mathbb{R}$, note $-|a| \\le a \\le |a|$ and $-|b| \\le b \\le |b|$. Add these inequalities:
$$-(|a| + |b|) \\le a + b \\le |a| + |b|$$
By the fundamental absolute value equivalence ($-M \\le u \\le M \\iff |u| \\le M$):
$$|a + b| \\le |a| + |b|$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Express $x = 0.2\\overline{36}$ as a fraction in lowest terms, and verify your result.

**Step 1 — Identify non-repeating and repeating lengths**:
- Non-repeating digits after decimal: $2$ ($r = 1$).
- Repeating block: $36$ ($k = 2$).

**Step 2 — Shift to align the repeating tail**:
- Multiply $x = 0.2363636\\ldots$ by $10^1 = 10$:
  $$10x = 2.363636\\ldots \\quad (1)$$
- Multiply $x$ by $10^{1+2} = 1000$:
  $$1000x = 236.363636\\ldots \\quad (2)$$

**Step 3 — Subtract equation (1) from equation (2)**:
$$1000x - 10x = 236.363636\\ldots - 2.363636\\ldots$$
$$990x = 234$$

**Step 4 — Solve and reduce to lowest terms**:
$$x = \\frac{234}{990}$$
Divide numerator and denominator by $9$ (digit sums: $2+3+4=9$, $9+9+0=18$):
$$\\frac{234 \\div 9}{990 \\div 9} = \\frac{26}{110}$$
Divide both by $2$:
$$x = \\frac{13}{55}$$
Check $\\gcd(13, 55)$: $13$ is prime and $55 = 5 \\times 11$ is not divisible by $13$, so $\\frac{13}{55}$ is fully reduced.

**Step 5 — Sanity check by division**:
$13 \\div 55 = 0.2363636\\ldots = 0.2\\overline{36}$ ✓

**Common Mistake**: Writing $99x = 234$ (using $1000 - 10$ carelessly as $99$ instead of $990$) or forgetting to subtract the non-repeating part $2$ from $236$.
`,

  'mth101-t03': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Factorisation & Identities Matter (Deep Conceptual Explanation)
An **algebraic identity** is an equation true for *every* permissible value of its variables (unlike a conditional equation, true only for specific roots). Factorising turns a **sum** into a **product**, which unlocks:
1. Cancelling common factors in rational fractions (with domain restrictions kept!).
2. Solving equations via the **Zero-Product Property**: $AB = 0 \\iff A = 0 \\text{ or } B = 0$.
3. Simplifying limits and derivatives later in MTH 103.

- **Key edge cases & traps**:
  - $(a + b)^2 \\neq a^2 + b^2$! Always keep the cross-term $2ab$ (Freshman's Dream error).
  - $\\frac{x^2 - 9}{x - 3} = x + 3$ holds only for $x \\neq 3$.
  - $a^2 + b^2$ does **not** factor over $\\mathbb{R}$ (only over $\\mathbb{C}$ as $(a + ib)(a - ib)$).

### 2. First-Principles Derivations (by Direct Expansion)

#### A. Difference of Two Squares
Expand $(a - b)(a + b)$ using the distributive law:
$$(a - b)(a + b) = a(a + b) - b(a + b) = a^2 + ab - ba - b^2$$
Since multiplication is commutative ($ab = ba$), the middle terms cancel:
$$a^2 - b^2 = (a - b)(a + b)$$

#### B. Sum and Difference of Two Cubes
Test the candidate $(a + b)(a^2 - ab + b^2)$ by distributing every term:
$$a(a^2 - ab + b^2) + b(a^2 - ab + b^2) = a^3 - a^2b + ab^2 + a^2b - ab^2 + b^3$$
Cancel $-a^2b + a^2b = 0$ and $+ab^2 - ab^2 = 0$:
$$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$
Replace $b$ by $-b$ to derive the difference of cubes immediately:
$$a^3 + (-b)^3 = (a - b)(a^2 - a(-b) + (-b)^2) \\implies a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$
Memory aid (**SOAP**): **S**ame sign, **O**pposite sign, **A**lways **P**ositive.

#### C. Cube of a Binomial
$$(a + b)^3 = (a + b)(a + b)^2 = (a + b)(a^2 + 2ab + b^2)$$
$$= a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Simplify completely and state all restricted values of $x$:
$$E = \\frac{8x^3 - 27}{4x^2 - 9} \\div \\frac{4x^2 + 6x + 9}{2x + 3}$$

**Step 1 — Convert division to multiplication by the reciprocal**:
$$E = \\frac{8x^3 - 27}{4x^2 - 9} \\times \\frac{2x + 3}{4x^2 + 6x + 9}$$

**Step 2 — Factor every polynomial using derived identities**:
- $8x^3 - 27 = (2x)^3 - 3^3$: difference of cubes with $a = 2x, b = 3$:
  $$8x^3 - 27 = (2x - 3)\\big((2x)^2 + (2x)(3) + 3^2\\big) = (2x - 3)(4x^2 + 6x + 9)$$
- $4x^2 - 9 = (2x)^2 - 3^2$: difference of squares:
  $$4x^2 - 9 = (2x - 3)(2x + 3)$$
- $4x^2 + 6x + 9$: check discriminant $\\Delta = 6^2 - 4(4)(9) = 36 - 144 = -108 < 0$, so it is **irreducible over $\\mathbb{R}$** and never zero.

**Step 3 — Identify domain restrictions *before* cancelling**:
Zeroes of original denominators: $4x^2 - 9 = 0 \\implies x = \\pm \\frac{3}{2}$, and $2x + 3 = 0 \\implies x = -\\frac{3}{2}$. (The quadratic $4x^2 + 6x + 9$ has no real roots.)
So $x \\neq \\pm \\frac{3}{2}$.

**Step 4 — Substitute factors and cancel identical terms**:
$$E = \\frac{\\cancel{(2x - 3)}\\,\\cancel{(4x^2 + 6x + 9)}}{\\cancel{(2x - 3)}\\,\\cancel{(2x + 3)}} \\times \\frac{\\cancel{(2x + 3)}}{\\cancel{(4x^2 + 6x + 9)}} = 1 \\quad \\left(x \\neq \\pm \\frac{3}{2}\\right)$$

**Step 5 — Numerical sanity check at $x = 1$**:
- $8(1)^3 - 27 = -19$; $4(1)^2 - 9 = -5 \\implies \\frac{-19}{-5} = \\frac{19}{5}$.
- $4(1)^2 + 6(1) + 9 = 19$; $2(1) + 3 = 5 \\implies \\frac{19}{5}$.
- $\\frac{19}{5} \\div \\frac{19}{5} = 1$ ✓

**Common Mistake**: Writing $8x^3 - 27 = (2x - 3)(4x^2 + 12x + 9)$ by mistakenly doubling the middle term like a perfect-square trinomial. The middle term in cubes is $+ab = +6x$, **not** $+2ab$.
`,

  'mth101-t04': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Indices & Logarithms Are Exact Inverses (Deep Conceptual Explanation)
Exponentiation asks: *"If I multiply $a$ by itself $x$ times, what do I get?"* ($a^x = N$).
A logarithm flips the question: *"What power must I raise base $a$ to in order to get $N$?"* ($x = \\log_a N$).

Therefore, the single defining equivalence is:
$$\\log_a N = x \\iff a^x = N \\qquad (a > 0,\\; a \\neq 1,\\; N > 0)$$
Notice the three **domain restrictions**: base $a > 0$ (avoids imaginary values like $(-1)^{1/2}$), $a \\neq 1$ (since $1^x = 1$ for all $x$ is not invertible), and argument $N > 0$ (since $a^x$ is strictly positive for all real $x$).

- **Key edge cases & traps**:
  - $\\log_a(M + N) \\neq \\log_a M + \\log_a N$! Logs convert *multiplication* into addition, never addition into addition.
  - $\\log_a(M^k) = k\\log_a M$, which is **completely different** from $(\\log_a M)^k$.
  - When solving log equations, always plug candidate roots back into the *original* equation to reject extraneous roots that make any log argument $\\le 0$.

### 2. First-Principles Derivations

#### A. Why $a^0 = 1$ and $a^{-n} = 1/a^n$ (for $a \\neq 0$)
From the quotient law $a^m / a^n = a^{m-n}$ (true for $m > n$ by cancelling $n$ factors of $a$):
- Set $m = n$: $a^{n-n} = a^0 = \\frac{a^n}{a^n} = 1$.
- Set $m = 0$: $a^{0-n} = a^{-n} = \\frac{a^0}{a^n} = \\frac{1}{a^n}$.

#### B. Product, Quotient, and Power Laws of Logarithms
Let $u = \\log_a M$ and $v = \\log_a N$. By definition, $M = a^u$ and $N = a^v$.
1. **Product**: $MN = a^u \\cdot a^v = a^{u+v}$. Convert back to log form:
   $$\\log_a(MN) = u + v = \\log_a M + \\log_a N$$
2. **Quotient**: $\\frac{M}{N} = \\frac{a^u}{a^v} = a^{u-v}$. Convert back to log form:
   $$\\log_a\\!\\left(\\frac{M}{N}\\right) = u - v = \\log_a M - \\log_a N$$
3. **Power**: $M^k = (a^u)^k = a^{ku}$. Convert back to log form:
   $$\\log_a(M^k) = ku = k\\log_a M$$

#### C. Change-of-Base Formula
Let $x = \\log_a N$, so $a^x = N$. Take $\\log_b$ of both sides (any valid base $b > 0, b \\neq 1$):
$$\\log_b(a^x) = \\log_b N \\implies x\\log_b a = \\log_b N \\implies x = \\frac{\\log_b N}{\\log_b a}$$
Special reciprocal corollary (set $b = N$): $\\log_a N = \\frac{1}{\\log_N a}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Solve for $x \\in \\mathbb{R}$:
$$\\log_2(x - 1) + \\log_2(x + 2) = 2$$

**Step 1 — State domain restrictions before manipulating**:
- $x - 1 > 0 \\implies x > 1$
- $x + 2 > 0 \\implies x > -2$
Combined domain: **$x > 1$**. Any root $\\le 1$ must be rejected.

**Step 2 — Combine logarithms on the LHS using the product law**:
$$\\log_2\\big((x - 1)(x + 2)\\big) = 2$$

**Step 3 — Convert from logarithmic form to exponential form**:
$$(x - 1)(x + 2) = 2^2 = 4$$

**Step 4 — Expand and solve the quadratic**:
$$x^2 + 2x - x - 2 = 4$$
$$x^2 + x - 2 - 4 = 0 \\implies x^2 + x - 6 = 0$$
Factor (need two numbers with product $-6$ and sum $+1$: $+3$ and $-2$):
$$(x + 3)(x - 2) = 0 \\implies x = -3 \\quad \\text{or} \\quad x = 2$$

**Step 5 — Filter against domain restrictions**:
- Test $x = -3$: $\\log_2(-4)$ is **undefined** $\\implies$ **reject**.
- Test $x = 2$: $\\log_2(2-1) + \\log_2(2+2) = \\log_2(1) + \\log_2(4) = 0 + 2 = 2$ ✓

**Final Answer**: $x = 2$.

**Common Mistake**: Submitting both $x = -3$ and $x = 2$ because the combined equation $(x-1)(x+2)=4$ accepts $x=-3$ (since $(-4)(-1) = +4 > 0$), even though the *original* separate logs are undefined at $x = -3$.
`,

  'mth101-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Surds Must Be Simplified & Rationalised (Deep Conceptual Explanation)
A **surd** is an irrational root of a rational number, such as $\\sqrt{2}$ or $\\sqrt[3]{5}$ (whereas $\\sqrt{4} = 2$ is *not* a surd). Keeping surds exact avoids premature rounding errors in algebra, physics, and engineering.

**Rationalising a denominator** multiplies numerator and denominator by a clever form of $1$ so the denominator becomes rational. Historically this made hand division possible; today it puts answers into unique canonical form so CBT options match immediately.

- **Key edge cases & traps**:
  - $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$! (Test: $\\sqrt{9 + 16} = 5$, whereas $3 + 4 = 7$.)
  - $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$ holds for non-negative real $a, b$ (it **fails** when both are negative: $\\sqrt{-1}\\sqrt{-1} = i^2 = -1 \\neq \\sqrt{(-1)(-1)} = +1$).
  - When equating rational and irrational parts: $a + b\\sqrt{k} = c + d\\sqrt{k}$ implies $a = c$ and $b = d$ **only if** $a, b, c, d \\in \\mathbb{Q}$ and $\\sqrt{k} \\notin \\mathbb{Q}$.

### 2. First-Principles Derivations

#### A. Conjugate Rationalisation Rule
For any denominator $p\\sqrt{a} + q\\sqrt{b}$, choose its **conjugate** $p\\sqrt{a} - q\\sqrt{b}$. Multiply top and bottom by it and apply difference of squares:
$$(p\\sqrt{a} + q\\sqrt{b})(p\\sqrt{a} - q\\sqrt{b}) = (p\\sqrt{a})^2 - (q\\sqrt{b})^2 = p^2 a - q^2 b$$
Every square root in the denominator vanishes because $(\\sqrt{a})^2 = a$ and $(\\sqrt{b})^2 = b$ are rational, and the cross-terms $-pq\\sqrt{ab} + pq\\sqrt{ab} = 0$ cancel identically.

#### B. Denesting $\\sqrt{A \\pm 2\\sqrt{B}}$
Suppose $\\sqrt{A + 2\\sqrt{B}} = \\sqrt{x} + \\sqrt{y}$ with $x, y > 0$. Square both sides:
$$A + 2\\sqrt{B} = x + y + 2\\sqrt{xy}$$
Equating rational and irrational parts yields a sum-and-product system:
$$x + y = A, \\qquad xy = B$$
Thus $x$ and $y$ are the roots of $t^2 - At + B = 0$. For the minus sign, enforce $x \\ge y$ so $\\sqrt{A - 2\\sqrt{B}} = \\sqrt{x} - \\sqrt{y} \\ge 0$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Rationalise and simplify $\\dfrac{3 + 2\\sqrt{5}}{4 - \\sqrt{5}}$. (b) Simplify $\\sqrt{14 - 6\\sqrt{5}}$.

#### Part (a)
**Step 1 — Identify the conjugate of the denominator**:
Denominator is $4 - \\sqrt{5}$, so its conjugate is $4 + \\sqrt{5}$.

**Step 2 — Multiply numerator and denominator by $(4 + \\sqrt{5})$**:
$$\\frac{3 + 2\\sqrt{5}}{4 - \\sqrt{5}} \\cdot \\frac{4 + \\sqrt{5}}{4 + \\sqrt{5}}$$

**Step 3 — Expand the numerator (FOIL, keeping every term)**:
$$3(4) + 3(\\sqrt{5}) + 2\\sqrt{5}(4) + 2\\sqrt{5}(\\sqrt{5}) = 12 + 3\\sqrt{5} + 8\\sqrt{5} + 2(5)$$
Combine like terms:
$$12 + 10 + (3 + 8)\\sqrt{5} = 22 + 11\\sqrt{5}$$

**Step 4 — Expand the denominator**:
$$4^2 - (\\sqrt{5})^2 = 16 - 5 = 11$$

**Step 5 — Divide every term in the numerator by $11$**:
$$\\frac{22 + 11\\sqrt{5}}{11} = \\frac{22}{11} + \\frac{11\\sqrt{5}}{11} = 2 + \\sqrt{5}$$

**Sanity check**: Multiply back: $(2 + \\sqrt{5})(4 - \\sqrt{5}) = 8 - 2\\sqrt{5} + 4\\sqrt{5} - 5 = 3 + 2\\sqrt{5}$ ✓

#### Part (b)
**Step 1 — Rewrite $6\\sqrt{5}$ as $2\\sqrt{B}$**:
$$6\\sqrt{5} = 2 \\cdot 3\\sqrt{5} = 2\\sqrt{9 \\times 5} = 2\\sqrt{45}$$
So we seek $x, y$ with $x + y = 14$ and $xy = 45$.

**Step 2 — Find the pair $(x, y)$**:
Factor pairs of $45$: $(1,45)$, $(3,15)$, $(5,9)$. Check $9 + 5 = 14$ ✓. Choose $x = 9 > y = 5$.

**Step 3 — Write the positive square root**:
$$\\sqrt{14 - 6\\sqrt{5}} = \\sqrt{9} - \\sqrt{5} = 3 - \\sqrt{5}$$

**Sanity check**: Since $3 = \\sqrt{9} > \\sqrt{5}$, $3 - \\sqrt{5} > 0$, and $(3 - \\sqrt{5})^2 = 9 - 6\\sqrt{5} + 5 = 14 - 6\\sqrt{5}$ ✓

**Common Mistake**: Writing $\\sqrt{5} - 3$ in part (b). The principal square root symbol $\\sqrt{\\cdot}$ always denotes the **non-negative** root!
`,

  'mth101-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Equivalent Transformations Solve Equations (Deep Conceptual Explanation)
Solving an equation means finding *all* values in the domain that make both sides equal. Valid moves **preserve the solution set**: adding/subtracting the same expression on both sides, or multiplying/dividing by a **non-zero** expression.

Operations that are *not* strictly reversible — such as multiplying by an expression containing $x$, or squaring both sides — can introduce **extraneous roots** (or lose roots if you divide by an expression containing $x$).

- **Key edge cases & traps**:
  - **Never** divide both sides by $x$ (or $(x-2)$) when solving $x(x-2) = 0$; doing so silently drops $x = 0$. Factor instead.
  - When solving fractional equations, immediately list values that make any denominator $0$.
  - When solving radical equations like $\\sqrt{f(x)} = g(x)$, you must enforce $g(x) \\ge 0$ and verify every candidate root in the *original* equation.

### 2. First-Principles Derivations

#### A. Linear System — Condition for Unique, Infinite, or No Solution
Consider:
$$a_1 x + b_1 y = c_1 \\quad (1), \\qquad a_2 x + b_2 y = c_2 \\quad (2)$$
Multiply $(1)$ by $b_2$ and $(2)$ by $b_1$:
$$a_1 b_2 x + b_1 b_2 y = c_1 b_2, \\qquad a_2 b_1 x + b_1 b_2 y = c_2 b_1$$
Subtract to eliminate $y$:
$$(a_1 b_2 - a_2 b_1)x = c_1 b_2 - c_2 b_1$$
Define the determinant $D = a_1 b_2 - a_2 b_1$:
- If $D \\neq 0$: **unique** solution $x = \\frac{c_1 b_2 - c_2 b_1}{D}$ and (by analogous elimination) $y = \\frac{a_1 c_2 - a_2 c_1}{D}$ (Cramer's Rule!).
- If $D = 0$ and $\\frac{c_1}{c_2} = \\frac{a_1}{a_2} = \\frac{b_1}{b_2}$: equations are multiples of each other $\\implies$ **infinitely many** solutions (coincident lines).
- If $D = 0$ otherwise: $0 = \\text{non-zero} \\implies$ **no solution** (parallel lines).

#### B. Why Squaring Creates Extraneous Roots
Consider $A = B$. Squaring gives $A^2 = B^2 \\iff A^2 - B^2 = 0 \\iff (A - B)(A + B) = 0$.
Thus $A^2 = B^2$ solves **both** $A = B$ *and* $A = -B$. Any solution belonging only to $A = -B$ is extraneous to the original equation.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Solve the radical equation:
$$\\sqrt{2x + 5} = x + 1$$

**Step 1 — Write down domain and sign requirements**:
- Inside the square root: $2x + 5 \\ge 0 \\implies x \\ge -2.5$.
- RHS equals a principal (non-negative) square root: $x + 1 \\ge 0 \\implies x \\ge -1$.
Combined requirement: **$x \\ge -1$**.

**Step 2 — Square both sides to remove the radical**:
$$(\\sqrt{2x + 5})^2 = (x + 1)^2$$
$$2x + 5 = x^2 + 2x + 1$$

**Step 3 — Rearrange to standard quadratic form**:
Subtract $2x$ and $5$ from both sides:
$$0 = x^2 + 2x - 2x + 1 - 5 \\implies x^2 - 4 = 0$$

**Step 4 — Factor completely**:
$$(x - 2)(x + 2) = 0 \\implies x = 2 \\quad \\text{or} \\quad x = -2$$

**Step 5 — Check both candidates in the *original* equation**:
- $x = 2$: LHS $= \\sqrt{2(2) + 5} = \\sqrt{9} = 3$; RHS $= 2 + 1 = 3$. **Match** ($3 = 3$) ✓
- $x = -2$: LHS $= \\sqrt{2(-2) + 5} = \\sqrt{1} = +1$; RHS $= -2 + 1 = -1$. **Contradiction** ($1 \\neq -1$) $\\implies$ **reject $x = -2$**.

**Final Answer**: $x = 2$.

**Common Mistake**: Checking $-2$ by plugging into the *squared* equation $(2(-2)+5 = (-1)^2 \\implies 1 = 1)$ instead of the *original* unsquared equation.
`,

  'mth101-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Multiplying by a Negative Reverses Inequalities (Deep Conceptual Explanation)
On the real number line, $a < b$ means $a$ lies to the **left** of $b$, equivalently $b - a > 0$.
When you multiply by $c < 0$, the sign of $c(b - a) = cb - ca$ becomes **negative**, so $cb < ca$, i.e. $ca > cb$. Reflection across $0$ reverses left and right!

When solving rational or polynomial inequalities, **never cross-multiply by an unknown expression** like $(x - 3)$ because its sign depends on $x$. Instead, bring everything to one side so the RHS is $0$, factor completely, and test the sign of each factor on a **sign chart**.

- **Key edge cases & traps**:
  - Critical points where the **denominator** is $0$ are *always* excluded (open circle / parenthesis), even if the inequality uses $\\le$ or $\\ge$.
  - An even power like $(x - 2)^2$ does **not** change sign across $x = 2$; it touches zero and stays non-negative.
  - $|x| > a$ (for $a > 0$) splits into an **OR** union ($x < -a \\text{ or } x > a$); $|x| < a$ is an **AND** interval ($-a < x < a$).

### 2. First-Principles Derivations

#### A. AM–GM Inequality (for $a, b > 0$)
Every real square is non-negative:
$$(\\sqrt{a} - \\sqrt{b})^2 \\ge 0$$
Expand the LHS:
$$a - 2\\sqrt{ab} + b \\ge 0$$
Add $2\\sqrt{ab}$ to both sides and divide by $2$:
$$\\frac{a + b}{2} \\ge \\sqrt{ab}$$
Equality holds iff $(\\sqrt{a} - \\sqrt{b})^2 = 0 \\iff a = b$.

#### B. Sign-Change Principle for Polynomials & Rational Functions
By the **Intermediate Value Theorem**, a continuous function $f(x)$ can change sign *only* by passing through $0$ (a zero of the numerator) or jumping across a vertical asymptote (a zero of the denominator). Hence, between any two consecutive **critical points**, the sign of $f(x)$ is strictly constant — testing a single convenient point certifies the entire interval!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Solve the rational inequality and write the solution in interval notation:
$$\\frac{2x + 1}{x - 3} \\le 1$$

**Step 1 — Move all terms to one side (do NOT multiply by $x - 3$)**:
$$\\frac{2x + 1}{x - 3} - 1 \\le 0$$

**Step 2 — Combine over the common denominator $(x - 3)$**:
$$\\frac{(2x + 1) - (x - 3)}{x - 3} \\le 0$$
Distribute the minus sign carefully:
$$\\frac{2x + 1 - x + 3}{x - 3} \\le 0 \\implies \\frac{x + 4}{x - 3} \\le 0$$

**Step 3 — Find critical points**:
- Numerator $= 0$: $x + 4 = 0 \\implies x = -4$ (**included** because inequality has $\\le$ and denominator is non-zero there).
- Denominator $= 0$: $x - 3 = 0 \\implies x = 3$ (**excluded** always).

**Step 4 — Construct a sign chart over $(-\\infty, -4)$, $(-4, 3)$, $(3, \\infty)$**:
| Interval | Test $x$ | Sign of $(x+4)$ | Sign of $(x-3)$ | Sign of quotient | Satisfies $\\le 0$? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $(-\\infty, -4)$ | $-5$ | $-$ | $-$ | $+$ | No |
| $(-4, 3)$ | $0$ | $+$ | $-$ | $-$ | **Yes** |
| $(3, \\infty)$ | $4$ | $+$ | $+$ | $+$ | No |

**Step 5 — Write the final interval solution**:
$$x \\in [-4, 3)$$

**Step 6 — Boundary sanity check**:
- At $x = -4$: $\\frac{2(-4)+1}{-4-3} = \\frac{-7}{-7} = 1 \\le 1$ ✓
- At $x = 3$: denominator is $0$ (undefined), so $3$ is excluded ✓
- At $x = 0$: $\\frac{1}{-3} = -\\frac{1}{3} \\le 1$ ✓

**Common Mistake**: Multiplying both sides by $(x - 3)$ to get $2x + 1 \\le x - 3 \\implies x \\le -4$, which gets the completely wrong interval and loses all values in $(-4, 3)$.
`,

  'mth101-t08': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Functions Need Domain, Codomain & Bijectivity (Deep Conceptual Explanation)
A **function** $f : A \\to B$ is a rule assigning to **every** element $x \\in A$ (domain) **exactly one** output $f(x) \\in B$ (codomain). Graphically, this is the **Vertical Line Test**.

- **Injective (one-to-one)**: Distinct inputs always produce distinct outputs: $f(x_1) = f(x_2) \\implies x_1 = x_2$. (Horizontal Line Test: hits graph at most once.)
- **Surjective (onto)**: Every element of the codomain is hit: $\\text{Range}(f) = B$. (Horizontal Line Test: hits graph at least once.)
- **Bijective**: Both injective and surjective — and **only** bijective functions possess a true inverse $f^{-1}: B \\to A$.

- **Key edge cases & traps**:
  - Composition is **not** commutative: $(f \\circ g)(x) = f(g(x))$ generally differs from $(g \\circ f)(x) = g(f(x))$. Always evaluate from the **inside out**.
  - For the domain of $f(g(x))$, you need *both*: $x \\in \\text{dom}(g)$ **and** $g(x) \\in \\text{dom}(f)$.
  - $f^{-1}(x)$ means the *inverse function* (undoes $f$), **not** the reciprocal $\\frac{1}{f(x)}$.

### 2. First-Principles Derivations

#### A. Inverse of a Composition: $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$
Think of putting on socks ($g$) then shoes ($f$). To undo both, you must take off shoes ($f^{-1}$) **first**, then socks ($g^{-1}$).
Algebraic proof: apply $(g^{-1} \\circ f^{-1})$ to $(f \\circ g)(x)$:
$$(g^{-1} \\circ f^{-1})\\big(f(g(x))\\big) = g^{-1}\\big(\\underbrace{f^{-1}(f}_{\\text{id}}(g(x)))\\big) = g^{-1}(g(x)) = x$$
Similarly, $(f \\circ g)(g^{-1}(f^{-1}(y))) = y$. By uniqueness of inverses, $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.

#### B. General Inverse of a Möbius (Rational Linear) Function
Let $y = f(x) = \\frac{ax + b}{cx + d}$ with $ad - bc \\neq 0$ and $x \\neq -\\frac{d}{c}$.
1. Multiply by $(cx + d)$: $y(cx + d) = ax + b \\implies cxy + dy = ax + b$.
2. Collect all $x$-terms on one side: $cxy - ax = b - dy$.
3. Factor out $x$: $x(cy - a) = b - dy$.
4. Divide by $(cy - a)$: $x = \\frac{b - dy}{cy - a} = \\frac{-dy + b}{cy - a}$.
5. Swap variable names: $f^{-1}(x) = \\frac{-dx + b}{cx - a}$, with domain $x \\neq \\frac{a}{c}$ (which is the range of $f$!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given $f(x) = \\frac{2x - 3}{x + 1}$ ($x \\neq -1$) and $g(x) = x^2 + 1$:
(a) Prove $f$ is one-to-one and find $f^{-1}(x)$, stating its domain and range.
(b) Find $(f \\circ g)(2)$ and $(g \\circ f)(x)$.

#### Part (a)
**Step 1 — Prove injectivity (assume $f(x_1) = f(x_2)$)**:
$$\\frac{2x_1 - 3}{x_1 + 1} = \\frac{2x_2 - 3}{x_2 + 1}$$
Cross-multiply (valid since $x_1, x_2 \\neq -1$):
$$(2x_1 - 3)(x_2 + 1) = (2x_2 - 3)(x_1 + 1)$$
Expand both sides:
$$2x_1 x_2 + 2x_1 - 3x_2 - 3 = 2x_1 x_2 + 2x_2 - 3x_1 - 3$$
Cancel $2x_1 x_2$ and $-3$ from both sides:
$$2x_1 - 3x_2 = 2x_2 - 3x_1$$
Group $x_1$ on LHS and $x_2$ on RHS:
$$5x_1 = 5x_2 \\implies x_1 = x_2$$
Therefore $f$ is strictly one-to-one (injective).

**Step 2 — Derive $f^{-1}(x)$**:
Set $y = \\frac{2x - 3}{x + 1} \\implies y(x + 1) = 2x - 3 \\implies xy + y = 2x - 3$.
$$xy - 2x = -y - 3 \\implies x(y - 2) = -(y + 3) \\implies x = \\frac{-(y + 3)}{y - 2} = \\frac{y + 3}{2 - y}$$
Replace $y$ by $x$:
$$f^{-1}(x) = \\frac{x + 3}{2 - x}, \\qquad \\text{Domain: } x \\neq 2,\\; \\text{Range: } y \\neq -1$$

**Step 3 — Sanity check ($f(f^{-1}(5))$ should equal $5$)**:
- $f^{-1}(5) = \\frac{5 + 3}{2 - 5} = -\\frac{8}{3}$.
- $f\\!\\left(-\\frac{8}{3}\\right) = \\frac{2(-8/3) - 3}{-8/3 + 1} = \\frac{-25/3}{-5/3} = 5$ ✓

#### Part (b)
- $(f \\circ g)(2) = f(g(2))$. First $g(2) = 2^2 + 1 = 5$. Then $f(5) = \\frac{2(5) - 3}{5 + 1} = \\frac{7}{6}$.
- $(g \\circ f)(x) = g(f(x)) = \\left(\\frac{2x - 3}{x + 1}\\right)^2 + 1 = \\frac{(4x^2 - 12x + 9) + (x^2 + 2x + 1)}{(x + 1)^2} = \\frac{5x^2 - 10x + 10}{(x + 1)^2}$.

**Common Mistake**: Computing $(f \\circ g)(2)$ as $g(f(2)) = g(1/3) = 10/9$ instead of $f(g(2)) = 7/6$. Always apply the **right-hand** function first!
`,

  'mth101-t09': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Analytic Geometry Unifies Algebra & Geometry (Deep Conceptual Explanation)
The Cartesian plane assigns every point a unique ordered pair $(x, y)$, turning geometric curves into equations and geometric questions (parallelism, perpendicularity, intersections, shortest distance) into pure algebra.

- **Key edge cases & traps**:
  - Vertical lines ($x = c$) have **undefined** slope — never force them into $y = mx + c$.
  - $m_1 m_2 = -1$ applies only when *neither* line is vertical/horizontal. A horizontal line ($m = 0$) and a vertical line (undefined $m$) are perpendicular even though $m_1 m_2$ is undefined.
  - Always take the **absolute value** in the perpendicular distance formula so distance is never negative.

### 2. First-Principles Derivations

#### A. Distance & Midpoint Formulas
Plot $A(x_1, y_1)$ and $B(x_2, y_2)$ and drop a horizontal segment from $A$ and vertical segment from $B$ meeting at right-angle point $C(x_2, y_1)$.
- Horizontal leg: $|AC| = |x_2 - x_1|$. Vertical leg: $|BC| = |y_2 - y_1|$.
- By Pythagoras' theorem:
  $$d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 \\implies d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
- For the midpoint $M(x_M, y_M)$, similar right triangles halve both legs:
  $$x_M = x_1 + \\frac{1}{2}(x_2 - x_1) = \\frac{x_1 + x_2}{2}, \\qquad y_M = \\frac{y_1 + y_2}{2}$$

#### B. Perpendicular Condition $m_1 m_2 = -1$
Consider two lines through the origin with slopes $m_1$ and $m_2$. Pick points $P(1, m_1)$ on line 1 and $Q(1, m_2)$ on line 2. By the converse of Pythagoras' theorem, $\\angle POQ = 90^\\circ$ iff:
$$OP^2 + OQ^2 = PQ^2$$
$$(1^2 + m_1^2) + (1^2 + m_2^2) = (1 - 1)^2 + (m_2 - m_1)^2$$
$$2 + m_1^2 + m_2^2 = m_2^2 - 2m_1 m_2 + m_1^2$$
Cancel $m_1^2 + m_2^2$:
$$2 = -2m_1 m_2 \\implies m_1 m_2 = -1$$

#### C. Perpendicular Distance from Point $P(x_0, y_0)$ to Line $Ax + By + C = 0$
The normal vector to the line is $\\mathbf{n} = (A, B)$. Pick any point $Q(x_1, y_1)$ on the line (so $Ax_1 + By_1 = -C$). The vector $\\overrightarrow{QP} = (x_0 - x_1, y_0 - y_1)$ projected onto the unit normal $\\hat{\\mathbf{n}} = \\frac{(A,B)}{\\sqrt{A^2+B^2}}$ gives the perpendicular distance:
$$d = \\left|\\overrightarrow{QP} \\cdot \\hat{\\mathbf{n}}\\right| = \\frac{|A(x_0 - x_1) + B(y_0 - y_1)|}{\\sqrt{A^2 + B^2}} = \\frac{|Ax_0 + By_0 - (Ax_1 + By_1)|}{\\sqrt{A^2 + B^2}} = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given triangle vertices $A(1, 2)$, $B(5, 4)$, and $C(3, 8)$:
(a) Find the equation of the perpendicular bisector of $AB$.
(b) Find the perpendicular distance from $C$ to line $AB$.

#### Part (a)
**Step 1 — Find midpoint $M$ of $AB$**:
$$M = \\left(\\frac{1 + 5}{2},\\; \\frac{2 + 4}{2}\\right) = (3, 3)$$

**Step 2 — Find slope of $AB$, then the perpendicular slope**:
$$m_{AB} = \\frac{4 - 2}{5 - 1} = \\frac{2}{4} = \\frac{1}{2}$$
Since $m_\\perp \\cdot m_{AB} = -1$:
$$m_\\perp = -\\frac{1}{1/2} = -2$$

**Step 3 — Use point-slope form through $M(3, 3)$**:
$$y - 3 = -2(x - 3) \\implies y - 3 = -2x + 6 \\implies y = -2x + 9 \\quad (\\text{or } 2x + y - 9 = 0)$$

**Sanity check**: Verify $A$ and $B$ are equidistant from any point on this line, say $C(3,8)$? Check if $C$ lies on it: $2(3)+8-9 = 5 \\neq 0$. Check $M(3,3)$: $2(3)+3-9 = 0$ ✓.

#### Part (b)
**Step 1 — Write line $AB$ in standard form $Ax + By + C = 0$**:
$$y - 2 = \\frac{1}{2}(x - 1) \\implies 2y - 4 = x - 1 \\implies x - 2y + 3 = 0$$
Here $A = 1$, $B = -2$, $C = 3$. Check $B(5,4)$: $5 - 8 + 3 = 0$ ✓.

**Step 2 — Substitute $C(3, 8)$ into the perpendicular distance formula**:
$$d = \\frac{|(1)(3) + (-2)(8) + 3|}{\\sqrt{1^2 + (-2)^2}} = \\frac{|3 - 16 + 3|}{\\sqrt{1 + 4}} = \\frac{|-10|}{\\sqrt{5}} = \\frac{10}{\\sqrt{5}}$$

**Step 3 — Rationalise the denominator**:
$$d = \\frac{10}{\\sqrt{5}} \\cdot \\frac{\\sqrt{5}}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5} \\approx 4.47\\text{ units}$$

**Common Mistake**: Substituting $y = \\frac{1}{2}x + \\frac{3}{2}$ directly into the distance formula without moving all terms to one side ($Ax + By + C = 0$), which gets the sign of $B$ wrong!
`,

  'mth101-t10': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Every Quadratic Is Controlled by the Discriminant (Deep Conceptual Explanation)
A quadratic $ax^2 + bx + c = 0$ ($a \\neq 0$) represents a parabola crossing the $x$-axis. Completing the square shifts the parabola to reveal its **vertex** $\\left(-\\frac{b}{2a},\\; c - \\frac{b^2}{4a}\\right)$ and its symmetry about $x = -\\frac{b}{2a}$.

The **discriminant** $\\Delta = b^2 - 4ac$ sits under the square root and classifies all roots:
- $\\Delta > 0$: two distinct real roots (if $\\Delta$ is a perfect square and $a,b,c \\in \\mathbb{Q}$, rational roots).
- $\\Delta = 0$: one repeated (equal) real root — parabola is tangent to the $x$-axis.
- $\\Delta < 0$: two complex conjugate roots — parabola never touches the $x$-axis.

- **Key edge cases & traps**:
  - In Vieta's formulas, **always divide by $a$ first**! Sum is $-b/a$ (not $-b$), product is $+c/a$ (not $-c/a$).
  - When asked for "a condition for equal roots", remember $a \\neq 0$ must also hold or the equation stops being quadratic.

### 2. First-Principles Derivations

#### A. Full Derivation of the Quadratic Formula (Completing the Square)
Start with $ax^2 + bx + c = 0$, $a \\neq 0$.
1. Divide every term by $a$:
   $$x^2 + \\frac{b}{a}x + \\frac{c}{a} = 0$$
2. Move the constant term to the RHS:
   $$x^2 + \\frac{b}{a}x = -\\frac{c}{a}$$
3. Add $\\left(\\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2}$ to both sides (half the $x$-coefficient, squared):
   $$x^2 + \\frac{b}{a}x + \\frac{b^2}{4a^2} = \\frac{b^2}{4a^2} - \\frac{c}{a}$$
4. Factor the LHS as a perfect square and combine the RHS over common denominator $4a^2$:
   $$\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}$$
5. Take the square root of both sides (introducing $\\pm$):
   $$x + \\frac{b}{2a} = \\pm\\frac{\\sqrt{b^2 - 4ac}}{2a}$$
6. Isolate $x$:
   $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

#### B. Vieta's Formulas (Sum & Product of Roots)
If $\\alpha, \\beta$ are roots of $ax^2 + bx + c = 0$, then:
$$ax^2 + bx + c \\equiv a(x - \\alpha)(x - \\beta) = a\\big(x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\big)$$
Dividing by $a$ and comparing coefficients of $x^1$ and $x^0$:
$$\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: If $\\alpha$ and $\\beta$ are roots of $2x^2 - 6x + 3 = 0$, without solving for $\\alpha, \\beta$:
(a) Find $\\alpha^2 + \\beta^2$ and $\\alpha^3 + \\beta^3$.
(b) Form the quadratic equation with integer coefficients whose roots are $\\frac{1}{\\alpha}$ and $\\frac{1}{\\beta}$.

**Step 1 — Read off $a, b, c$ and compute Vieta's quantities**:
$a = 2$, $b = -6$, $c = 3$.
$$S = \\alpha + \\beta = -\\frac{-6}{2} = 3, \\qquad P = \\alpha\\beta = \\frac{3}{2}$$

**Step 2 — Derive and evaluate $\\alpha^2 + \\beta^2$**:
From $(\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2$:
$$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = S^2 - 2P$$
$$= 3^2 - 2\\left(\\frac{3}{2}\\right) = 9 - 3 = 6$$

**Step 3 — Derive and evaluate $\\alpha^3 + \\beta^3$**:
From $(\\alpha + \\beta)^3 = \\alpha^3 + 3\\alpha^2\\beta + 3\\alpha\\beta^2 + \\beta^3 = \\alpha^3 + \\beta^3 + 3\\alpha\\beta(\\alpha + \\beta)$:
$$\\alpha^3 + \\beta^3 = S^3 - 3PS = 3^3 - 3\\left(\\frac{3}{2}\\right)(3) = 27 - \\frac{27}{2} = \\frac{27}{2}$$

**Step 4 — Form the new quadratic for roots $\\frac{1}{\\alpha}, \\frac{1}{\\beta}$**:
- New sum: $S' = \\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{3}{3/2} = 2$.
- New product: $P' = \\frac{1}{\\alpha} \\cdot \\frac{1}{\\beta} = \\frac{1}{\\alpha\\beta} = \\frac{1}{3/2} = \\frac{2}{3}$.
- Build $x^2 - S'x + P' = 0$:
  $$x^2 - 2x + \\frac{2}{3} = 0$$
- Multiply through by $3$ to clear fractions:
  $$3x^2 - 6x + 2 = 0$$

**Sanity check**: Replacing $x$ by $\\frac{1}{x}$ in $2x^2 - 6x + 3 = 0$ gives $\\frac{2}{x^2} - \\frac{6}{x} + 3 = 0$. Multiply by $x^2$: $3x^2 - 6x + 2 = 0$ ✓

**Common Mistake**: Forgetting the minus sign in $x^2 - S'x + P' = 0$ and writing $3x^2 + 6x + 2 = 0$, or assuming $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2$.
`,
};
