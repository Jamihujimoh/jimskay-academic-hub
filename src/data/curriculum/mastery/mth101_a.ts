import type { TopicMasterySupplement } from './types';

export const MTH101_MASTERY_A: Record<string, TopicMasterySupplement> = {
  'mth101-t01': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Set Theory (Exam Recognition Clues & Hard Proofs)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Mathematical Tool to Use | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Prove $A = B$" or "Show LHS = RHS" | Double inclusion: show $x \\in A \\implies x \\in B$ AND $x \\in B \\implies x \\in A$ (or reversible $\\iff$ laws) | Never submit a shaded Venn diagram as a formal proof — it earns only partial intuition marks! |
| "Find the number who study **only** $A$" | $n(A \\cap B' \\cap C')$: subtract intersections from $n(A)$ carefully from the **center outward** | Confusing "study $A$ and $B$" ($n(A\\cap B)$) with "study $A$ and $B$ **only**" ($n(A\\cap B\\cap C')$). |
| "At least one" vs "at most one" vs "exactly two" | At least 1 $= n(A\\cup B\\cup C)$; At most 1 $= n(\\text{none}) + n(\\text{only 1})$; Exactly 2 $= \\sum n(A\\cap B) - 3n(A\\cap B\\cap C)$ | Forgetting to subtract $3n(A\\cap B\\cap C)$ when computing "exactly two" (each triple element sits in 3 pairwise overlaps!). |
| "Find the **least** and **greatest** possible value of $n(A\\cap B)$" | Use $n(A\\cup B) \\le n(U)$ for the minimum, and $n(A\\cap B) \\le \\min(n(A), n(B))$ for the maximum | Assuming $n(A\\cap B)_{\\min}$ is always $0$ — it is $\\max(0,\\; n(A)+n(B)-n(U))$. |
| Nested braces like $\\{1, \\{2\\}, \\varnothing\\}$ | Membership ($\\in$) reads **direct top-level items**; subset ($\\subseteq$) wraps items inside an extra pair of braces | Writing $\\{2\\} \\subseteq A$ when $2$ is NOT a direct element of $A$. |

### Additional Exam-Grade Worked Example
**Problem:** Prove algebraically (without Venn diagrams) that $(A - B) \\cup (A \\cap B) = A$, and deduce that $A - (B - C) = (A - B) \\cup (A \\cap C)$.

**Solution:**
1. **Part (a):** Recall the difference identity $X - Y = X \\cap Y'$.
   $$(A - B) \\cup (A \\cap B) = (A \\cap B') \\cup (A \\cap B) = A \\cap (B' \\cup B) = A \\cap U = A$$
   *(Steps used: definition of set difference $\\to$ distributive law $\\to$ complement law $\\to$ identity law.)*
2. **Part (b):** Rewrite $B - C = B \\cap C'$ and apply De Morgan's Law:
   $$A - (B - C) = A \\cap (B \\cap C')' = A \\cap (B' \\cup C) = (A \\cap B') \\cup (A \\cap C) = (A - B) \\cup (A \\cap C) \\quad \\square$$

### Pre-Exam Mastery Checklist
- Can you state **all 10 laws of set algebra** (Idempotent, Identity, Complement, Commutative, Associative, Distributive, De Morgan, Absorption, Double Complement, Involution) from memory?
- Can you solve a **3-set survey with an unknown center $x = n(A\\cap B\\cap C)$** and verify every single one of the 8 Venn regions sums to $n(U)$?
- Can you prove $A \\subseteq B \\iff A \\cap B' = \\varnothing$ in 3 clean logical lines?`,
    extraExamTips: [
      'For **exactly two** sets in a 3-set problem, always use the shortcut $n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C)$.',
      'Whenever proving a set identity algebraically, write the **name of the law** beside each step to capture full method marks.',
    ],
  },

  'mth101-t02': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Real Number System (Complete Proofs & Density Clues)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Mathematical Tool to Use | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Prove $\\sqrt{p}$ is irrational" (for prime $p$) | Proof by contradiction: assume $\\sqrt{p}=a/b$ in lowest terms, square, use Euclid's lemma ($p\\mid a^2 \\implies p\\mid a$) | Forgetting to state "$\\gcd(a,b)=1$" (coprime / lowest terms) before reaching the contradiction! |
| "Convert $0.1\\overline{27}$ to a rational fraction" | Let $x$ equal the decimal, multiply by $10^k$ to align repeating blocks, then subtract to cancel the tail | Forgetting to align the decimal point **right before** the repeating cycle first ($10x$ vs $1000x$). |
| "Find the supremum $\\sup S$ and infimum $\\inf S$" | Check upper/lower bounds, prove **no smaller upper bound exists** (often using the Archimedean property $1/n < \\varepsilon$) | Assuming $\\sup S$ must belong to $S$ — e.g. $S=(0,1)$ has $\\sup S=1 \\notin S$ (no maximum!). |
| "Solve $|ax+b| \\le |cx+d|$" | **Square both sides** (both non-negative!) $\\implies (ax+b)^2 - (cx+d)^2 \\le 0$, then factor as difference of squares | Splitting into 4 messy sign cases when squaring gives an instant quadratic inequality! |
| "Prove $|x+y| \\le |x| + |y|$" (Triangle Inequality) | Start from $-|x|\\le x\\le |x|$ and $-|y|\\le y\\le |y|$, add them, then apply $|z|\\le c \\iff -c\\le z\\le c$ | Squaring without noting $|x||y| \\ge xy$ clearly. |

### Additional Exam-Grade Worked Example
**Problem:** Find $\\sup S$, $\\inf S$, $\\max S$, and $\\min S$ (if they exist) for $S = \\left\\{ 2 - \\frac{3}{n} : n \\in \\mathbb{N} \\right\\}$.

**Solution:**
1. List initial terms: $n=1 \\implies -1$; $n=2 \\implies 0.5$; $n=3 \\implies 1$; $n=10 \\implies 1.7$; as $n\\to\\infty$, terms strictly increase toward $2$.
2. **Infimum & Minimum:** Since $\\frac{3}{n} \\le 3$ for all $n\\ge 1$, $2 - \\frac{3}{n} \\ge -1$, and $-1 \\in S$ (at $n=1$). Hence $\\mathbf{\\inf S = \\min S = -1}$.
3. **Supremum:** Clearly $2 - \\frac{3}{n} < 2$ for all $n$, so $2$ is an upper bound. Suppose $u < 2$ is any smaller number. Then $2 - u > 0$. By the Archimedean Property, choose $n \\in \\mathbb{N}$ such that $n > \\frac{3}{2-u}$, which gives $2 - \\frac{3}{n} > u$. Thus $u$ is NOT an upper bound. Therefore $\\mathbf{\\sup S = 2}$.
4. **Maximum:** Does NOT exist, because $2 - \\frac{3}{n} = 2 \\implies \\frac{3}{n}=0$, which has no solution in $\\mathbb{N}$.

### Pre-Exam Mastery Checklist
- Can you distinguish $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ and prove $\\mathbb{Q}$ is **not** closed under square roots?
- Can you solve double absolute-value equations like $|x-2| + |x+3| = 7$ by partitioning the real line into critical intervals $(-\\infty,-3)$, $[-3,2)$, $[2,\\infty)$?
- Do you know why **density of $\\mathbb{Q}$** guarantees there is a rational AND an irrational number between any two distinct reals $a < b$?`,
    extraEquations: [
      { label: 'Reverse Triangle Inequality', expression: '\\bigl|\\,|x| - |y|\\,\\bigr| \\le |x - y|' },
    ],
  },

  'mth101-t03': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Algebraic Expressions (Complete Factorisation Playbook)

### Full Conceptual Breakdown: Why Algebraic Manipulation Controls Every Topic After This
Every calculus limit, partial fraction decomposition, quadratic proof, and trigonometric identity in MTH 101 and MTH 103 collapses if you cannot spot algebraic structure instantly. Instead of blindly expanding parentheses, train your eye to recognize **canonical templates**:
- **Difference of squares:** $A^2 - B^2 = (A-B)(A+B)$ (even when $A, B$ are expressions like $(x^2+1)^2 - 4x^2$!).
- **Sum and difference of cubes:** $A^3 \\pm B^3 = (A \\pm B)(A^2 \\mp AB + B^2)$ — notice the acronym **SOAP** (**S**ame sign, **O**pposite sign, **A**lways **P**ositive!).
- **Sophie Germain Identity** (favorite tricky exam weapon!): $a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)$ — derived by **completing the square** $(a^2+2b^2)^2 - (2ab)^2$.
- **Symmetric cubic identity:** $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)$. Special corollary: **whenever $a + b + c = 0$, immediately $a^3 + b^3 + c^3 = 3abc$!**

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Algebraic Strategy | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Factorise $ax^2+bx+c$ completely" | Split middle term using two numbers with product $ac$ and sum $b$ — always pull out the **GCF first**! | Forgetting to check if the resulting factors can be factored further (e.g., leaving $(x^2-4)$ unfactored!). |
| "Simplify $\\frac{P(x)}{Q(x)} \\div \\frac{R(x)}{S(x)}$" | Factor **all four** polynomials completely, flip the divisor, cancel **only entire factors**, and state excluded domain values ($Q, R, S \\ne 0$). | Cancelling individual *terms* across $+$ or $-$ signs (e.g., $\\frac{x+2}{x} \\ne 2$!). |
| Expression has 4 terms like $x^3-3x^2-4x+12$ | **Factor by grouping** in pairs: $x^2(x-3)-4(x-3)=(x-3)(x^2-4)=(x-3)(x-2)(x+2)$ | Leaving a minus sign outside a bracket without flipping the sign inside! |
| "If $a+b+c=0$, evaluate $\\frac{a^2}{bc}+\\frac{b^2}{ca}+\\frac{c^2}{ab}$" | Put over common denominator $abc \\implies \\frac{a^3+b^3+c^3}{abc} = \\frac{3abc}{abc} = 3$ | Trying to plug arbitrary numbers in a proof question instead of using the identity. |
| "Given $x + \\frac{1}{x} = k$, find $x^3 + \\frac{1}{x^3}$" | Cube both sides: $(x+\\frac{1}{x})^3 = x^3+\\frac{1}{x^3}+3(x+\\frac{1}{x}) \\implies k^3 - 3k$ | Forgetting the cross term $3(x+\\frac{1}{x})$ when cubing a binomial! |

### Additional Exam-Grade Worked Examples
**Example A — Factoring by Completing the Square (Sophie Germain):**
Factorise completely: $x^4 + 64$.
1. Rewrite as $(x^2)^2 + 8^2$. To form a perfect square $(x^2 + 8)^2$, add and subtract the middle term $2(x^2)(8) = 16x^2$:
   $$x^4 + 64 = (x^2 + 8)^2 - 16x^2 = (x^2 + 8)^2 - (4x)^2$$
2. Apply difference of squares $A^2 - B^2 = (A-B)(A+B)$:
   $$x^4 + 64 = \\mathbf{(x^2 - 4x + 8)(x^2 + 4x + 8)}$$
3. Check discriminants: $\\Delta = (-4)^2 - 4(1)(8) = -16 < 0$, so neither quadratic factors further over $\\mathbb{R}$.

**Example B — Rational Expression Simplification:**
Simplify completely and state restrictions: $\\frac{x^3 - 27}{x^2 - 9} \\cdot \\frac{x + 3}{x^2 + 3x + 9} - \\frac{x^2 - 4}{x^2 - 2x}$.
1. Factor every part:
   $$\\frac{(x-3)(x^2+3x+9)}{(x-3)(x+3)} \\cdot \\frac{x+3}{x^2+3x+9} - \\frac{(x-2)(x+2)}{x(x-2)}$$
2. Cancel entire matching factors (with $x \\ne 3, -3, 0, 2$):
   $$= 1 - \\frac{x+2}{x} = \\frac{x - (x+2)}{x} = \\mathbf{-\\frac{2}{x}}, \\qquad x \\notin \\{-3, 0, 2, 3\\}$$

### Extended Practice Problems (with Full Solutions)
1. **Practice 1:** Factorise completely: $8a^3 - 27b^3 - 2a + 3b$.
   - *Solution:* Group as $(2a)^3 - (3b)^3 - (2a - 3b) = (2a-3b)(4a^2+6ab+9b^2) - (2a-3b) = \\mathbf{(2a-3b)(4a^2+6ab+9b^2-1)}$.
2. **Practice 2:** Given $x - \\frac{1}{x} = 4$, find $x^4 + \\frac{1}{x^4}$.
   - *Solution:* Square once: $x^2 - 2 + \\frac{1}{x^2} = 16 \\implies x^2 + \\frac{1}{x^2} = 18$. Square again: $x^4 + 2 + \\frac{1}{x^4} = 324 \\implies \\mathbf{x^4 + \\frac{1}{x^4} = 322}$.`,
    extraObjectives: [
      'Apply the Sophie Germain identity and cyclic cubic identity $a^3+b^3+c^3-3abc$ to factor complex expressions.',
      'Always state excluded domain values when simplifying algebraic fractions.',
    ],
    extraEquations: [
      { label: 'Sum/Difference of Cubes (SOAP)', expression: 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)' },
      { label: 'Cyclic Cubic Identity', expression: 'a^3+b^3+c^3-3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)' },
    ],
  },

  'mth101-t04': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Indices and Logarithms (All Question Types & Traps)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Transformation / Law | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| Equation has **same base** terms added, e.g. $2^{x+1} + 2^x = 12$ | Factor out the common power $2^x(2+1) = 12 \\implies 2^x=4 \\implies x=2$ | Trying to take $\\log$ of a **sum** term by term ($\\log(a+b) \\ne \\log a + \\log b$!). |
| Equation has **$a^{2x} + b\\cdot a^x + c = 0$** (hidden quadratic!) | Substitute $u = a^x$ ($u>0$), solve quadratic for $u$, **reject any $u \\le 0$**, then solve $a^x = u$ | Forgetting to reject $u \\le 0$ (since $a^x > 0$ for all real $x$ when $a > 0$!). |
| Logs with **different bases**, e.g. $\\log_2 x + \\log_4 x = 6$ | Convert all logs to one base via $\\log_b a = \\frac{\\log_c a}{\\log_c b}$ (here $\\log_4 x = \\frac{1}{2}\\log_2 x$) | Adding logs with unequal bases directly! |
| Log equation with variable inside the **argument or base** | Always check **domain restrictions** ($\\text{argument} > 0$, $\\text{base} > 0$, $\\text{base} \\ne 1$) and **reject extraneous roots**! | Keeping a root like $x = -3$ that makes $\\log(x+1)$ undefined! |
| Simultaneous equations like $2^x \\cdot 3^y = 36$ and $2^{x-1} \\cdot 3^{y+1} = 54$ | Factor RHS into prime powers ($36=2^2\\cdot 3^2$, $54=2^1\\cdot 3^3$) and equate exponents — OR let $p=2^x, q=3^y$ | Missing that prime factorisation turns exponential systems into instant linear equations! |

### Additional Exam-Grade Worked Examples
**Example A — Disguised Quadratic with Extraneous Root:**
Solve $3^{2x+1} - 28(3^x) + 9 = 0$.
1. Rewrite $3^{2x+1} = 3 \\cdot (3^x)^2$. Let $u = 3^x > 0$:
   $$3u^2 - 28u + 9 = 0 \\implies (3u - 1)(u - 9) = 0 \\implies u = \\frac{1}{3} \\text{ or } u = 9$$
2. Both values are positive ($>0$), so convert back:
   - $3^x = \\frac{1}{3} = 3^{-1} \\implies \\mathbf{x = -1}$
   - $3^x = 9 = 3^2 \\implies \\mathbf{x = 2}$

**Example B — Multi-Base Logarithmic Equation:**
Solve $\\log_x 4 + \\log_2 x = 3$, for $x > 0, x \\ne 1$.
1. Change $\\log_x 4$ to base $2$: $\\log_x 4 = \\frac{\\log_2 4}{\\log_2 x} = \\frac{2}{\\log_2 x}$.
2. Let $t = \\log_2 x$ ($t \\ne 0$ since $x \\ne 1$):
   $$\\frac{2}{t} + t = 3 \\implies t^2 - 3t + 2 = 0 \\implies (t-1)(t-2) = 0 \\implies t = 1 \\text{ or } t = 2$$
3. Back-substitute: $x = 2^1 = \\mathbf{2}$ or $x = 2^2 = \\mathbf{4}$. Both satisfy $x>0, x\\ne 1$.

### Extended Practice Problems (with Full Solutions)
1. **Practice 1:** Solve $\\log_{10}(x-3) + \\log_{10}(x+1) = \\log_{10} 5$.
   - *Solution:* Domain requires $x > 3$. Combine: $(x-3)(x+1) = 5 \\implies x^2 - 2x - 8 = 0 \\implies (x-4)(x+2)=0$. Reject $x=-2$ (outside domain $x>3$). Hence $\\mathbf{x = 4}$.
2. **Practice 2:** Prove that $\\frac{1}{\\log_a(abc)} + \\frac{1}{\\log_b(abc)} + \\frac{1}{\\log_c(abc)} = 1$.
   - *Solution:* By reciprocal law $\\frac{1}{\\log_x y} = \\log_y x$, LHS $= \\log_{abc} a + \\log_{abc} b + \\log_{abc} c = \\log_{abc}(abc) = \\mathbf{1}$. $\\square$`,
    extraEquations: [
      { label: 'Reciprocal Base Law', expression: '\\log_b a = \\frac{1}{\\log_a b} \\quad (a, b > 0,\\; a,b \\ne 1)' },
      { label: 'Power-of-Base Rule', expression: '\\log_{b^k}(a^m) = \\frac{m}{k}\\log_b a' },
    ],
  },

  'mth101-t05': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Surds (Rationalisation, Nested Roots & Equations)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Technique | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| Simplify $\\sqrt{a \\pm 2\\sqrt{b}}$ (nested/double surd) | Find positive $p, q$ with $p+q=a$ and $pq=b$; then $\\sqrt{a\\pm 2\\sqrt{b}} = \\sqrt{p} \\pm \\sqrt{q}$ (put larger first for minus!) | Choosing $\\sqrt{q}-\\sqrt{p} < 0$ when the principal square root $\\sqrt{\\cdot}$ is **always non-negative**! |
| Rationalise $\\frac{1}{a\\sqrt{x} + b\\sqrt{y} + c\\sqrt{z}}$ (3-term denominator!) | Group as $(a\\sqrt{x} + b\\sqrt{y}) + c\\sqrt{z}$ and rationalise **twice** | Trying to guess a single conjugate that kills 3 terms in one step. |
| Solve $\\sqrt{Ax+B} + \\sqrt{Cx+D} = E$ | **Isolate** one radical before squaring, square twice, **then substitute every root back into the ORIGINAL equation**! | Squaring creates **extraneous roots** — failing to check loses 2–3 marks every exam! |
| Express $\\frac{p+q\\sqrt{d}}{r+s\\sqrt{d}}$ as $A + B\\sqrt{d}$ | Multiply top & bottom by $r - s\\sqrt{d}$, expand carefully, and **separate rational & irrational parts** | Leaving the denominator unsimplified or dropping a negative sign on $s\\sqrt{d}\\cdot(-s\\sqrt{d})=-s^2 d$. |
| Solve $a + b\\sqrt{d} = c + e\\sqrt{d}$ ($a,b,c,e\\in\\mathbb{Q}$, $\\sqrt{d}$ irrational) | Equate rational parts ($a=c$) AND irrational coefficients ($b=e$) | Applying this theorem when $a,b,c,e$ are NOT explicitly rational! |

### Additional Exam-Grade Worked Examples
**Example A — Nested Square Root Without an Explicit 2:**
Express $\\sqrt{14 - 6\\sqrt{5}}$ in the form $a - b\\sqrt{5}$ ($a,b > 0$).
1. Rewrite $6\\sqrt{5} = 2 \\cdot 3\\sqrt{5} = 2\\sqrt{9\\cdot 5} = 2\\sqrt{45}$.
2. Find $p, q$ with $p + q = 14$ and $pq = 45$: $p = 9, q = 5$.
3. Since $9 > 5$, take the positive root:
   $$\\sqrt{14 - 6\\sqrt{5}} = \\sqrt{9} - \\sqrt{5} = \\mathbf{3 - \\sqrt{5}}$$
   *Check:* $(3-\\sqrt{5})^2 = 9 - 6\\sqrt{5} + 5 = 14 - 6\\sqrt{5}$. $\\checkmark$

**Example B — 3-Term Denominator Rationalisation:**
Rationalise $\\frac{1}{1 + \\sqrt{2} + \\sqrt{3}}$.
1. Group as $(1 + \\sqrt{2}) + \\sqrt{3}$ and multiply by $(1+\\sqrt{2})-\\sqrt{3}$:
   $$\\frac{1+\\sqrt{2}-\\sqrt{3}}{(1+\\sqrt{2})^2 - 3} = \\frac{1+\\sqrt{2}-\\sqrt{3}}{(1 + 2\\sqrt{2} + 2) - 3} = \\frac{1+\\sqrt{2}-\\sqrt{3}}{2\\sqrt{2}}$$
2. Multiply top and bottom by $\\sqrt{2}$:
   $$= \\frac{\\sqrt{2} + 2 - \\sqrt{6}}{4} = \\mathbf{\\frac{2 + \\sqrt{2} - \\sqrt{6}}{4}}$$

### Extended Practice Problems (with Full Solutions)
1. **Practice 1:** Solve $\\sqrt{2x+5} - \\sqrt{x+2} = 1$.
   - *Solution:* Isolate: $\\sqrt{2x+5} = 1 + \\sqrt{x+2}$. Square: $2x+5 = 1 + 2\\sqrt{x+2} + x + 2 \\implies x+2 = 2\\sqrt{x+2}$. Let $u=\\sqrt{x+2}\\ge 0$: $u^2 - 2u = 0 \\implies u=0$ or $u=2$. Thus $x+2=0 \\implies x=-2$, or $x+2=4 \\implies x=2$. Check in original: $x=-2 \\implies \\sqrt{1}-\\sqrt{0}=1\\;\\checkmark$; $x=2 \\implies \\sqrt{9}-\\sqrt{4}=3-2=1\\;\\checkmark$. Both $\\mathbf{x=-2}$ and $\\mathbf{x=2}$ are valid!`,
  },

  'mth101-t06': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Algebraic Equations (Systems, Word Problems & Higher Degree)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Solution Method | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Divide both sides by $x$" temptation (e.g. $x^2 = 5x$) | **NEVER divide by a variable expression** — move all terms to one side and factor: $x(x-5)=0$ | Dividing by $x$ silently deletes the valid root $x=0$! |
| One linear + one quadratic simultaneous system | Express $y$ in terms of $x$ from the **linear** equation, substitute into the quadratic, find BOTH $(x, y)$ pairs! | Reporting only $x$ values, or pairing $x_1$ with the wrong $y_2$! |
| Symmetric system: $x+y=s$, $xy=p$ | Form auxiliary quadratic $t^2 - st + p = 0$; its roots are $(x,y)$ and $(y,x)$! | Missing the swapped pair $(y, x)$! |
| Rational equation $\\frac{A}{x-1} + \\frac{B}{x+2} = C$ | Multiply through by LCD $(x-1)(x+2)$ and verify final roots do **not** make any denominator $0$ | Keeping an extraneous root that causes division by zero. |
| "Age / speed-distance / mixture / work-rate" word problem | Write **units clearly**, define unknowns precisely, recall rate $= \\frac{\\text{work}}{\\text{time}}$ (rates **add**, times do NOT add!) | Adding times instead of rates in pipe-filling / joint-work questions! |

### Additional Exam-Grade Worked Example
**Problem:** Solve the system: $x^2 + y^2 = 25$ and $xy = 12$.
1. Compute $(x+y)^2 = x^2 + y^2 + 2xy = 25 + 24 = 49 \\implies x + y = \\pm 7$.
2. Compute $(x-y)^2 = x^2 + y^2 - 2xy = 25 - 24 = 1 \\implies x - y = \\pm 1$.
3. Pair signs carefully (since $xy = +12 > 0$, all 4 sign combinations give distinct valid pairs!):
   - $x+y=7,\\; x-y=1 \\implies (4, 3)$; $x+y=7,\\; x-y=-1 \\implies (3, 4)$
   - $x+y=-7,\\; x-y=1 \\implies (-3, -4)$; $x+y=-7,\\; x-y=-1 \\implies (-4, -3)$
   All four solutions: $\\mathbf{\\{(4,3), (3,4), (-3,-4), (-4,-3)\\}}$.

### Pre-Exam Mastery Checklist
- Do you always check **both** candidate roots against the original denominator/radical domain?
- Can you convert a 3-variable linear system to 2 variables by eliminating the same variable twice cleanly?`,
  },

  'mth101-t07': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Inequalities (Rational Sign Tables, Moduli & AM–GM)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Method | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| Rational inequality $\\frac{P(x)}{Q(x)} \\ge k$ ($k \\ne 0$) | Move $k$ to LHS, combine into **one fraction** $\\frac{P(x)-kQ(x)}{Q(x)} \\ge 0$, then build a **sign chart** using zeros of numerator AND denominator! | Cross-multiplying by $Q(x)$ when the sign of $Q(x)$ is **unknown** (it could be negative and flip the sign!). |
| Even-power factor $(x-a)^2$ in sign chart | The factor does **NOT change sign** across $x=a$ (stays $+$ on both sides); still check whether $x=a$ itself is included or excluded! | Alternating signs blindly across every root! |
| $|f(x)| > g(x)$ vs $|f(x)| < g(x)$ | For $<$: solve $-g(x) < f(x) < g(x)$ (automatically forces $g(x)>0$). For $>$: solve $f(x) > g(x)$ **OR** $f(x) < -g(x)$! | Mixing up **AND** ($\\cap$) vs **OR** ($\\cup$) — $|x|>3$ is NEVER written as $-3 > x > 3$! |
| "Prove $a + \\frac{1}{a} \\ge 2$ for $a>0$" | Apply **AM–GM Inequality**: $\\frac{x+y}{2} \\ge \\sqrt{xy}$ (with equality iff $x=y$) — or expand $(\\sqrt{a} - 1/\\sqrt{a})^2 \\ge 0$! | Applying AM–GM when variables can be negative! |

### Additional Exam-Grade Worked Example
**Problem:** Solve $\\frac{x + 2}{x - 3} \\le 2$.
1. Move $2$ to LHS (do **NOT** cross-multiply!):
   $$\\frac{x + 2 - 2(x - 3)}{x - 3} \\le 0 \\implies \\frac{8 - x}{x - 3} \\le 0 \\iff \\frac{x - 8}{x - 3} \\ge 0$$
2. Critical points: $x = 3$ (open circle — denominator!) and $x = 8$ (closed dot — numerator!).
3. Sign test on intervals $(-\\infty, 3)$, $(3, 8)$, $(8, \\infty)$:
   - $x = 0$: $\\frac{-8}{-3} > 0\\;\\checkmark$
   - $x = 5$: $\\frac{-3}{2} < 0\\;\\times$
   - $x = 10$: $\\frac{2}{7} > 0\\;\\checkmark$
4. Final interval: $\\mathbf{(-\\infty, 3) \\cup [8, \\infty)}$.

### Pre-Exam Mastery Checklist
- Can you solve $\\frac{x-1}{x+2} > \\frac{x+3}{x-4}$ without cross-multiplying?
- Can you solve $|2x - 1| \\ge |x + 4|$ by squaring both sides in 4 clean lines?`,
  },

  'mth101-t08': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Functions and Relations (Domain, Range, Bijections & Inverses)

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Rule / Proof Strategy | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Find the **domain** of $f(x)$" | Intersect: (1) denominator $\\ne 0$, (2) even root radicand $\\ge 0$, (3) $\\log$ argument $> 0$ | Writing $\\ge 0$ inside a denominator square root $\\frac{1}{\\sqrt{x-2}}$ (must be strictly $x>2$!). |
| "Find the **range** of $f(x) = \\frac{ax+b}{cx+d}$" | Set $y = f(x)$, solve for $x$ in terms of $y$, and find values of $y$ where $x$ is defined! | Guessing by plugging 2–3 random numbers instead of solving for $x(y)$! |
| "Prove $f$ is **injective (one-to-one)**" | Assume $f(x_1) = f(x_2)$ and deduce strictly $x_1 = x_2$ | Giving one numerical example — one example proves nothing (counterexamples disprove, algebra proves!). |
| "Prove $f$ is **surjective (onto)**" | Take an arbitrary $y$ in the **codomain**, solve $y=f(x)$ for $x$, prove that $x$ lies in the **domain** AND $f(x)=y$ | Ignoring the stated codomain ($f:\\mathbb{R}\\to\\mathbb{R}$ vs $f:\\mathbb{R}\\to[0,\\infty)$). |
| "Find $(g \\circ f)^{-1}(x)$" | **Shoes-and-socks rule:** $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ (reverse the order!) | Computing $g^{-1} \\circ f^{-1}$ in the wrong order! |
| "Classify $f$ as **even / odd / neither**" | Compute $f(-x)$: if $= f(x)$ (**even**, $y$-axis sym.); if $= -f(x)$ (**odd**, origin sym.); else **neither** | Assuming every polynomial with even degree is even (e.g., $x^2+x$ is **neither**!). |

### Additional Exam-Grade Worked Example
**Problem:** Let $f: \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{3\\}$ be $f(x) = \\frac{3x + 1}{x - 2}$. Prove $f$ is bijective and find $f^{-1}(x)$.
1. **Injective:** Suppose $f(x_1) = f(x_2)$:
   $$\\frac{3x_1+1}{x_1-2} = \\frac{3x_2+1}{x_2-2} \\implies 3x_1x_2 - 6x_1 + x_2 - 2 = 3x_1x_2 - 6x_2 + x_1 - 2 \\implies -7x_1 = -7x_2 \\implies x_1 = x_2 \\quad \\checkmark$$
2. **Surjective & Inverse:** Set $y = \\frac{3x+1}{x-2} \\implies yx - 2y = 3x + 1 \\implies x(y-3) = 2y + 1 \\implies x = \\frac{2y+1}{y-3}$.
   Since $y \\ne 3$, $x$ exists in $\\mathbb{R}$. Check $x \\ne 2$: if $\\frac{2y+1}{y-3} = 2 \\implies 2y+1 = 2y-6 \\implies 1=-6$ (impossible!). Hence $x \\in \\mathbb{R}\\setminus\\{2\\}$ and $f(x)=y$. $\\checkmark$
3. Therefore $f$ is **bijective**, with $\\mathbf{f^{-1}(x) = \\frac{2x+1}{x-3}}$ ($x \\ne 3$).

### Extended Practice Problem
- **Practice:** Determine whether $R = \\{(a,b)\\in\\mathbb{Z}\\times\\mathbb{Z} : 3 \\mid (a-b)\\}$ is an equivalence relation.
  - *Solution:* **Reflexive:** $a-a=0=3(0)\\;\\checkmark$. **Symmetric:** $a-b=3k \\implies b-a=3(-k)\\;\\checkmark$. **Transitive:** $a-b=3k,\\; b-c=3m \\implies a-c=3(k+m)\\;\\checkmark$. Yes, it partitions $\\mathbb{Z}$ into 3 congruence classes $[0], [1], [2]$.`,
  },

  'mth101-t09': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Coordinate Geometry (Lines, Angles, Distances & Circles)

### Full Conceptual Breakdown
Coordinate geometry converts visual geometry into airtight algebra. Every problem hinges on **four core building blocks**:
1. **Distance & Section Formula:** For $A(x_1,y_1)$ and $B(x_2,y_2)$, a point $P$ dividing $AB$ **internally** in ratio $m:n$ is $\\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n}\\right)$ (notice the *cross-multiplication*: $m$ multiplies $B$, $n$ multiplies $A$!). For **external** division, replace $n$ with $-n$.
2. **Slope & Angle Between Two Lines:** If lines have gradients $m_1, m_2$, the acute angle $\\theta$ between them satisfies $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$. Notice the two special cases: $m_1 = m_2$ (parallel, $\\theta=0^\\circ$) and $m_1 m_2 = -1$ (perpendicular, denominator $=0 \\implies \\theta=90^\\circ$).
3. **Perpendicular Distance from Point $(x_0, y_0)$ to Line $Ax + By + C = 0$:**
   $$d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$$
   *(Always rearrange the line to $= 0$ form first!)* This single formula solves **tangent-to-circle conditions** instantly: a line is tangent to a circle iff $d(\\text{centre}, \\text{line}) = r$!
4. **Conic Quick-Check (General 2nd-degree circle equation):** $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $r = \\sqrt{g^2 + f^2 - c}$ (must have $g^2 + f^2 - c > 0$ for a real circle; $=0$ is a point circle; $<0$ is imaginary!).

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Formula / Approach | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "Show three points $A, B, C$ are collinear" | Show $m_{AB} = m_{BC}$ (or area of $\\triangle ABC = 0$) | Forgetting to check vertical lines (where slope is undefined!). |
| "Find equation of perpendicular bisector of $AB$" | Step 1: Midpoint $M$. Step 2: $m_\\perp = -1/m_{AB}$. Step 3: $y-y_M = m_\\perp(x-x_M)$. | Using $m_{AB}$ instead of $-1/m_{AB}$, or passing through $A$ instead of $M$! |
| "Find equation of circle through **3 non-collinear points**" | Substitute all 3 points into $x^2+y^2+2gx+2fy+c=0$ and solve the 3 linear equations for $g, f, c$ | Arithmetic slips when subtracting equations — always plug all 3 points back in to check! |
| "Prove two circles touch externally / internally / intersect / don't meet" | Compute centre distance $d = |C_1C_2|$: **External:** $d=r_1+r_2$; **Internal:** $d=|r_1-r_2|$; **Intersect:** $|r_1-r_2|<d<r_1+r_2$; **Disjoint:** $d>r_1+r_2$ | Forgetting the **radical axis** (common chord) is simply $S_1 - S_2 = 0$ (after equalizing $x^2, y^2$ coefficients to $1$!). |
| "Length of tangent from external point $P(x_1,y_1)$ to circle $S=0$" | $L = \\sqrt{S(x_1, y_1)} = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}$ | Using $L$ when the coefficients of $x^2, y^2$ aren't normalized to $1$! |

### Additional Exam-Grade Worked Examples
**Example A — Finding Tangents From a Point to a Circle:**
Find the equations of the two tangents from $(0, 0)$ to the circle $x^2 + y^2 - 6x - 8y + 20 = 0$.
1. Centre $C(3, 4)$, radius $r = \\sqrt{3^2 + 4^2 - 20} = \\sqrt{5}$.
2. Any line through $(0,0)$ is $y = mx$, i.e., $mx - y = 0$.
3. Tangency condition $d(C, \\text{line}) = r$:
   $$\\frac{|3m - 4|}{\\sqrt{m^2 + 1}} = \\sqrt{5} \\implies (3m-4)^2 = 5(m^2+1) \\implies 9m^2 - 24m + 16 = 5m^2 + 5$$
   $$4m^2 - 24m + 11 = 0 \\implies (2m - 1)(2m - 11) = 0 \\implies m = \\frac{1}{2} \\text{ or } m = \\frac{11}{2}$$
4. Tangents: $\\mathbf{y = \\frac{1}{2}x}$ (i.e. $x - 2y = 0$) and $\\mathbf{y = \\frac{11}{2}x}$ (i.e. $11x - 2y = 0$).

**Example B — Orthogonality of Two Circles:**
Two circles $S_1, S_2$ intersect **orthogonally** (at $90^\\circ$) iff $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ (equivalently $d^2 = r_1^2 + r_2^2$).
Verify whether $x^2+y^2-4x-6y+9=0$ and $x^2+y^2+2x-2y-7=0$ are orthogonal:
- Circle 1: $g_1=-2, f_1=-3, c_1=9$. Circle 2: $g_2=1, f_2=-1, c_2=-7$.
- LHS $= 2(-2)(1) + 2(-3)(-1) = -4 + 6 = 2$. RHS $= c_1 + c_2 = 9 + (-7) = 2$.
- Since LHS $=$ RHS, they **intersect orthogonally**!

### Extended Practice Problem (with Solution)
- Find the acute angle between $3x - y + 5 = 0$ and $2x + y - 4 = 0$.
  - *Solution:* $m_1 = 3$, $m_2 = -2$. $\\tan\\theta = \\left|\\frac{3-(-2)}{1+3(-2)}\\right| = \\left|\\frac{5}{-5}\\right| = 1 \\implies \\mathbf{\\theta = 45^\\circ}$.`,
    extraEquations: [
      { label: 'Point-to-Line Distance', expression: 'd = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}' },
      { label: 'Orthogonal Circles Condition', expression: '2g_1g_2 + 2f_1f_2 = c_1 + c_2' },
    ],
  },

  'mth101-t10': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Quadratic Equations (Roots, Vieta, Sign & Range Theory)

### Full Conceptual Breakdown: Everything Examiners Test Beyond the Quadratic Formula
1. **Nature of Roots (Discriminant $\\Delta = b^2 - 4ac$):**
   - $\\Delta > 0$: two distinct real roots (furthermore, if $a,b,c\\in\\mathbb{Q}$ and $\\Delta$ is a **perfect square**, the roots are **rational**!).
   - $\\Delta = 0$: equal / repeated real roots ($x = -\\frac{b}{2a}$), graph is **tangent** to the $x$-axis!
   - $\\Delta < 0$: complex conjugate roots $p \\pm qi$.
2. **Sign of a Quadratic Expression for ALL Real $x$:**
   - $ax^2 + bx + c > 0$ for **all** $x \\in \\mathbb{R}$ $\\iff a > 0$ **AND** $\\Delta < 0$.
   - $ax^2 + bx + c < 0$ for **all** $x \\in \\mathbb{R}$ $\\iff a < 0$ **AND** $\\Delta < 0$.
3. **Symmetric Functions of Roots ($\\alpha + \\beta = -b/a,\\; \\alpha\\beta = c/a$):**
   - $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$
   - $\\alpha^3 + \\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta)$
   - $(\\alpha - \\beta)^2 = (\\alpha+\\beta)^2 - 4\\alpha\\beta = \\frac{\\Delta}{a^2}$
   - $\\alpha^4 + \\beta^4 = (\\alpha^2+\\beta^2)^2 - 2(\\alpha\\beta)^2$
4. **Condition for a Common Root** between $a_1x^2+b_1x+c_1=0$ and $a_2x^2+b_2x+c_2=0$:
   $$(c_1a_2 - c_2a_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1)$$

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Trick | Critical Pitfall to Avoid |
| :--- | :--- | :--- |
| "If $\\alpha, \\beta$ are roots of $ax^2+bx+c=0$, form the equation with roots $f(\\alpha), f(\\beta)$" | **Method 1 (Vieta):** compute sum $S$ & product $P \\implies x^2 - Sx + P = 0$. **Method 2 (Substitution — faster for linear/reciprocal shifts!):** let $y = f(\\alpha) \\implies \\alpha = g(y)$, substitute into $a\\alpha^2+b\\alpha+c=0$! | Sign error in $x^2 - Sx + P = 0$ (sum has a **MINUS**, product has a **PLUS**!). |
| "Find the range of $y = \\frac{x^2+px+q}{x^2+rx+s}$ for real $x$" | Cross-multiply to form a quadratic in $x$ with coefficients involving $y$, then enforce **$\\Delta_x \\ge 0$**! | Forgetting to check the special case where the leading $x^2$ coefficient vanishes! |
| "One root is $k$ times the other" ($\\beta = k\\alpha$) | Sum gives $(1+k)\\alpha = -b/a$, product gives $k\\alpha^2 = c/a$; eliminate $\\alpha \\implies kb^2 = (1+k)^2 ac$ | Forgetting the root relation gives $k$ cleanly without ever touching $\\sqrt{\\Delta}$! |
| "One root exceeds the other by $d$" ($|\\alpha - \\beta| = d$) | Square both sides: $(\\alpha+\\beta)^2 - 4\\alpha\\beta = d^2$ | Leaving out the $\\pm$ sign when solving for an unknown parameter! |

### Additional Exam-Grade Worked Examples
**Example A — Finding the Exact Range of a Rational Quadratic Function:**
Prove that for real $x$, the expression $y = \\frac{x^2 - 3x + 4}{x^2 + 3x + 4}$ lies strictly between $\\frac{1}{7}$ and $7$ (inclusive: $\\frac{1}{7} \\le y \\le 7$).
1. Cross-multiply (note denominator $x^2+3x+4$ has $\\Delta=9-16<0$, so it is always $>0$!):
   $$y(x^2 + 3x + 4) = x^2 - 3x + 4 \\implies (y - 1)x^2 + 3(y + 1)x + 4(y - 1) = 0$$
2. For real $x$, enforce $\\Delta \\ge 0$:
   $$[3(y+1)]^2 - 4(y-1)\\cdot 4(y-1) \\ge 0 \\implies 9(y+1)^2 - 16(y-1)^2 \\ge 0$$
3. Factor as difference of squares $[3(y+1) - 4(y-1)][3(y+1) + 4(y-1)] \\ge 0$:
   $$(7 - y)(7y - 1) \\ge 0 \\implies (y - 7)(7y - 1) \\le 0 \\implies \\mathbf{\\frac{1}{7} \\le y \\le 7}$$
4. Check boundary $y=1$: gives $6x=0 \\implies x=0$ (valid real $x$). Proven! $\\square$

**Example B — Forming a New Equation by Substitution:**
If $\\alpha, \\beta$ are roots of $2x^2 - 5x + 3 = 0$, find the equation with roots $\\frac{1}{\\alpha+1}$ and $\\frac{1}{\\beta+1}$.
- Let $y = \\frac{1}{x+1} \\implies x + 1 = \\frac{1}{y} \\implies x = \\frac{1-y}{y}$.
- Substitute into $2x^2 - 5x + 3 = 0$:
  $$2\\left(\\frac{1-y}{y}\\right)^2 - 5\\left(\\frac{1-y}{y}\\right) + 3 = 0$$
- Multiply by $y^2$: $2(1-2y+y^2) - 5y(1-y) + 3y^2 = 0 \\implies (2+5+3)y^2 + (-4-5)y + 2 = 0 \\implies \\mathbf{10x^2 - 9x + 2 = 0}$.

### Extended Practice Problem (with Solution)
- Find the values of $k$ for which $(k+1)x^2 - 2(k+3)x + (k+8) = 0$ has equal roots.
  - *Solution:* $\\Delta = 0 \\implies 4(k+3)^2 - 4(k+1)(k+8) = 0 \\implies (k^2+6k+9) - (k^2+9k+8) = 0 \\implies -3k + 1 = 0 \\implies \\mathbf{k = \\frac{1}{3}}$.`,
    extraEquations: [
      { label: 'Root-Ratio Shortcut', expression: '\\beta = k\\alpha \\implies kb^2 = (1+k)^2 ac' },
      { label: 'Always-Positive Quadratic', expression: 'ax^2+bx+c > 0\\;\\forall x\\in\\mathbb{R} \\iff a > 0 \\text{ and } \\Delta < 0' },
    ],
  },
};
