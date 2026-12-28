import type { CurriculumTopic } from '../types';

export type DeepTopicNote = Pick<
  CurriculumTopic,
  'estimatedMinutes' | 'objectives' | 'fullNoteMarkdown' | 'keyEquations' | 'examTips'
>;

export const MTH101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'mth101-t01': {
    estimatedMinutes: 55,
    objectives: [
      'Specify finite and infinite sets unambiguously using roster, set-builder, and interval notations.',
      'Prove and apply set algebra laws (idempotent, associative, distributive, absorption, and De Morgan’s laws) using element-chasing arguments.',
      'Compute subsets, proper subsets, power sets, symmetric differences, and Cartesian products including algebraic identities.',
      'Solve multi-constraint three-set Venn diagram and inclusion–exclusion problems with exact algebraic equations.',
    ],
    fullNoteMarkdown: `## 1. Foundations, Notation & Types of Sets
A **set** is a well-defined collection of distinct objects called **elements** (or members). "Well-defined" means there is an unambiguous rule deciding whether any object $x$ belongs to set $A$ ($x \\in A$) or does not belong to $A$ ($x \\notin A$).

### Ways of Specifying a Set
1. **Roster (Enumeration) Method:** list elements inside braces, e.g., $V = \\{a, e, i, o, u\\}$. Order does not matter and duplicates are ignored: $\\{1, 2, 2, 3\\} = \\{3, 1, 2\\}$.
2. **Set-Builder (Predicate) Method:** specify a defining property, e.g., $A = \\{x \\in \\mathbb{Z} : x^2 - 5x + 6 = 0\\} = \\{2, 3\\}$.
3. **Standard Infinite Sets:** $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$, $\\mathbb{W} = \\{0, 1, 2, \\dots\\}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$, $\\mathbb{C}$.

### Classification & Subsets
| Concept | Notation | Formal Definition | Key Fact |
| :--- | :---: | :--- | :--- |
| **Empty (Null) Set** | $\\varnothing$ or $\\{\\}$ | Contains zero elements | $\\varnothing \\subseteq A$ for every set $A$; $n(\\varnothing) = 0$ |
| **Singleton Set** | $\\{a\\}$ | Contains exactly one element | $\\varnothing \\ne \\{\\varnothing\\}$ since $n(\\{\\varnothing\\}) = 1$ |
| **Subset** | $A \\subseteq B$ | $\\forall x,\\; x \\in A \\implies x \\in B$ | Total subsets of $A$ $= 2^{n(A)}$ |
| **Proper Subset** | $A \\subsetneq B$ | $A \\subseteq B$ and $A \\ne B$ | Proper subsets of $A$ $= 2^{n(A)} - 1$ |
| **Equal Sets** | $A = B$ | $A \\subseteq B$ and $B \\subseteq A$ | Standard mutual-inclusion proof pattern |
| **Power Set** | $\\mathcal{P}(A)$ | Set of *all* subsets of $A$ | $n(\\mathcal{P}(A)) = 2^{n(A)}$; $n(\\mathcal{P}(\\mathcal{P}(A))) = 2^{2^{n(A)}}$ |
| **Disjoint Sets** | $A \\cap B = \\varnothing$ | Share no common elements | $n(A \\cup B) = n(A) + n(B)$ |
| **Universal Set** | $U$ or $\\xi$ | Reference set containing all elements under discussion | $A \\cup A' = U$, $A \\cap A' = \\varnothing$ |

## 2. Set Operations & Complete Laws of Algebra of Sets
For subsets $A, B, C$ of universal set $U$:
- **Union:** $A \\cup B = \\{x \\in U : x \\in A \\text{ or } x \\in B\\}$ (inclusive "or").
- **Intersection:** $A \\cap B = \\{x \\in U : x \\in A \\text{ and } x \\in B\\}$.
- **Difference (Relative Complement):** $A - B = A \\setminus B = \\{x \\in U : x \\in A \\text{ and } x \\notin B\\} = A \\cap B'$.
- **Symmetric Difference:** $A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$ (elements in *exactly one* of $A, B$).
- **Complement:** $A' = A^c = U - A = \\{x \\in U : x \\notin A\\}$.

| Law Name | Union Form | Intersection Form |
| :--- | :--- | :--- |
| **Idempotent** | $A \\cup A = A$ | $A \\cap A = A$ |
| **Commutative** | $A \\cup B = B \\cup A$ | $A \\cap B = B \\cap A$ |
| **Associative** | $(A \\cup B) \\cup C = A \\cup (B \\cup C)$ | $(A \\cap B) \\cap C = A \\cap (B \\cap C)$ |
| **Distributive** | $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$ | $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ |
| **Identity** | $A \\cup \\varnothing = A$ | $A \\cap U = A$ |
| **Domination** | $A \\cup U = U$ | $A \\cap \\varnothing = \\varnothing$ |
| **Complement** | $A \\cup A' = U$ | $A \\cap A' = \\varnothing$ |
| **Involution** | $(A')' = A$ | $U' = \\varnothing,\\; \\varnothing' = U$ |
| **Absorption** | $A \\cup (A \\cap B) = A$ | $A \\cap (A \\cup B) = A$ |
| **De Morgan’s** | $(A \\cup B)' = A' \\cap B'$ | $(A \\cap B)' = A' \\cup B'$ |

### Generalized De Morgan’s Laws
For any indexed family of sets $\\{A_i\\}_{i \\in I}$:
$$\\left(\\bigcup_{i \\in I} A_i\\right)' = \\bigcap_{i \\in I} A_i', \\qquad \\left(\\bigcap_{i \\in I} A_i\\right)' = \\bigcup_{i \\in I} A_i'$$

## 3. Principle of Inclusion–Exclusion (PIE)
- **Two Sets:** $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.
- **Three Sets:**
  $$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)$$
- **Exactly Two of $A, B, C$:**
  $$n(A\\cap B) + n(A\\cap C) + n(B\\cap C) - 3n(A\\cap B\\cap C)$$
- **Exactly One of $A, B, C$:**
  $$n(A) + n(B) + n(C) - 2\\bigl[n(A\\cap B) + n(A\\cap C) + n(B\\cap C)\\bigr] + 3n(A\\cap B\\cap C)$$
- **At Least Two of $A, B, C$:**
  $$n(A\\cap B) + n(A\\cap C) + n(B\\cap C) - 2n(A\\cap B\\cap C)$$

## 4. Cartesian Products & Distributive Identities
The **Cartesian product** of sets $A$ and $B$ is the set of all *ordered* pairs:
$$A \\times B = \\{(a, b) : a \\in A \\text{ and } b \\in B\\}, \\qquad n(A \\times B) = n(A) \\cdot n(B)$$
Note that in general $A \\times B \\ne B \\times A$ (unless $A = B$, $A = \\varnothing$, or $B = \\varnothing$). Useful identities:
1. $A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C)$
2. $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$
3. $A \\times (B - C) = (A \\times B) - (A \\times C)$
4. $(A \\times B) \\cap (C \\times D) = (A \\cap C) \\times (B \\cap D)$

## 5. Complex Step-by-Step Worked Examples

### Worked Example 1 — Formal Element-Chasing Proof of a Set Identity
**Problem:** Prove that for any sets $A, B, C$:
$$A - (B \\cup C) = (A - B) \\cap (A - C)$$
and also prove the algebraic identity $A \\cap (B \\triangle C) = (A \\cap B) \\triangle (A \\cap C)$.

**Solution (Part 1 — Mutual Inclusion):**
- Let $x \\in A - (B \\cup C)$. By definition of difference, $x \\in A$ and $x \\notin (B \\cup C)$.
- By De Morgan’s negation of union, $x \\notin (B \\cup C) \\iff (x \\notin B \\text{ and } x \\notin C)$.
- Hence $(x \\in A \\text{ and } x \\notin B)$ AND $(x \\in A \\text{ and } x \\notin C)$.
- This means $x \\in (A - B)$ and $x \\in (A - C)$, so $x \\in (A - B) \\cap (A - C)$.
- Since every implication above is an equivalence ($\\iff$), the reverse inclusion holds automatically. Therefore $A - (B \\cup C) = (A - B) \\cap (A - C)$. $\\square$

**Solution (Part 2 — Using Set Algebra):**
$$\\begin{aligned}
(A \\cap B) \\triangle (A \\cap C) &= \\bigl[(A \\cap B) \\setminus (A \\cap C)\\bigr] \\cup \\bigl[(A \\cap C) \\setminus (A \\cap B)\\bigr] \\\\
&= \\bigl[A \\cap B \\cap (A' \\cup C')\\bigr] \\cup \\bigl[A \\cap C \\cap (A' \\cup B')\\bigr] \\\\
&= \\bigl[(A \\cap A' \\cap B) \\cup (A \\cap B \\cap C')\\bigr] \\cup \\bigl[(A \\cap A' \\cap C) \\cup (A \\cap C \\cap B')\\bigr] \\\\
&= (A \\cap B \\cap C') \\cup (A \\cap C \\cap B') \\quad (\\text{since } A \\cap A' = \\varnothing) \\\\
&= A \\cap \\bigl[(B \\cap C') \\cup (C \\cap B')\\bigr] = A \\cap (B \\triangle C).\\quad\\square
\\end{aligned}$$

### Worked Example 2 — Algebraic Three-Set Survey Problem with Unknowns
**Problem:** Out of $200$ OAU 100-level students surveyed on three courses — Mathematics ($M$), Physics ($P$), and Chemistry ($C$) — the results were: $n(M) = 115$, $n(P) = 95$, $n(C) = 90$, $n(M \\cap P) = 45$, $n(M \\cap C) = 40$, $n(P \\cap C) = 35$, and $n((M \\cup P \\cup C)') = 15$. Find: (a) how many study all three, (b) how many study *exactly* one course, (c) how many study *at least* two courses, (d) how many study $M$ and $P$ *but not* $C$.

**Solution:**
Let $x = n(M \\cap P \\cap C)$. First, the union cardinality is:
$$n(M \\cup P \\cup C) = n(U) - n((M \\cup P \\cup C)') = 200 - 15 = 185$$
Substitute into PIE:
$$185 = (115 + 95 + 90) - (45 + 40 + 35) + x$$
$$185 = 300 - 120 + x = 180 + x \\implies x = 5$$
Now fill every disjoint region from the center outward:
- All three: $n(M \\cap P \\cap C) = \\mathbf{5}$.
- $M \\cap P$ only: $45 - 5 = \\mathbf{40}$.
- $M \\cap C$ only: $40 - 5 = \\mathbf{35}$.
- $P \\cap C$ only: $35 - 5 = \\mathbf{30}$.
- $M$ only: $115 - (40 + 35 + 5) = \\mathbf{35}$.
- $P$ only: $95 - (40 + 30 + 5) = \\mathbf{20}$.
- $C$ only: $90 - (35 + 30 + 5) = \\mathbf{20}$.

Check sum of all 8 regions: $5 + 40 + 35 + 30 + 35 + 20 + 20 + 15 = 200$ ✓.
- **(a)** All three $= \\mathbf{5}$.
- **(b)** Exactly one $= 35 + 20 + 20 = \\mathbf{75}$.
- **(c)** At least two $= 40 + 35 + 30 + 5 = \\mathbf{110}$.
- **(d)** $M$ and $P$ but not $C$ $= n(M \\cap P \\cap C') = \\mathbf{40}$.

### Worked Example 3 — Non-Trivial Cartesian Product & Power-Set Counting
**Problem:** Let $A = \\{x \\in \\mathbb{Z} : |2x - 1| \\le 3\\}$ and $B = \\{y \\in \\mathbb{N} : y^2 < 12\\}$.
(a) List $A$, $B$, and compute $n(A \\times B)$.
(b) How many subsets of $A \\times B$ contain *at least one* element of the diagonal $D = \\{(t, t) : t \\in A \\cap B\\}$?
(c) Verify $(A \\cap B) \\times (A - B)$ explicitly.

**Solution:**
- **(a)** Solving $|2x - 1| \\le 3 \\implies -3 \\le 2x - 1 \\le 3 \\implies -2 \\le 2x \\le 4 \\implies -1 \\le x \\le 2$. Since $x \\in \\mathbb{Z}$, $A = \\{-1, 0, 1, 2\\}$, so $n(A) = 4$.
  For $B$: positive integers with $y^2 < 12$ are $B = \\{1, 2, 3\\}$, so $n(B) = 3$.
  Hence $n(A \\times B) = 4 \\times 3 = \\mathbf{12}$.
- **(b)** $A \\cap B = \\{1, 2\\}$, so the diagonal $D = \\{(1, 1), (2, 2)\\}$ has $2$ elements (both in $A \\times B$).
  Total subsets of $A \\times B = 2^{12} = 4096$.
  Subsets containing **NO** element of $D$ (chosen from the remaining $12 - 2 = 10$ pairs) $= 2^{10} = 1024$.
  Subsets containing **at least one** element of $D = 4096 - 1024 = \\mathbf{3072}$.
- **(c)** $A \\cap B = \\{1, 2\\}$ and $A - B = \\{-1, 0\\}$. Therefore:
  $$(A \\cap B) \\times (A - B) = \\{(1, -1), (1, 0), (2, -1), (2, 0)\\}.$$

### Worked Example 4 — Conditional Cardinality & Extremal Bounds
**Problem:** In a class of $60$ students, $42$ pass MTH 101 and $38$ pass PHY 101. Find the minimum and maximum possible number of students who pass **both** courses.

**Solution:**
Let $x = n(M \\cap P)$. Then $n(M \\cup P) = 42 + 38 - x = 80 - x$.
1. Since $M \\cup P \\subseteq U$, we have $80 - x \\le 60 \\implies x \\ge 20$ (**minimum**).
2. Since $M \\cap P \\subseteq P$ and $M \\cap P \\subseteq M$, $x \\le \\min(42, 38) = 38$ (**maximum**).
Therefore **$20 \\le n(M \\cap P) \\le 38$**.

## 6. Common Mistakes & Exam Traps
1. **Confusing $\\in$ with $\\subseteq$:** If $A = \\{1, \\{2\\}, 3\\}$, then $\\{2\\} \\in A$ is **TRUE**, $\\{2\\} \\subseteq A$ is **FALSE**, and $\\{\\{2\\}\\} \\subseteq A$ is **TRUE**.
2. **Distinguishing $\\varnothing$ from $\\{\\varnothing\\}$:** $\\varnothing$ has $0$ elements; $\\{\\varnothing\\}$ has $1$ element (the empty set itself).
3. **Forgetting "only":** Saying "$40$ study $M$ and $P$" gives $n(M \\cap P) = 40$, NOT $n(M \\cap P \\cap C') = 40$.
4. **Proof by Venn Diagram alone:** In university exams, shading a Venn diagram illustrates intuition, but a **rigorous proof** requires element-chasing ($x \\in \\text{LHS} \\iff x \\in \\text{RHS}$) or algebraic laws.

## 7. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Prove that if $A \\subseteq B$, then $B' \\subseteq A'$.
   - *Solution:* Let $x \\in B'$. Then $x \\notin B$. Suppose for contradiction that $x \\in A$; since $A \\subseteq B$, that would imply $x \\in B$, contradicting $x \\notin B$. Hence $x \\notin A$, so $x \\in A'$. Thus $B' \\subseteq A'$. $\\square$
2. **Exercise 2:** A set $S$ has $223$ more proper subsets than a set $T$ has total subsets. Given $n(S) = n(T) + 3$, find $n(S)$ and $n(T)$.
   - *Solution:* Let $n(T) = n$, so $n(S) = n + 3$. Proper subsets of $S = 2^{n+3} - 1$; total subsets of $T = 2^n$. Thus $(2^{n+3} - 1) - 2^n = 223 \\implies 8\\cdot 2^n - 2^n = 224 \\implies 7\\cdot 2^n = 224 \\implies 2^n = 32 \\implies \\mathbf{n = n(T) = 5,\\; n(S) = 8}$.`,
    keyEquations: [
      { label: 'De Morgan’s Laws', expression: "(A \\cup B)' = A' \\cap B', \\quad (A \\cap B)' = A' \\cup B'" },
      { label: 'Three-Set Inclusion–Exclusion', expression: 'n(A\\cup B\\cup C) = \\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)' },
      { label: 'Power Set Cardinality', expression: 'n(\\mathcal{P}(A)) = 2^{n(A)}, \\quad \\text{Proper subsets} = 2^{n(A)} - 1' },
      { label: 'Symmetric Difference', expression: 'A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)' },
    ],
    examTips: [
      'Always fill 3-circle Venn diagrams from the **center intersection $n(A \\cap B \\cap C)$ outward**.',
      'For formal "prove that $X = Y$" exam questions, show **both** $X \\subseteq Y$ and $Y \\subseteq X$ (or chain clear $\\iff$ equivalences).',
      'Double-check your Venn region sum equals $n(U)$ before writing the final answer!',
    ],
  },

  'mth101-t02': {
    estimatedMinutes: 45,
    objectives: [
      'Classify any real number rigorously across $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{Q}\', \\mathbb{R}$ and prove irrationality by contradiction.',
      'State and apply the field, order, and completeness axioms of $\\mathbb{R}$, including supremum and infimum.',
      'Manipulate intervals, absolute-value equations, nested modulus equations, and the triangle / reverse triangle inequalities.',
      'Prove algebraic and bound statements using $|a + b| \\le |a| + |b|$ and $||a| - |b|| \\le |a - b|$.',
    ],
    fullNoteMarkdown: `## 1. The Hierarchy of Real Numbers
$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}, \\qquad \\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}', \\quad \\mathbb{Q} \\cap \\mathbb{Q}' = \\varnothing$$

| Subset | Definition | Decimal Expansion | Examples |
| :--- | :--- | :--- | :--- |
| **Natural ($\\mathbb{N}$)** | Counting numbers $\\{1, 2, 3, \\dots\\}$ | Exact integers | $1, 7, 100$ |
| **Integers ($\\mathbb{Z}$)** | $\\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$ | Exact integers | $-15, 0, 42$ |
| **Rational ($\\mathbb{Q}$)** | $\\{p/q : p, q \\in \\mathbb{Z},\\; q \\ne 0,\\; \\gcd(p,q)=1\\}$ | **Terminating** OR **repeating** | $\\frac{3}{4}, -0.333\\dots, 2.1\\overline{45}$ |
| **Irrational ($\\mathbb{Q}'$)** | Real numbers not in $\\mathbb{Q}$ | **Non-terminating, non-repeating** | $\\sqrt{2}, \\sqrt{5}, \\pi, e, \\log_2 3$ |

## 2. Field, Order & Completeness Axioms of $\\mathbb{R}$
### Field Axioms (for all $a, b, c \\in \\mathbb{R}$)
- **Closure:** $a + b \\in \\mathbb{R}$, $ab \\in \\mathbb{R}$.
- **Commutativity:** $a + b = b + a$, $ab = ba$.
- **Associativity:** $(a + b) + c = a + (b + c)$, $(ab)c = a(bc)$.
- **Identity:** $a + 0 = a$, $a \\cdot 1 = a$ ($0 \\ne 1$).
- **Inverses:** $\\exists (-a)$ with $a + (-a) = 0$; if $a \\ne 0$, $\\exists a^{-1}$ with $aa^{-1} = 1$.
- **Distributivity:** $a(b + c) = ab + ac$.

### Order Axioms
- **Trichotomy:** Exactly one of $a < b$, $a = b$, or $a > b$ holds.
- **Transitivity:** $a < b$ and $b < c \\implies a < c$.
- **Additive Preservation:** $a < b \\implies a + c < b + c$.
- **Multiplicative Rules:** If $c > 0$, $a < b \\implies ac < bc$; if $c < 0$, $a < b \\implies ac > bc$.

### Completeness Axiom (What Separates $\\mathbb{R}$ from $\\mathbb{Q}$)
Every non-empty subset $S \\subseteq \\mathbb{R}$ that is **bounded above** has a **least upper bound** (supremum, $\\sup S$) **in $\\mathbb{R}$**. By contrast, $S = \\{q \\in \\mathbb{Q} : q^2 < 2\\}$ is bounded above in $\\mathbb{Q}$ yet has no supremum in $\\mathbb{Q}$ because $\\sqrt{2} \\notin \\mathbb{Q}$. Similarly, every non-empty set bounded below has a **greatest lower bound** (infimum, $\\inf S$).

- **Maximum vs Supremum:** If $\\sup S \\in S$, then $\\max S = \\sup S$; if $\\sup S \\notin S$ (e.g., $S = (0, 1)$, $\\sup S = 1$), then $\\max S$ **does not exist**.

## 3. Absolute Value & Triangle Inequalities
$$|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases} = \\sqrt{x^2}$$
Key properties for all $a, b \\in \\mathbb{R}$ and $k > 0$:
1. $|a| \\ge 0$ and $|a| = 0 \\iff a = 0$.
2. $|ab| = |a||b|$ and $|a/b| = |a|/|b|$ ($b \\ne 0$).
3. $|x| < k \\iff -k < x < k$; $|x| > k \\iff x < -k \\text{ or } x > k$.
4. **Triangle Inequality:** $|a + b| \\le |a| + |b|$ (equality iff $ab \\ge 0$).
5. **Reverse Triangle Inequality:** $\\bigl||a| - |b|\\bigr| \\le |a - b|$.

## 4. Complex Step-by-Step Worked Examples

### Worked Example 1 — Proof by Contradiction that $\\sqrt{3}$ is Irrational (and $\\sqrt{2} + \\sqrt{3}$ is Irrational)
**Problem:** (a) Prove $\\sqrt{3} \\notin \\mathbb{Q}$. (b) Deduce that $r = \\sqrt{2} + \\sqrt{3}$ is irrational.

**Solution:**
- **(a)** Suppose for contradiction that $\\sqrt{3} = \\dfrac{p}{q}$ in **lowest terms** ($p, q \\in \\mathbb{Z}, q \\ne 0, \\gcd(p, q) = 1$).
  Squaring gives $p^2 = 3q^2$, so $3 \\mid p^2$. Because $3$ is prime, $3 \\mid p$ (Euclid’s Lemma).
  Write $p = 3k$ for some $k \\in \\mathbb{Z}$. Then $9k^2 = 3q^2 \\implies q^2 = 3k^2$, so $3 \\mid q^2 \\implies 3 \\mid q$.
  Thus $3$ divides *both* $p$ and $q$, contradicting $\\gcd(p, q) = 1$. Hence $\\sqrt{3}$ is irrational. $\\square$
- **(b)** Suppose $r = \\sqrt{2} + \\sqrt{3} \\in \\mathbb{Q}$. Square both sides:
  $$r^2 = 2 + 2\\sqrt{6} + 3 = 5 + 2\\sqrt{6} \\implies \\sqrt{6} = \\frac{r^2 - 5}{2}$$
  Since $r \\in \\mathbb{Q}$ and $\\mathbb{Q}$ is closed under field operations, $\\frac{r^2 - 5}{2} \\in \\mathbb{Q}$, forcing $\\sqrt{6} \\in \\mathbb{Q}$. Contradiction (by the same proof, since $2 \\mid p^2 \\implies 2 \\mid p$). Therefore $\\sqrt{2} + \\sqrt{3}$ is irrational. $\\square$

### Worked Example 2 — Converting a Complex Repeating Decimal to Lowest-Terms Fraction
**Problem:** Express $x = 2.1\\overline{36} = 2.1363636\\dots$ as a rational number $p/q$ in lowest terms.

**Solution:**
1. Multiply to move the non-repeating block past the decimal point:
   $$10x = 21.\\overline{36}$$
2. Multiply by $10^2 = 100$ (length of repeating block "36"):
   $$1000x = 2136.\\overline{36}$$
3. Subtract (1) from (2) so repeating tails cancel identically:
   $$990x = 2136 - 21 = 2115 \\implies x = \\frac{2115}{990}$$
4. Divide numerator and denominator by $\\gcd(2115, 990) = 45$:
   $$x = \\frac{2115 \\div 45}{990 \\div 45} = \\mathbf{\\frac{47}{22}}$$
Check: $47 \\div 22 = 2 + \\frac{3}{22} = 2.1363636\\dots$ ✓.

### Worked Example 3 — Piecewise & Nested Absolute-Value Equation
**Problem:** Solve $|2x - 3| - |x + 2| = 4$ over $\\mathbb{R}$.

**Solution:**
Critical points where each modulus changes sign: $x = -2$ and $x = \\frac{3}{2}$. Split $\\mathbb{R}$ into 3 disjoint intervals:
- **Case 1: $x < -2$.** Here $2x - 3 < 0$ and $x + 2 < 0$.
  $$-(2x - 3) - [-(x + 2)] = 4 \\implies -2x + 3 + x + 2 = 4 \\implies -x = -1 \\implies x = 1$$
  Check interval: $1 \\nless -2$ → **REJECT**.
- **Case 2: $-2 \\le x < \\frac{3}{2}$.** Here $2x - 3 < 0$ and $x + 2 \\ge 0$.
  $$-(2x - 3) - (x + 2) = 4 \\implies -3x + 1 = 4 \\implies x = -1$$
  Check interval: $-2 \\le -1 < \\frac{3}{2}$ → **ACCEPT**. Verify: $|-5| - |1| = 5 - 1 = 4$ ✓.
- **Case 3: $x \\ge \\frac{3}{2}$.** Both expressions are non-negative.
  $$(2x - 3) - (x + 2) = 4 \\implies x - 5 = 4 \\implies x = 9$$
  Check interval: $9 \\ge \\frac{3}{2}$ → **ACCEPT**. Verify: $|15| - |11| = 15 - 11 = 4$ ✓.

Solution set: $\\mathbf{\\{-1, 9\\}}$.

### Worked Example 4 — Finding Supremum, Infimum & Proving a Triangle Inequality Bound
**Problem:** (a) Determine $\\sup S, \\inf S, \\max S, \\min S$ for $S = \\left\\{2 - \\dfrac{(-1)^n}{n} : n \\in \\mathbb{N}\\right\\}$.
(b) Prove that if $|x - 2| < \\dfrac{1}{2}$, then $|x^2 - 4| < \\dfrac{9}{4}$.

**Solution:**
- **(a)** Listing terms: $n=1: 3$; $n=2: 1.5$; $n=3: 2.333$; $n=4: 1.75$; $n=5: 2.2$; $\\dots$ approaching $2$ from both sides.
  - $\\sup S = \\max S = \\mathbf{3}$ (attained at $n = 1$).
  - $\\inf S = \\min S = \\mathbf{1.5}$ (attained at $n = 2$).
- **(b)** Factor $x^2 - 4 = (x - 2)(x + 2)$, so $|x^2 - 4| = |x - 2||x + 2|$.
  By the triangle inequality:
  $$|x + 2| = |(x - 2) + 4| \\le |x - 2| + |4| < \\frac{1}{2} + 4 = \\frac{9}{2}$$
  Multiplying by $|x - 2| < \\frac{1}{2}$ yields:
  $$|x^2 - 4| < \\frac{1}{2} \\cdot \\frac{9}{2} = \\mathbf{\\frac{9}{4}}.\\quad\\square$$

## 5. Common Mistakes & Exam Traps
1. **Writing $\\sqrt{x^2} = x$:** Wrong for negative $x$! Always write $\\sqrt{x^2} = |x|$.
2. **Assuming $\\mathbb{Q}'$ is closed:** False! $\\sqrt{2} \\cdot \\sqrt{2} = 2 \\in \\mathbb{Q}$ and $\\sqrt{2} + (-\\sqrt{2}) = 0 \\in \\mathbb{Q}$.
3. **Dropping interval checks in modulus equations:** A candidate solution computed inside Case 1 is invalid unless it *actually lies inside Case 1*!

## 6. Self-Check Practice Exercises
1. **Prove $\\log_2 5$ is irrational.**
   - *Solution:* Suppose $\\log_2 5 = p/q$ with $p, q \\in \\mathbb{N}$. Then $2^p = 5^q$. The LHS is even (divisible by $2$) while the RHS is odd (ends in $5$), contradicting uniqueness of prime factorization! $\\square$
2. **Solve $|x - 1| + |x + 3| = 6$.**
   - *Solution:* Critical points $-3, 1$. For $x < -3$: $-2x - 2 = 6 \\implies x = -4$ (accept). For $-3 \\le x < 1$: $4 = 6$ (no solution). For $x \\ge 1$: $2x + 2 = 6 \\implies x = 2$ (accept). Solution: $\\{-4, 2\\}$.`,
    keyEquations: [
      { label: 'Triangle Inequality', expression: '|a + b| \\le |a| + |b|' },
      { label: 'Reverse Triangle Inequality', expression: '\\bigl||a| - |b|\\bigr| \\le |a - b|' },
      { label: 'Modulus Equivalence', expression: '|x| < a \\iff -a < x < a \\quad (a > 0)' },
    ],
    examTips: [
      'Always write $\\sqrt{x^2} = |x|$, never blindly $x$.',
      'For repeating decimals, multiply by two powers of $10$ so the repeating blocks line up and cancel completely upon subtraction.',
      'In absolute-value casework, test EVERY candidate root against the interval assumption of its branch.',
    ],
  },

  'mth101-t03': {
    estimatedMinutes: 45,
    objectives: [
      'Expand and factorize quadratic, cubic, quartic (Sophie Germain), and cyclic symmetric algebraic expressions.',
      'Simplify compound rational algebraic fractions and detect restricted domain values.',
      'Apply the zero-sum cube identity $a + b + c = 0 \\implies a^3 + b^3 + c^3 = 3abc$ cleanly.',
    ],
    fullNoteMarkdown: `## 1. Complete Algebraic Identity Reference
| Identity | Expanded / Factored Form | Key Recognition Cue |
| :--- | :--- | :--- |
| **Square of Binomial** | $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ | Middle term is $\\pm 2ab$ |
| **Difference of Squares** | $a^2 - b^2 = (a - b)(a + b)$ | Two squares separated by minus |
| **Cube of Binomial** | $(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$ | Coefficients $1, 3, 3, 1$ |
| **Sum / Diff of Cubes** | $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$ | **SOAP**: Same, Opposite, Always Positive |
| **Square of Trinomial** | $(a+b+c)^2 = a^2+b^2+c^2 + 2(ab+bc+ca)$ | Symmetric second-degree problems |
| **Euler’s Cubic Identity** | $a^3+b^3+c^3 - 3abc = (a+b+c)(a^2+b^2+c^2 - ab - bc - ca)$ | Note: $a^2+b^2+c^2-ab-bc-ca = \\frac{1}{2}[(a-b)^2+(b-c)^2+(c-a)^2] \\ge 0$ |
| **Sophie Germain** | $a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)$ | Add & subtract $4a^2b^2$! |

### Powerful Corollary
$$a + b + c = 0 \\implies a^3 + b^3 + c^3 = 3abc$$

## 2. Systematic Factorization Strategy
1. **Extract the GCF (Greatest Common Factor)** first (including negative sign or fractional powers if needed).
2. **Count terms:**
   - **2 terms:** Check $a^2 - b^2$, $a^3 \\pm b^3$, or $a^4 + 4b^4$.
   - **3 terms:** Check perfect square, AC-splitting ($ax^2 + bx + c$), or disguised quadratic ($x^4 - 5x^2 + 4$).
   - **4 terms:** Try **grouping in pairs** or **3-and-1 grouping** (forming $(a+b)^2 - c^2$).
3. **Always factor completely** over $\\mathbb{R}$ — check if resulting factors can be factored further!

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Completing the Square on Quartics (Sophie Germain Trick)
**Problem:** Factorize completely over $\\mathbb{R}$: (a) $x^4 + 4$, (b) $x^4 + x^2 + 1$.

**Solution:**
- **(a)** Add and subtract $4x^2$ to create a perfect square minus a square:
  $$x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2 = \\mathbf{(x^2 - 2x + 2)(x^2 + 2x + 2)}$$
  Check discriminants: $\\Delta = (-2)^2 - 4(1)(2) = -4 < 0$, so both quadratics are irreducible over $\\mathbb{R}$.
- **(b)** Notice $x^4 + 2x^2 + 1 = (x^2 + 1)^2$. Rewrite:
  $$x^4 + x^2 + 1 = (x^4 + 2x^2 + 1) - x^2 = (x^2 + 1)^2 - x^2 = \\mathbf{(x^2 - x + 1)(x^2 + x + 1)}$$

### Worked Example 2 — Conditional Cubic Identity Evaluation
**Problem:** Given $x + \\dfrac{1}{x} = 4$, evaluate without solving for $x$:
(a) $x^2 + \\dfrac{1}{x^2}$, (b) $x^3 + \\dfrac{1}{x^3}$, (c) $x^5 + \\dfrac{1}{x^5}$.

**Solution:**
- **(a)** Square both sides: $x^2 + 2 + \\dfrac{1}{x^2} = 16 \\implies x^2 + \\dfrac{1}{x^2} = \\mathbf{14}$.
- **(b)** Cube both sides: $\\left(x + \\dfrac{1}{x}\\right)^3 = x^3 + \\dfrac{1}{x^3} + 3\\left(x + \\dfrac{1}{x}\\right)$:
  $$64 = x^3 + \\frac{1}{x^3} + 3(4) \\implies x^3 + \\frac{1}{x^3} = 64 - 12 = \\mathbf{52}$$
- **(c)** Multiply (a) and (b):
  $$\\left(x^2 + \\frac{1}{x^2}\\right)\\left(x^3 + \\frac{1}{x^3}\\right) = x^5 + \\frac{1}{x^5} + \\left(x + \\frac{1}{x}\\right)$$
  $$14 \\times 52 = x^5 + \\frac{1}{x^5} + 4 \\implies 728 - 4 = \\mathbf{724}$$

### Worked Example 3 — Zero-Sum Cubic Application
**Problem:** Simplify $\\dfrac{(a - b)^3 + (b - c)^3 + (c - a)^3}{(a^2 - b^2)^3 + (b^2 - c^2)^3 + (c^2 - a^2)^3}$ ($a, b, c$ distinct).

**Solution:**
Let $x = a-b$, $y = b-c$, $z = c-a$. Then $x + y + z = 0$, so numerator $= 3(a-b)(b-c)(c-a)$.
Similarly, let $u = a^2-b^2$, $v = b^2-c^2$, $w = c^2-a^2$. Then $u + v + w = 0$, so denominator:
$$3(a^2-b^2)(b^2-c^2)(c^2-a^2) = 3(a-b)(a+b)(b-c)(b+c)(c-a)(c+a)$$
Cancel the common factor $3(a-b)(b-c)(c-a)$ (nonzero since $a, b, c$ are distinct):
$$\\text{Result} = \\mathbf{\\frac{1}{(a + b)(b + c)(c + a)}}$$

### Worked Example 4 — Compound Rational Fraction Simplification
**Problem:** Simplify completely and state domain restrictions:
$$E = \\frac{\\dfrac{x}{x-2} - \\dfrac{x+1}{x+2}}{\\dfrac{x^2 + 2}{x^2 - 4} - 1}$$

**Solution:**
Multiply numerator and denominator by LCD $(x - 2)(x + 2) = x^2 - 4$ (restrictions: $x \\ne \\pm 2$):
- Numerator: $x(x + 2) - (x + 1)(x - 2) = (x^2 + 2x) - (x^2 - x - 2) = 3x + 2$.
- Denominator: $(x^2 + 2) - (x^2 - 4) = 6$.
Therefore:
$$E = \\mathbf{\\frac{3x + 2}{6}}, \\qquad x \\ne \\pm 2$$

## 4. Common Mistakes & Exam Traps
1. **Freshman’s Dream:** $(a + b)^2 \\ne a^2 + b^2$ and $(a + b)^3 \\ne a^3 + b^3$! Always expand cross-terms.
2. **Invalid cancellation:** $\\dfrac{x^2 + 3}{x} \\ne x + 3$ (you can only cancel *common multiplicative factors*, never addends).
3. **Sign error on $a^3 + b^3$:** The quadratic factor is $a^2 \\mathbf{-} ab + b^2$, NOT $a^2 + ab + b^2$ (and NOT $2ab$).

## 5. Self-Check Practice Exercises
1. **Factorize $9x^2 - y^2 + 4yz - 4z^2$.**
   - *Solution:* Group the last three terms: $9x^2 - (y^2 - 4yz + 4z^2) = (3x)^2 - (y - 2z)^2 = (3x - y + 2z)(3x + y - 2z)$.
2. **If $a + b + c = 9$ and $ab + bc + ca = 26$, find $a^2 + b^2 + c^2$.**
   - *Solution:* $a^2 + b^2 + c^2 = (a+b+c)^2 - 2(ab+bc+ca) = 81 - 52 = \\mathbf{29}$.`,
    keyEquations: [
      { label: 'Sum / Diff of Cubes', expression: 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)' },
      { label: 'Sophie Germain Identity', expression: 'a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)' },
      { label: 'Zero-Sum Cubic', expression: 'a + b + c = 0 \\implies a^3 + b^3 + c^3 = 3abc' },
    ],
    examTips: [
      'Remember **SOAP** (*Same, Opposite, Always Positive*) for the signs in $a^3 \\pm b^3$.',
      'Whenever you see $x + 1/x = k$, compute $x^2+1/x^2$ and $x^3+1/x^3$ directly without ever finding $x$!',
    ],
  },

  'mth101-t04': {
    estimatedMinutes: 50,
    objectives: [
      'Apply all exponent laws including zero, negative, and fractional indices to simplify complex expressions.',
      'Solve exponential equations reducible to quadratics and logarithmic equations with mixed bases.',
      'Derive and apply the change-of-base formula and verify domain positivity for every logarithmic solution.',
    ],
    fullNoteMarkdown: `## 1. Laws of Indices (Exponents)
For real $a, b > 0$ and $m, n \\in \\mathbb{R}$:

| Law | Formula | Example |
| :--- | :--- | :--- |
| Product | $a^m \\cdot a^n = a^{m+n}$ | $2^3 \\cdot 2^5 = 2^8 = 256$ |
| Quotient | $\\dfrac{a^m}{a^n} = a^{m-n}$ | $x^7 / x^2 = x^5$ |
| Power of a Power | $(a^m)^n = a^{mn}$ | $(3^2)^3 = 3^6 = 729$ |
| Product Power | $(ab)^n = a^n b^n$ | $(2x)^3 = 8x^3$ |
| Quotient Power | $(a/b)^n = a^n / b^n$ | $(2/3)^2 = 4/9$ |
| Zero Exponent | $a^0 = 1$ ($a \\ne 0$) | $(7x)^0 = 1$ |
| Negative Exponent | $a^{-n} = \\dfrac{1}{a^n}$ | $5^{-2} = \\frac{1}{25}$ |
| Fractional Exponent | $a^{m/n} = (\\sqrt[n]{a})^m = \\sqrt[n]{a^m}$ | $27^{2/3} = 3^2 = 9$ |

## 2. Definition & Complete Laws of Logarithms
For base $a > 0,\\; a \\ne 1$, and argument $x > 0$:
$$\\log_a x = y \\iff a^y = x$$
**Domain Restriction:** Logarithms of zero or negative real numbers are **undefined** in $\\mathbb{R}$!

| Law | Formula | Derivation Idea |
| :--- | :--- | :--- |
| Product Law | $\\log_a(xy) = \\log_a x + \\log_a y$ | $a^m a^n = a^{m+n}$ |
| Quotient Law | $\\log_a(x/y) = \\log_a x - \\log_a y$ | $a^m / a^n = a^{m-n}$ |
| Power Law | $\\log_a(x^k) = k\\log_a x$ | $(a^m)^k = a^{mk}$ |
| Base Identities | $\\log_a 1 = 0$, $\\log_a a = 1$, $a^{\\log_a x} = x$ | Direct from definition |
| **Change of Base** | $\\log_a b = \\dfrac{\\log_c b}{\\log_c a} = \\dfrac{\\ln b}{\\ln a}$ | Take $\\log_c$ of $a^y = b$ |
| **Reciprocal Identity** | $\\log_a b = \\dfrac{1}{\\log_b a}$ | Set $c = b$ in change of base |
| **Base-Power Rule** | $\\log_{a^k}(b^m) = \\dfrac{m}{k}\\log_a b$ | Change of base with $\\log_a(a^k) = k$ |

Standard notations: $\\log x \\equiv \\log_{10} x$ (common log), $\\ln x \\equiv \\log_e x$ (natural log, $e \\approx 2.71828$).

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Exponential Equation Reducible to a Quadratic
**Problem:** Solve $3^{2x+1} - 28(3^x) + 9 = 0$.

**Solution:**
Rewrite $3^{2x+1} = 3 \\cdot (3^x)^2$. Let $u = 3^x$ ($u > 0$ always!):
$$3u^2 - 28u + 9 = 0 \\implies (3u - 1)(u - 9) = 0$$
Thus $u = \\frac{1}{3}$ or $u = 9$. Substitute back $3^x = u$:
- $3^x = 3^{-1} \\implies x = \\mathbf{-1}$
- $3^x = 3^2 \\implies x = \\mathbf{2}$
Check $x = -1$: $3^{-1} - 28(3^{-1}) + 9 = -27/3 + 9 = 0$ ✓. Check $x = 2$: $3^5 - 28(9) + 9 = 243 - 252 + 9 = 0$ ✓.

### Worked Example 2 — Mixed-Base Logarithmic Equation
**Problem:** Solve $\\log_2 x + \\log_4 x + \\log_{16} x = \\dfrac{7}{4}$.

**Solution:**
Convert every term to base $2$ using $\\log_{2^k} x = \\frac{1}{k}\\log_2 x$:
$$\\log_2 x + \\frac{1}{2}\\log_2 x + \\frac{1}{4}\\log_2 x = \\frac{7}{4}$$
$$\\left(1 + \\frac{1}{2} + \\frac{1}{4}\\right)\\log_2 x = \\frac{7}{4} \\implies \\frac{7}{4}\\log_2 x = \\frac{7}{4} \\implies \\log_2 x = 1 \\implies x = \\mathbf{2}$$
Domain check: $x = 2 > 0$ ✓.

### Worked Example 3 — Extraneous Root Trap in Log Equations
**Problem:** Solve $\\log_3(x - 1) + \\log_3(x + 7) = 2$.

**Solution:**
1. **Domain first:** We need $x - 1 > 0$ AND $x + 7 > 0 \\implies \\mathbf{x > 1}$.
2. Combine logs:
   $$\\log_3[(x - 1)(x + 7)] = 2 \\implies (x - 1)(x + 7) = 3^2 = 9$$
3. Expand and solve quadratic:
   $$x^2 + 6x - 7 = 9 \\implies x^2 + 6x - 16 = 0 \\implies (x + 8)(x - 2) = 0$$
   Candidates: $x = -8$ or $x = 2$.
4. **Domain check:** $x = -8$ fails $x > 1$ (it yields $\\log_3(-9)$, undefined!) → **REJECT**.
   Only valid solution: $\\mathbf{x = 2}$.

### Worked Example 4 — Simultaneous Index & Log System + Growth Application
**Problem:** (a) Solve $\\log_x y = 2$ and $\\log_2(x + y) = 3$.
(b) A radioactive sample decays as $N(t) = N_0 e^{-0.04t}$ ($t$ in hours). How long until $75\\%$ of the sample has decayed?

**Solution:**
- **(a)** From $\\log_x y = 2$: $y = x^2$ (with $x > 0, x \\ne 1, y > 0$).
  From $\\log_2(x + y) = 3$: $x + y = 2^3 = 8$.
  Substitute: $x^2 + x - 8 = 0 \\implies x = \\dfrac{-1 + \\sqrt{33}}{2}$ (reject negative root). Then $y = 8 - x = \\dfrac{17 - \\sqrt{33}}{2}$.
- **(b)** When $75\\%$ decays, $25\\%$ remains ($N(t) = 0.25 N_0$):
  $$0.25 = e^{-0.04t} \\implies \\ln(0.25) = -0.04t \\implies -\\ln 4 = -0.04t \\implies t = \\frac{\\ln 4}{0.04} = \\frac{1.3863}{0.04} \\approx \\mathbf{34.66\\,\\text{hours}}$$

## 4. Common Mistakes & Exam Traps
1. **Fake log laws:** $\\log(A + B) \\ne \\log A + \\log B$ and $\\dfrac{\\log A}{\\log B} \\ne \\log(A - B)$!
2. **Pulling powers outside before combining:** $2\\log x = \\log(x^2)$ restricts domain to $x > 0$, whereas $\\log(x^2)$ originally allowed $x < 0$ too!
3. **Power stacking:** $2^{3^2} = 2^9 = 512$, **NOT** $(2^3)^2 = 64$.

## 5. Self-Check Practice Exercises
1. **Solve $2\\log_x 3 + \\log_3 x = 3$.**
   - *Solution:* Let $u = \\log_3 x$. Then $\\log_x 3 = 1/u$, so $2/u + u = 3 \\implies u^2 - 3u + 2 = 0 \\implies u = 1$ or $2$. Hence $x = 3^1 = 3$ or $x = 3^2 = 9$.
2. **Simplify $\\dfrac{8^{n+1} \\cdot 4^{n-1}}{16^n \\cdot 2^{n+2}}$.**
   - *Solution:* Convert everything to base $2$: $\\dfrac{2^{3n+3} \\cdot 2^{2n-2}}{2^{4n} \\cdot 2^{n+2}} = \\dfrac{2^{5n+1}}{2^{5n+2}} = 2^{-1} = \\mathbf{\\frac{1}{2}}$.`,
    keyEquations: [
      { label: 'Change of Base', expression: '\\log_a b = \\frac{\\ln b}{\\ln a} = \\frac{1}{\\log_b a}' },
      { label: 'Base Power Rule', expression: '\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b' },
      { label: 'Exponential–Log Inverse', expression: 'a^{\\log_a x} = x, \\quad \\log_a(a^x) = x' },
    ],
    examTips: [
      'Always state the domain restriction ($\\text{argument} > 0$, $\\text{base} > 0, \\text{base} \\ne 1$) BEFORE solving any logarithmic equation.',
      'For exponential equations with terms like $2^{2x}$ and $2^x$, substitute $u = 2^x > 0$ immediately.',
    ],
  },

  'mth101-t05': {
    estimatedMinutes: 40,
    objectives: [
      'Simplify mixed surds, combine like surds, and perform surd arithmetic accurately.',
      'Rationalize monomial, binomial, and trinomial radical denominators using conjugates.',
      'Extract exact square roots of nested surds $\\sqrt{a \\pm 2\\sqrt{b}}$ and solve surd equality problems.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Properties of Surds
A **surd** is an irrational root of a rational number, such as $\\sqrt{2}, \\sqrt{3}, \\sqrt[3]{5}$ (note: $\\sqrt{9} = 3$ is *not* a surd). For $a, b \\ge 0$:
- **Product:** $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ (pull out the largest perfect square factor, e.g., $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$).
- **Quotient:** $\\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$ ($b > 0$).
- **Like Surds:** Add/subtract coefficients only when radicands match: $5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$. **Caution:** $\\sqrt{a + b} \\ne \\sqrt{a} + \\sqrt{b}$!
- **Equality of Surds:** If $a, b, c, d \\in \\mathbb{Q}$ and $\\sqrt{k}$ is irrational, then:
  $$a + b\\sqrt{k} = c + d\\sqrt{k} \\iff a = c \\text{ and } b = d$$

## 2. Rationalizing Denominators & Conjugates
To remove irrational roots from denominators:
- **Monomial:** $\\dfrac{k}{\\sqrt{b}} = \\dfrac{k\\sqrt{b}}{b}$.
- **Binomial:** Multiply numerator and denominator by the **conjugate** $(p \\mp q\\sqrt{r})$:
  $$\\frac{1}{p + q\\sqrt{r}} = \\frac{p - q\\sqrt{r}}{p^2 - q^2 r}$$
- **Trinomial:** Group two terms together first — e.g., $(\\sqrt{2} + \\sqrt{3}) + \\sqrt{5}$ — rationalize once to remove $\\sqrt{5}$, then rationalize the remaining binomial denominator!

## 3. Extracting Square Roots of Nested Surds
To find $\\sqrt{a \\pm \\sqrt{c}}$:
1. Rewrite the inner root in the form $2\\sqrt{b}$: $\\sqrt{a \\pm 2\\sqrt{b}}$.
2. Find two positive numbers $p \\ge q$ such that **$p + q = a$** and **$pq = b$**.
3. Then:
   $$\\sqrt{a \\pm 2\\sqrt{b}} = \\sqrt{(\\sqrt{p} \\pm \\sqrt{q})^2} = \\mathbf{\\sqrt{p} \\pm \\sqrt{q}}$$
*(Always place the larger number $p$ first when there is a minus sign so the principal square root stays positive!)*

## 4. Complex Step-by-Step Worked Examples

### Worked Example 1 — Trinomial Denominator Rationalization
**Problem:** Rationalize $\\dfrac{12}{\\sqrt{2} + \\sqrt{3} + \\sqrt{5}}$.

**Solution:**
Group as $(\\sqrt{2} + \\sqrt{3}) + \\sqrt{5}$ and multiply top and bottom by $(\\sqrt{2} + \\sqrt{3}) - \\sqrt{5}$:
- **Denominator:** $(\\sqrt{2} + \\sqrt{3})^2 - (\\sqrt{5})^2 = (2 + 2\\sqrt{6} + 3) - 5 = 2\\sqrt{6}$.
- **Fraction becomes:**
  $$\\frac{12(\\sqrt{2} + \\sqrt{3} - \\sqrt{5})}{2\\sqrt{6}} = \\frac{6(\\sqrt{2} + \\sqrt{3} - \\sqrt{5})}{\\sqrt{6}}$$
Now multiply top and bottom by $\\sqrt{6}$:
$$\\frac{6(\\sqrt{12} + \\sqrt{18} - \\sqrt{30})}{6} = \\sqrt{12} + \\sqrt{18} - \\sqrt{30} = \\mathbf{2\\sqrt{3} + 3\\sqrt{2} - \\sqrt{30}}$$

### Worked Example 2 — Nested Surd Extraction (Two Methods)
**Problem:** Find the positive square root of (a) $14 - 6\\sqrt{5}$, (b) $11 + 4\\sqrt{6}$.

**Solution:**
- **(a)** Rewrite $6\\sqrt{5} = 2 \\cdot 3\\sqrt{5} = 2\\sqrt{45}$. Find $p, q$ with $p + q = 14$ and $pq = 45 \\implies p = 9,\\; q = 5$:
  $$\\sqrt{14 - 6\\sqrt{5}} = \\sqrt{9} - \\sqrt{5} = \\mathbf{3 - \\sqrt{5}}$$
  Check: $(3 - \\sqrt{5})^2 = 9 - 6\\sqrt{5} + 5 = 14 - 6\\sqrt{5}$ ✓, and $3 > \\sqrt{5} \\approx 2.236 > 0$ ✓.
- **(b)** Rewrite $4\\sqrt{6} = 2\\sqrt{24}$. Find $p + q = 11,\\; pq = 24 \\implies p = 8,\\; q = 3$:
  $$\\sqrt{11 + 4\\sqrt{6}} = \\sqrt{8} + \\sqrt{3} = \\mathbf{2\\sqrt{2} + \\sqrt{3}}$$

### Worked Example 3 — Algebraic Telescoping Surd Sum
**Problem:** Evaluate the sum:
$$S = \\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\frac{1}{\\sqrt{3} + \\sqrt{4}} + \\cdots + \\frac{1}{\\sqrt{99} + \\sqrt{100}}$$

**Solution:**
Rationalize the general term:
$$\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(k+1) - k} = \\sqrt{k+1} - \\sqrt{k}$$
Substitute $k = 1, 2, \\dots, 99$ (telescoping sum):
$$S = (\\sqrt{2}-\\sqrt{1}) + (\\sqrt{3}-\\sqrt{2}) + \\cdots + (\\sqrt{100}-\\sqrt{99}) = \\sqrt{100} - \\sqrt{1} = 10 - 1 = \\mathbf{9}$$

### Worked Example 4 — Solving for Rational Coefficients
**Problem:** Find rational numbers $p, q$ such that $\\dfrac{3 + 2\\sqrt{5}}{4 - \\sqrt{5}} = p + q\\sqrt{5}$.

**Solution:**
Multiply numerator and denominator by $(4 + \\sqrt{5})$:
$$\\frac{(3 + 2\\sqrt{5})(4 + \\sqrt{5})}{16 - 5} = \\frac{12 + 3\\sqrt{5} + 8\\sqrt{5} + 10}{11} = \\frac{22 + 11\\sqrt{5}}{11} = 2 + \\sqrt{5}$$
Equating rational and irrational parts gives $\\mathbf{p = 2,\\; q = 1}$.

## 5. Common Mistakes & Exam Traps
1. **Writing $\\sqrt{14 - 6\\sqrt{5}} = \\sqrt{5} - 3$:** That is *negative*! The symbol $\\sqrt{\\phantom{x}}$ always denotes the **non-negative** principal square root.
2. **Squaring terms separately:** $(\\sqrt{2} + \\sqrt{3})^2 = 5 + 2\\sqrt{6}$, NOT $2 + 3 = 5$.

## 6. Self-Check Practice Exercises
1. **Simplify $\\sqrt{48} + \\dfrac{12}{\\sqrt{3}} - \\sqrt{75}$.**
   - *Solution:* $4\\sqrt{3} + 4\\sqrt{3} - 5\\sqrt{3} = \\mathbf{3\\sqrt{3}}$.
2. **Evaluate $\\sqrt{7 - 2\\sqrt{10}} + \\sqrt{7 + 2\\sqrt{10}}$.**
   - *Solution:* $(\\sqrt{5} - \\sqrt{2}) + (\\sqrt{5} + \\sqrt{2}) = \\mathbf{2\\sqrt{5}}$.`,
    keyEquations: [
      { label: 'Conjugate Product', expression: '(a + b\\sqrt{c})(a - b\\sqrt{c}) = a^2 - b^2 c' },
      { label: 'Nested Surd Formula', expression: '\\sqrt{(p+q) \\pm 2\\sqrt{pq}} = \\sqrt{p} \\pm \\sqrt{q} \\quad (p \\ge q > 0)' },
    ],
    examTips: [
      'If a nested surd does not have a factor of $2$ in front of the inner root, pull it out (e.g., $6\\sqrt{5} = 2\\sqrt{45}$) or multiply inside by $4/4$!',
      'Telescoping surd sums almost always collapse after rationalizing the $k$-th term.',
    ],
  },
};
