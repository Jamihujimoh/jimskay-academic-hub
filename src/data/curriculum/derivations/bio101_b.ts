export const BIO101_DERIVATIONS_B: Record<string, string> = {
  'bio101-t13': `
---

## Expanded Conceptual Guide, Quantitative Accounting & Step-by-Step Worked Examples

### 1. Coupling Light Reactions to the Calvin Cycle (Deep Conceptual Explanation)
$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$
**Critical truth**: The $\\text{O}_2$ released comes **100% from splitting $\\text{H}_2\\text{O}$ (photolysis)** at Photosystem II — NOT from $\\text{CO}_2$!
- **Light-dependent stage (thylakoid membrane)**: Non-cyclic photophosphorylation yields **ATP, NADPH, and $\\text{O}_2$**. Cyclic (PS I only) makes **extra ATP only** (no NADPH, no $\\text{O}_2$).
- **Calvin cycle (stroma)**: Fixes $\\text{CO}_2$ via **RuBisCO** into 3-PGA $\\to$ reduces using ATP & NADPH into **G3P** $\\to$ regenerates **RuBP** using more ATP.

### 2. Step-by-Step ATP/NADPH Accounting for 1 Glucose Molecule
To synthesise **1 molecule of glucose** ($\\text{C}_6\\text{H}_{12}\\text{O}_6$), the Calvin cycle must fix **$6\\text{ CO}_2$** (6 turns):
1. **Reduction phase**: $6\\text{ CO}_2 \\to 12\\text{ 3-PGA} \\to 12\\text{ G3P}$ consumes **$12\\text{ ATP} + 12\\text{ NADPH}$**.
2. **Net export**: $2\\text{ G3P}$ leave to form $1$ glucose; $10\\text{ G3P}$ stay.
3. **Regeneration phase**: $10\\text{ G3P}$ (30 carbons) regenerate $6\\text{ RuBP}$ (30 carbons), consuming **$6\\text{ ATP}$**.
- **Grand total per glucose**: **$18\\text{ ATP}$ + $12\\text{ NADPH}$**! (Why cyclic electron flow is needed: non-cyclic produces ATP:NADPH $\\approx 1:1$, whereas Calvin demands **$3:2$**!)

### 3. Step-by-Step Worked Example: Limiting Factor Analysis
**Problem**: In bright noon sunlight, raising $\\text{CO}_2$ concentration from $400\\text{ ppm}$ to $800\\text{ ppm}$ doubles the photosynthetic rate of a C3 plant, whereas raising light intensity further has zero effect. At midnight, raising $\\text{CO}_2$ has zero effect. Explain both using **Blackman's Law of Limiting Factors**.
- **Noon**: Light is already *saturating* (plateau), so **$\\text{CO}_2$ concentration** (or temperature) is the limiting factor; adding $\\text{CO}_2$ increases RuBisCO carboxylation and suppresses wasteful photorespiration.
- **Midnight**: Light is **zero**, so no ATP/NADPH is made for the Calvin cycle — light is strictly limiting, so extra $\\text{CO}_2$ cannot be fixed!

**Common Mistake**: Saying the "dark reaction" happens only at night — it requires light-generated ATP & NADPH, so it runs **during the day** alongside the light reactions!
`,

  'bio101-t14': `
---

## Expanded Conceptual Guide, Exact ATP Accounting & Step-by-Step Worked Examples

### 1. Four Stages of Aerobic Respiration (Deep Conceptual Explanation)
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ATP}$$
Where does each stage run?
1. **Glycolysis (cytosol, anaerobic!)**: Glucose ($6\\text{C}$) $\\to 2$ pyruvate ($3\\text{C}$).
2. **Link reaction (mitochondrial matrix)**: $2$ pyruvate $\\to 2$ acetyl-CoA ($2\\text{C}$) $+ 2\\text{CO}_2$.
3. **Krebs / Citric Acid cycle (matrix)**: $2$ acetyl-CoA completely oxidised $\\to 4\\text{CO}_2$.
4. **Oxidative phosphorylation / ETC (inner mitochondrial membrane / cristae)**: **$\\text{O}_2$ is the final electron acceptor** (forming $\\text{H}_2\\text{O}$!), driving chemiosmotic ATP synthase.

### 2. Complete Step-by-Step ATP Accounting Table (Modern Yield: $1\\text{ NADH} = 2.5\\text{ ATP}$, $1\\text{ FADH}_2 = 1.5\\text{ ATP}$)
| Stage | Direct ATP | NADH | $\\text{FADH}_2$ | ATP from ETC | Total ATP |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Glycolysis | $+2$ | $2$ | $0$ | $3$ or $5^*$ | $5$ or $7$ |
| Link reaction ($\\times 2$) | $0$ | $2$ | $0$ | $5$ | $5$ |
| Krebs cycle ($\\times 2$) | $+2$ | $6$ | $2$ | $15 + 3 = 18$ | $20$ |
| **Grand Total** | **$4$** | **$10$** | **$2$** | **$26$ or $28$** | **$30$ or $32$** |

(*Classic textbook convention using $3\\text{ ATP/NADH}$ and $2\\text{ ATP/FADH}_2$ gives **$36$ or $38\\text{ ATP}$**.)

### 3. Step-by-Step Worked Example: Respiratory Quotient (RQ) Calculation
**Problem**: Calculate the Respiratory Quotient ($\\text{RQ} = \\frac{\\text{CO}_2\\text{ produced}}{\\text{O}_2\\text{ consumed}}$) for complete oxidation of the fatty acid palmitic acid ($\\text{C}_{16}\\text{H}_{32}\\text{O}_2$).

**Step 1 — Balance the combustion equation**:
- Carbon: $16\\text{ C} \\implies 16\\text{ CO}_2$.
- Hydrogen: $32\\text{ H} \\implies 16\\text{ H}_2\\text{O}$.
- Oxygen needed on RHS: $16(2) + 16(1) = 48\\text{ O}$ atoms. Subtract the $2\\text{ O}$ already inside palmitic acid $\\implies 46\\text{ O} = 23\\text{ O}_2$.
$$\\text{C}_{16}\\text{H}_{32}\\text{O}_2 + 23\\text{O}_2 \\longrightarrow 16\\text{CO}_2 + 16\\text{H}_2\\text{O}$$

**Step 2 — Compute RQ**:
$$\\text{RQ} = \\frac{16}{23} \\approx 0.70$$
Benchmark: **Carbohydrate $\\approx 1.0$**, **Protein $\\approx 0.8$**, **Fat/Lipid $\\approx 0.7$**, **Anaerobic fermentation $> 1.0$** (infinite when $\\text{O}_2 = 0$!).

**Common Mistake**: Thinking glycolysis occurs in the mitochondria — it runs strictly in the **cytosol** and needs **no $\\text{O}_2$**!
`,

  'bio101-t15': `
---

## Expanded Conceptual Guide, Ploidy Tracking & Step-by-Step Worked Examples

### 1. Mitosis vs. Meiosis — Exact Chromosome & Chromatids Tracking (Deep Conceptual Explanation)
Track **two** numbers separately so you never get trapped in MCQs:
- **Chromosome number ($n$ or $2n$)**: count the number of **centromeres**.
- **DNA mass ($C$)**: amount of DNA per haploid set ($2C \\to 4C$ during **S-phase**!).

| Phase (starting $2n = 46, 2C$) | Chromosomes | Chromatids / DNA | Key Event |
| :--- | :---: | :---: | :--- |
| G1 (before S) | $46$ | $46$ ($2C$) | Cell growth |
| G2 / Prophase I | $46$ | $92$ ($4C$) | Crossing over (pachytene!) |
| End of **Meiosis I** | **$23$** ($n$) | $46$ ($2C$) | **Homologs** separated (reduction!) |
| End of **Meiosis II** | **$23$** ($n$) | **$23$** ($C$) | **Sister chromatids** separated |
| End of **Mitosis** | **$46$** ($2n$) | $46$ ($2C$) | Genetically identical daughters |

### 2. First-Principles Derivation: Independent Assortment Combinations ($2^n$)
Each homologous pair aligns on the metaphase I plate independently in $2$ equally likely orientations (maternal-left/paternal-right or vice versa). With $n$ chromosome pairs, total possible gamete combinations (ignoring crossing over!) = **$2^n$**.
- Humans ($n = 23$): $2^{23} = 8{,}388{,}608$ distinct gametes per parent!
- Random fertilisation squares that: $2^{23} \\times 2^{23} \\approx 7.0 \\times 10^{13}$ possible zygotes — **before** counting crossing over!

### 3. Step-by-Step Worked Example: Nondisjunction
**Problem**: A diploid cell ($2n = 8$) undergoes meiosis, and **one homologous pair fails to separate during Anaphase I** (all other divisions proceed normally). List the exact chromosome counts in all 4 resulting gametes!
- **Meiosis I**: Instead of $(4, 4)$, daughter cells receive **$5$** and **$3$**.
- **Meiosis II** (sister chromatids split normally): gametes are **$5, 5, 3, 3$** (two $n+1$ disomic, two $n-1$ nullisomic — **zero normal gametes!**).
- Compare with nondisjunction in *Meiosis II*: produces **$4, 4, 5, 3$** (**two normal gametes**!).

**Common Mistake**: Saying DNA doubles during prophase — replication happens exclusively in **S-phase of interphase**, *before* mitosis/meiosis begins!
`,

  'bio101-t16': `
---

## Expanded Conceptual Guide, Probability Rules & Step-by-Step Worked Examples

### 1. Mendel's Laws & Product/Sum Probability Rules (Deep Conceptual Explanation)
- **Law of Segregation (1st Law)**: Two alleles for a trait separate into different gametes during meiosis I.
- **Law of Independent Assortment (2nd Law)**: Unlinked genes on *different* chromosomes (or far apart on the same one) assort independently.
- **Key probability rules** (vastly faster than drawing huge $4\\times 4$ Punnett squares!):
  - **AND** (both independent events occur): **Multiply** ($P(A \\text{ and } B) = P(A) \\times P(B)$).
  - **OR** (mutually exclusive events): **Add** ($P(A \\text{ or } B) = P(A) + P(B)$).

### 2. Step-by-Step Worked Example: Multi-Gene Cross Without a Giant Punnett Square
**Problem**: Two parents have genotypes **$AaBbCc \\times aaBbCc$** (complete dominance, all 3 genes unlinked). Find the exact probability of producing an offspring with phenotype **$A\\_B\\_cc$** (dominant for A, dominant for B, recessive for C).

**Step 1 — Solve each gene locus independently (tiny $2\\times 2$ crosses!)**:
- $Aa \\times aa \\implies \\frac{1}{2} Aa,\\; \\frac{1}{2} aa \\implies P(A\\_) = \\frac{1}{2}$.
- $Bb \\times Bb \\implies \\frac{1}{4} BB,\\; \\frac{1}{2} Bb,\\; \\frac{1}{4} bb \\implies P(B\\_) = \\frac{3}{4}$.
- $Cc \\times Cc \\implies \\frac{1}{4} CC,\\; \\frac{1}{2} Cc,\\; \\frac{1}{4} cc \\implies P(cc) = \\frac{1}{4}$.

**Step 2 — Multiply independent probabilities (AND rule)**:
$$P(A\\_B\\_cc) = \\frac{1}{2} \\times \\frac{3}{4} \\times \\frac{1}{4} = \\frac{3}{32} \\approx 9.38\\%$$

**Common Mistake**: Mixing up **phenotypic** ratio ($3:1$ or $9:3:3:1$) with **genotypic** ratio ($1:2:1$)! And always verify whether a cross is *incomplete dominance* (gives $1:2:1$ phenotype ratio) or *co-dominance* (ABO blood group: $I^A I^B = AB$).
`,

  'bio101-t17': `
---

## Expanded Conceptual Guide, Hardy–Weinberg Derivation & Step-by-Step Worked Examples

### 1. Why Allele Frequencies Stay Constant in an Ideal Population (Deep Conceptual Explanation)
Evolution is a change in **allele frequencies** in a gene pool across generations. The **Hardy–Weinberg (HW) equilibrium** serves as the **null model** (zero evolution!) requiring 5 strict conditions: (1) No mutation; (2) Random mating; (3) No natural selection; (4) Very large population (no genetic drift); (5) No gene flow (migration).

### 2. First-Principles Derivation: $p^2 + 2pq + q^2 = 1$
Let dominant allele $A$ have frequency $p$ and recessive allele $a$ have frequency $q$, with $p + q = 1$. Under random mating (squaring the gamete pool!):
$$(p + q)^2 = p^2 + 2pq + q^2 = 1$$
- $p^2$ = frequency of homozygous dominant ($AA$).
- $2pq$ = frequency of heterozygotes/carriers ($Aa$ — **factor of 2** because you can draw $A$ from mum & $a$ from dad, OR $a$ from mum & $A$ from dad!).
- $q^2$ = frequency of homozygous recessive ($aa$).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: In a large West African population in HW equilibrium, **$4\\%$** ($0.04$) of individuals have sickle-cell anaemia ($Hb^S Hb^S$, autosomal recessive). Find:
(a) allele frequencies $q$ ($Hb^S$) and $p$ ($Hb^A$);
(b) percentage of **carriers** ($Hb^A Hb^S$ heterozygotes — note malaria resistance!).

**Step 1 — ALWAYS start with $q^2$ (the ONLY directly observable genotype!)**:
$$q^2 = 0.04 \\implies q = \\sqrt{0.04} = 0.20$$

**Step 2 — Find $p$ from $p + q = 1$**:
$$p = 1 - 0.20 = 0.80$$

**Step 3 — Compute carrier frequency $2pq$**:
$$2pq = 2(0.80)(0.20) = 0.32 = \\mathbf{32\\%}$$
**Sanity check**: $p^2 + 2pq + q^2 = 0.80^2 + 0.32 + 0.04 = 0.64 + 0.32 + 0.04 = 1.00$ ✓

**Common Mistake**: Setting $q = 0.04$ directly instead of $q^2 = 0.04$! Remember $4\\%$ counts *people* (diploid genotypes), not individual alleles!
`,

  'bio101-t18': `
---

## Expanded Conceptual Guide, Ecological Energy Rule & Step-by-Step Worked Examples

### 1. Energy Flows One-Way; Nutrients Cycle (Deep Conceptual Explanation)
- **Energy**: enters as sunlight $\\to$ chemical bonds $\\to$ exits as irrecoverable **metabolic heat** (Second Law of Thermodynamics!). Therefore trophic levels form a strictly upright **energy pyramid**.
- **Nutrients (C, N, P, $\\text{H}_2\\text{O}$)**: finite atoms recycled endlessly by **decomposers** (fungi, bacteria).
- **Lindeman's 10% Rule**: Only $\\sim 10\\%$ of energy transfers from one trophic level to the next; $\\sim 90\\%$ is lost via respiration, heat, movement, and undigested material — limiting food chains to 4–5 links!

### 2. Step-by-Step Worked Example: Trophic Energy & Biomagnification
**Problem**: Grass in a savanna ecosystem captures **$1{,}500{,}000\\text{ kJ}$** of Net Primary Productivity (NPP). Calculate energy available to (a) grasshoppers (primary consumers), (b) lizards (secondary), and (c) hawks (tertiary), assuming **10% transfer efficiency**. Explain why DDT concentration *increases* up the same chain!

**Step 1 — Apply 10% transfer step-by-step**:
- Producers (grass): $1{,}500{,}000\\text{ kJ}$
- Primary consumers (grasshoppers): $10\\% \\times 1{,}500{,}000 = 150{,}000\\text{ kJ}$
- Secondary consumers (lizards): $10\\% \\times 150{,}000 = 15{,}000\\text{ kJ}$
- Tertiary consumers (hawks): $10\\% \\times 15{,}000 = \\mathbf{1{,}500\\text{ kJ}}$ (only **$0.1\\%$** of producer energy!)

**Step 2 — Biomagnification**:
Fat-soluble persistent toxins (DDT, mercury) are **NOT** respired or excreted. Because each predator must eat roughly **$10\\times$ its mass** of prey, toxin concentration multiplies up the chain — opposite to the energy pyramid!

**Common Mistake**: Confusing *bioaccumulation* (build-up inside **one** organism over time) with *biomagnification* (amplification across **successive trophic levels**!).
`,

  'bio101-t19': `
---

## Expanded Conceptual Guide, Life-Cycle Comparison & Step-by-Step Worked Examples

### 1. Asexual vs. Sexual Reproduction & Alternation of Generations (Deep Conceptual Explanation)
- **Asexual** (binary fission, budding, vegetative propagation, fragmentation): 1 parent, **mitosis only**, fast, zero gamete cost, **genetically identical clones** (great in stable environments; vulnerable to new pathogens!).
- **Sexual**: 2 parents, **meiosis + fertilisation**, slower, creates **genetic variation** (crucial in changing environments & disease arms races!).
- **Plants (Alternation of Generations)**:
  - **Gametophyte ($n$)** makes gametes by **mitosis** (NOT meiosis!).
  - Fertilisation $\\to$ **Zygote ($2n$)** $\\to$ **Sporophyte ($2n$)** makes haploid spores by **meiosis**!
  - Trend: bryophytes (mosses) = dominant gametophyte; flowering plants (angiosperms) = dominant sporophyte!

### 2. Step-by-Step Worked Example: Ploidy in Flowering-Plant Double Fertilisation
**Problem**: In an angiosperm with diploid somatic cell $2n = 24$, find the exact chromosome number of: (a) pollen tube nucleus; (b) egg cell; (c) zygote/embryo; (d) **endosperm**.
- **Step 1**: Haploid number $n = 24 / 2 = 12$.
- **Step 2**: Pollen nuclei and egg cell are haploid gametophyte cells $\\implies n = 12$.
- **Step 3**: 1st fertilisation (sperm $n$ + egg $n$) $\\to$ **Zygote = $2n = 24$**.
- **Step 4**: 2nd fertilisation (sperm $n$ + **two polar nuclei $n + n$**) $\\to$ **Endosperm = $3n = 36$** (triploid nutritive tissue!).

**Common Mistake**: Answering that plants make gametes by meiosis — plants make **spores** by meiosis and **gametes** by mitosis!
`,

  'bio101-t20': `
---

## Expanded Conceptual Guide, Population Growth Math & Step-by-Step Worked Examples

### 1. Growth Curves & Meristem vs. Animal Growth (Deep Conceptual Explanation)
- **Plants**: *Indeterminate* (lifelong) growth restricted to **meristems** (apical = primary height; vascular/cork cambium = secondary girth).
- **Animals**: Mostly *determinate* growth (stops at adult size); arthropods show **intermittent (stepped)** growth curves because they must moult (**ecdysis**) rigid exoskeletons!
- **Exponential growth**: $\\frac{dN}{dt} = rN$ (J-shaped curve; unlimited resources).
- **Logistic growth**: $\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$ (S-shaped sigmoid curve plateauing at carrying capacity **$K$**; **maximum growth rate occurs at $N = K/2$**!).

### 2. Step-by-Step Worked Example: Logistic Growth Rate Calculation
**Problem**: A bacterial culture has $r = 0.50\\text{ h}^{-1}$ and carrying capacity $K = 1000$ cells. Calculate the instantaneous growth rate $\\frac{dN}{dt}$ when (a) $N = 100$, (b) $N = 500$, and (c) $N = 1000$.
- (a) $N = 100$: $0.50(100)\\left(1 - \\frac{100}{1000}\\right) = 50(0.90) = \\mathbf{45\\text{ cells h}^{-1}}$.
- (b) $N = 500 = K/2$: $0.50(500)(1 - 0.50) = 250(0.50) = \\mathbf{125\\text{ cells h}^{-1}}$ (**maximum!**).
- (c) $N = 1000 = K$: $0.50(1000)(1 - 1) = \\mathbf{0\\text{ cells h}^{-1}}$ (equilibrium!).

**Common Mistake**: Assuming population grows fastest right before reaching $K$ — it actually slows down as $N \\to K$ and peaks strictly at **$N = K/2$**!
`,

  'bio101-t21': `
---

## Expanded Conceptual Guide, Vertebrate Evolution & Step-by-Step Worked Examples

### 1. Key Diagnostic Innovations Across Major Groups (Deep Conceptual Explanation)
Follow the **major evolutionary upgrades** rather than memorising disconnected lists:
- **Plants**: Bryophytes (non-vascular, moist land) $\\to$ Pteridophytes/ferns (**vascular tissue**, spores) $\\to$ Gymnosperms (**naked seeds**, pollen eliminates swimming sperm!) $\\to$ Angiosperms (**flowers + enclosed fruit seeds**, double fertilisation).
- **Animals**: Porifera (no true tissues) $\\to$ Cnidaria (radial symmetry, 2 germ layers) $\\to$ Platyhelminthes (bilateral, acoelomate) $\\to$ Nematoda (pseudocoelomate) $\\to$ Annelida (segmented coelomate) $\\to$ Arthropoda (jointed legs, chitin exoskeleton — largest phylum!) $\\to$ Echinodermata (deuterostomes) $\\to$ Chordata (notochord, dorsal hollow nerve cord, pharyngeal slits, post-anal tail).

### 2. Step-by-Step Worked Example: Classifying an Invertebrate Specimen
**Problem**: A specimen has bilateral symmetry, **3 pairs of jointed legs**, segmented body divided into **head, thorax, and abdomen**, chitin exoskeleton, **1 pair of antennae**, and tracheal tubes. Classify its Phylum and Class, and distinguish it from spiders.
- **Step 1**: Jointed appendages + chitin exoskeleton $\\implies$ **Phylum Arthropoda**.
- **Step 2**: 3 body regions + 6 legs (3 pairs) + 1 pair antennae + tracheae $\\implies$ **Class Insecta**.
- **Contrast with Arachnida (spiders/scorpions)**: 2 body regions (cephalothorax + abdomen), **4 pairs of legs (8)**, **NO antennae**, book lungs!

**Common Mistake**: Calling spiders or ticks "insects" — insects always have **6 legs and 3 body parts**; arachnids have **8 legs and 2 body parts**!
`,

  'bio101-t22': `
---

## Expanded Conceptual Guide, Mechanisms of Evolution & Step-by-Step Worked Examples

### 1. Darwinian Selection vs. Lamarckism (Deep Conceptual Explanation)
Natural selection acts on **pre-existing heritable variation** — it does **NOT** create mutations "on demand" because an organism needs them!
- **Three requirements for selection**: (1) Phenotypic variation; (2) Heritability; (3) Differential survival/reproductive success (**fitness** = surviving fertile offspring, *NOT* merely physical strength!).
- **Three selection modes**: **Directional** (shifts mean one way — e.g. antibiotic resistance), **Stabilising** (favours intermediate — e.g. human birth weight), **Disruptive** (favours both extremes — can drive speciation!).

### 2. Step-by-Step Worked Example: Explaining Antibiotic Resistance Correctly
**Problem**: Explain in 3 precise steps why a bacterial infection stops responding to penicillin halfway through an incomplete course of tablets.
- **Step 1 — Pre-existing variation**: Before penicillin is even taken, random mutation (or plasmid transfer) already creates a tiny subpopulation of resistant bacteria.
- **Step 2 — Selective pressure**: Penicillin kills almost all *susceptible* bacteria rapidly, freeing space and nutrients; *resistant* mutants survive and divide exponentially.
- **Step 3 — Inheritance**: Daughter cells inherit the resistance gene, so the relapse population is dominated by resistant bacteria — **not** because individual bacteria "learned to fight penicillin"!

**Common Mistake**: Writing *"the bacteria mutated in order to survive the antibiotic"* — that is **Lamarckian teleology** and loses full marks!
`,

  'bio101-t23': `
---

## Expanded Conceptual Guide, Feedback Loops & Step-by-Step Worked Examples

### 1. Negative vs. Positive Feedback (Deep Conceptual Explanation)
**Homeostasis** is dynamic constancy (not frozen stillness!) maintained around a set point by:
- **Negative feedback** (stabilises — opposes the change!): Thermoregulation (sweating/shivering), blood glucose (**insulin** lowers high glucose $\\to$ glycogen; **glucagon** raises low glucose $\\to$ glucose), osmoregulation (**ADH** opens aquaporins in kidney collecting ducts to reabsorb water).
- **Positive feedback** (amplifies — drives a process to completion!): Oxytocin during childbirth, blood clotting cascade, action potential $\\text{Na}^+$ influx, LH surge at ovulation.

### 2. Step-by-Step Worked Example: Tracing Dehydration Response
**Problem**: After running across OAU campus in hot sun without water, trace the exact 5-step hormonal loop restoring blood osmolarity.
1. **Stimulus**: Sweating removes water $\\implies$ blood volume drops, **blood osmolarity rises**.
2. **Sensor**: **Osmoreceptors in the hypothalamus** shrink and fire impulses.
3. **Integrator & Release**: Hypothalamus triggers **posterior pituitary** to secrete **ADH (vasopressin)** into blood (and activates thirst!).
4. **Effector action**: ADH inserts **aquaporin-2** channels into the **distal convoluted tubule & collecting duct**, boosting water reabsorption back into blood.
5. **Result (Negative feedback)**: Urine becomes small-volume & concentrated; blood osmolarity returns to normal $\\implies$ ADH secretion switches back down!

**Common Mistake**: Saying ADH is *produced* by the posterior pituitary — it is **synthesised in the hypothalamus** and only *stored/released* by the posterior pituitary!
`,

  'bio101-t24': `
---

## Expanded Conceptual Guide, Microbial Growth Math & Step-by-Step Worked Examples

### 1. Bacteria vs. Fungi vs. Viruses vs. Protists (Deep Conceptual Explanation)
- **Bacteria**: Unicellular prokaryotes; peptidoglycan wall; Gram-positive (thick peptidoglycan $\\to$ retains crystal violet = **purple**) vs. Gram-negative (thin peptidoglycan + outer LPS membrane $\\to$ counterstains **pink/red**!).
- **Viruses**: Obligate intracellular parasites; nucleic acid (DNA *or* RNA, never both!) inside protein **capsid** ($\\pm$ lipid envelope); completely unaffected by antibiotics targeting ribosomes or peptidoglycan!
- **Normal microbiota & Biotechnology**: Nitrogen fixation (*Rhizobium*), decomposition, brewing/yoghurt fermentation, recombinant insulin in *E. coli*.

### 2. First-Principles Derivation: Exponential Binary Fission ($N = N_0 \\cdot 2^n$)
If 1 bacterium splits into 2 every generation time $g$, after $n = \\frac{t}{g}$ generations:
$$N(t) = N_0 \\cdot 2^n = N_0 \\cdot 2^{t/g}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: *E. coli* has generation time $g = 20\\text{ min}$. Starting with $N_0 = 100$ cells under ideal log-phase conditions, how many cells exist after **$3\\text{ hours}$**?

**Step 1 — Convert total time to minutes and find generation count $n$**:
$$t = 3 \\times 60 = 180\\text{ min} \\implies n = \\frac{180}{20} = 9\\text{ generations}$$

**Step 2 — Substitute into $N = N_0 \\cdot 2^n$**:
$$2^9 = 512 \\implies N = 100 \\times 512 = \\mathbf{51{,}200\\text{ cells}}$$

**Common Mistake**: Multiplying $100 \\times 2 \\times 9 = 1800$ (linear doubling!) instead of raising $2$ to the power $9$ ($2^9 = 512$)!
`,
};
