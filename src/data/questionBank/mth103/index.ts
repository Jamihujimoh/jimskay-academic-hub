import type { Question } from '../../../types/academic';
import {
  addUniqueQ,
  buildCourseBank,
  buildNumericOptions,
  buildOptions,
  fmt,
  makeCourseMcq,
  makeCourseNum,
  makeCourseTF,
  pick,
  type CourseCtx,
  type TopicSpec,
} from '../shared';

const TOPICS: TopicSpec[] = [
  { id: 'mth103-t01', title: 'Coordinate Geometry' },
  { id: 'mth103-t02', title: 'Cartesian Coordinates' },
  { id: 'mth103-t03', title: 'Straight Lines' },
  { id: 'mth103-t04', title: 'Gradient and Intercepts' },
  { id: 'mth103-t05', title: 'Distance and Midpoint' },
  { id: 'mth103-t06', title: 'Equations of Circles' },
  { id: 'mth103-t07', title: 'Trigonometric Ratios' },
  { id: 'mth103-t08', title: 'Trigonometric Identities' },
  { id: 'mth103-t09', title: 'Trigonometric Equations' },
  { id: 'mth103-t10', title: 'Angles and Radians' },
  { id: 'mth103-t11', title: 'Vectors' },
  { id: 'mth103-t12', title: 'Vector Addition and Subtraction' },
  { id: 'mth103-t13', title: 'Vector Components' },
  { id: 'mth103-t14', title: 'Limits' },
  { id: 'mth103-t15', title: 'Differentiation' },
  { id: 'mth103-t16', title: 'Applications of Differentiation' },
  { id: 'mth103-t17', title: 'Basic Integration' },
];

function cLead(coef: number, v: string): string {
  if (coef === 1) return v;
  if (coef === -1) return `-${v}`;
  return `${coef}${v}`;
}

function cMid(coef: number, v: string): string {
  if (coef === 0) return '';
  if (coef === 1) return `+ ${v}`;
  if (coef === -1) return `- ${v}`;
  return coef > 0 ? `+ ${coef}${v}` : `- ${-coef}${v}`;
}

function cConst(c: number): string {
  if (c === 0) return '';
  return c > 0 ? `+ ${c}` : `- ${-c}`;
}

function cShift(v: string, h: number): string {
  if (h === 0) return v;
  return h > 0 ? `(${v} - ${h})` : `(${v} + ${-h})`;
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  const out: Question[] = [];
  let k = 0;

  while (out.length < target && k < target * 10) {
    const m = k % 5;
    let q: Question;

    switch (tIdx) {
      case 0: { // Coordinate Geometry (shoelace area, centroid, collinearity)
        const x1 = -4 + (k % 8);
        const y1 = -2 + (Math.floor(k / 3) % 7);
        const x2 = x1 + 2 + (k % 6);
        const y2 = y1 + 1 + (Math.floor(k / 2) % 6);
        const x3 = x1 + 1 + (Math.floor(k / 4) % 5);
        const y3 = y1 + 4 + (k % 7);
        const area = 0.5 * Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(area, [area * 2, area + 3, Math.max(0.5, area - 2), area * 0.5], 1, 'sq units', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Triangle Area (Shoelace Formula)', difficulty: 'advanced', stem: `Calculate the area of triangle with vertices $A(${x1},${y1})$, $B(${x2},${y2})$, and $C(${x3},${y3})$.`, options, correctAnswer, explanation: `$A = \\frac{1}{2}|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)| = ${fmt(area, 1)}$.`, formula: 'A=\\frac{1}{2}|\\det|' });
        } else if (m === 1) {
          const cx = (x1 + x2 + x3) / 3;
          q = makeCourseNum(ctx, { subtopic: 'Centroid of a Triangle', difficulty: 'intermediate', stem: `Find the **$x$-coordinate** of the centroid of $\\triangle ABC$ with $A(${x1},${y1}), B(${x2},${y2}), C(${x3},${y3})$ (2 d.p., number only).`, correctAnswer: fmt(cx, 2), explanation: `$G_x = \\frac{x_1+x_2+x_3}{3} = ${fmt(cx, 2)}$.` });
        } else if (m === 2) {
          const slope = 1 + (k % 4);
          const yNeed = y1 + slope * (x3 - x1);
          const { options, correctAnswer } = buildNumericOptions(yNeed, [yNeed + 1, yNeed - 2, y1 + x3, yNeed + slope], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Collinearity Condition', difficulty: 'advanced', stem: `For what value of $y$ are $A(${x1},${y1})$, $B(${x1 + 2},${y1 + 2 * slope})$, and $C(${x3},y)$ collinear?`, options, correctAnswer, explanation: `Equal gradients force $\\frac{y-${y1}}{${x3 - x1}} = ${slope} \\Rightarrow y = ${yNeed}$.` });
        } else if (m === 3) {
          const d = Math.hypot(x2 - x1, y2 - y1);
          q = makeCourseNum(ctx, { subtopic: 'Equidistant Locus Intercept', difficulty: 'expert', stem: `Find the $x$-coordinate of the point $(x,0)$ equidistant from $(${x1},${y1})$ and $(${x2},${y2})$ (note $d_{AB}=${fmt(d, 2)}$; 2 d.p., number only).`, correctAnswer: fmt(((x2 * x2 + y2 * y2) - (x1 * x1 + y1 * y1)) / (2 * (x2 - x1)), 2), explanation: `Setting $(x-${x1})^2+${y1}^2=(x-${x2})^2+${y2}^2$ simplifies cleanly to $x = \\frac{x_2^2+y_2^2-x_1^2-y_1^2}{2(x_2-x_1)}$.` });
        } else {
          const d2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
          const { options, correctAnswer } = buildNumericOptions(d2, [Math.sqrt(d2), d2 * 2, d2 + 5, Math.abs(d2 - 3)], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Squared Distance Form', difficulty: 'intermediate', stem: `Compute the squared separation $|AB|^2$ between $A(${x1},${y1})$ and $B(${x2},${y2})$.`, options, correctAnswer, explanation: `$|AB|^2 = (${x2 - x1})^2 + (${y2 - y1})^2 = ${d2}$.` });
        }
        break;
      }
      case 1: { // Cartesian Coordinates (reflections, quadrants, transformations)
        const px = 1 + (k % 12);
        const py = 2 + (Math.floor(k / 2) % 11);
        const sx = k % 2 === 0 ? px : -px;
        const sy = Math.floor(k / 3) % 2 === 0 ? py : -py;
        if (m === 0) {
          const ans = `(${sy}, ${sx})`;
          const opts = buildOptions(ans, [`(${-sx}, ${sy})`, `(${sx}, ${-sy})`, `(${-sy}, ${-sx})`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Reflection Across y = x', difficulty: 'intermediate', stem: `What is the image of $P(${sx}, ${sy})$ after reflection across the line $y = x$?`, options: opts, correctAnswer: ans, explanation: `Reflecting across $y=x$ swaps coordinates: $(x,y)\\mapsto(y,x) = ${ans}$.` });
        } else if (m === 1) {
          const ans = `(${-sy}, ${sx})`;
          const opts = buildOptions(
            ans,
            [`(${sy}, ${-sx})`, `(${-sx}, ${-sy})`, `(${sy}, ${sx})`, `(${-sx}, ${sy})`, `(${sx}, ${-sy})`],
            ctx.rng,
            (n) => `(${-sy + n}, ${sx - n})`
          );
          q = makeCourseMcq(ctx, { subtopic: '90° Counter-Clockwise Rotation', difficulty: 'advanced', stem: `Rotate point $P(${sx}, ${sy})$ by $90^\\circ$ **counter-clockwise** about the origin.`, options: opts, correctAnswer: ans, explanation: `Rotation matrix $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ maps $(x,y)\\mapsto(-y,x)=${ans}$.` });
        } else if (m === 2) {
          const distO = Math.hypot(sx, sy);
          q = makeCourseNum(ctx, { subtopic: 'Polar Radius r', difficulty: 'intermediate', stem: `Compute the radial distance $r = \\sqrt{x^2+y^2}$ of $P(${sx}, ${sy})$ from the origin (2 d.p., number only).`, correctAnswer: fmt(distO, 2), explanation: `$r = \\sqrt{(${sx})^2 + (${sy})^2} = ${fmt(distO, 2)}$.` });
        } else if (m === 3) {
          const qName = sx > 0 && sy > 0 ? 'Quadrant I' : sx < 0 && sy > 0 ? 'Quadrant II' : sx < 0 && sy < 0 ? 'Quadrant III' : 'Quadrant IV';
          q = makeCourseMcq(ctx, { subtopic: 'Cartesian Quadrants', difficulty: 'intermediate', stem: `Point $Q(${sx}, ${sy})$ reflected across the **$x$-axis** lands in which quadrant?`, options: buildOptions(sx > 0 && -sy > 0 ? 'Quadrant I' : sx < 0 && -sy > 0 ? 'Quadrant II' : sx < 0 && -sy < 0 ? 'Quadrant III' : 'Quadrant IV', ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], ctx.rng), correctAnswer: sx > 0 && -sy > 0 ? 'Quadrant I' : sx < 0 && -sy > 0 ? 'Quadrant II' : sx < 0 && -sy < 0 ? 'Quadrant III' : 'Quadrant IV', explanation: `Start in ${qName}; flipping $y \\mapsto -y$ gives $(${sx}, ${-sy})$.` });
        } else {
          const tx = 1 + (k % 5);
          const ty = -2 + (k % 7);
          const ans = `(${sx + tx}, ${sy + ty})`;
          q = makeCourseMcq(ctx, { subtopic: 'Vector Translation', difficulty: 'intermediate', stem: `Translate $P(${sx}, ${sy})$ by displacement vector $\\mathbf{t} = (${tx}, ${ty})$.`, options: buildOptions(ans, [`(${sx - tx}, ${sy - ty})`, `(${sx + ty}, ${sy + tx})`, `(${sx * tx}, ${sy + ty})`], ctx.rng), correctAnswer: ans, explanation: `$(x+t_x, y+t_y) = ${ans}$.` });
        }
        break;
      }
      case 2: { // Straight Lines (perpendicular distance, angle between lines)
        const a = 2 + (k % 7);
        const b = 1 + (Math.floor(k / 3) % 6);
        const c = -(3 + (k % 15));
        const px = 1 + (k % 8);
        const py = 2 + (Math.floor(k / 2) % 9);
        const lineEq = `${cLead(a, 'x')} ${cMid(b, 'y')} ${cConst(c)} = 0`.replace(/\s+/g, ' ').trim();
        if (m === 0) {
          const d = Math.abs(a * px + b * py + c) / Math.hypot(a, b);
          const { options, correctAnswer } = buildNumericOptions(d, [Math.abs(a * px + b * py + c), d * 2, d + 1.2, Math.abs(a * px - b * py) / Math.hypot(a, b)], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Perpendicular Distance Point-to-Line', difficulty: 'expert', stem: `Compute the perpendicular distance from point $(${px}, ${py})$ to the line $${lineEq}$.`, options, correctAnswer, explanation: `$d = \\frac{|${a}(${px})+${b}(${py})+(${c})|}{\\sqrt{${a}^2+${b}^2}} = ${fmt(d, 2)}$.`, formula: 'd=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}' });
        } else if (m === 1) {
          const m1 = 1 + (k % 5);
          const m2 = -(1 + (Math.floor(k / 4) % 4));
          const deg = Math.atan(Math.abs((m1 - m2) / (1 + m1 * m2))) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Acute Angle Between Two Lines', difficulty: 'expert', stem: `Find the **acute angle** (in degrees, 1 d.p., number only) between lines of slopes $m_1 = ${m1}$ and $m_2 = ${m2}$ (note Case #${k + 1}).`, correctAnswer: fmt(deg, 1), explanation: `$\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1m_2}\\right| = \\left|\\frac{${m1 - m2}}{${1 + m1 * m2}}\\right| \\Rightarrow \\theta = ${fmt(deg, 1)}^\\circ$.`, formula: '\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1m_2}\\right|' });
        } else if (m === 2) {
          const cOther = c - 6 - (k % 10);
          const pDist = Math.abs(c - cOther) / Math.hypot(a, b);
          const { options, correctAnswer } = buildNumericOptions(pDist, [Math.abs(6 + (k % 10)), pDist * 2, pDist * 0.5, pDist + 1], 2, '', ctx.rng);
          const lineEq2 = `${cLead(a, 'x')} ${cMid(b, 'y')} ${cConst(cOther)} = 0`.replace(/\s+/g, ' ').trim();
          q = makeCourseMcq(ctx, { subtopic: 'Distance Between Parallel Lines', difficulty: 'advanced', stem: `Find the perpendicular separation between $${lineEq}$ and $${lineEq2}$.`, options, correctAnswer, explanation: `$d = \\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}} = \\frac{${6 + (k % 10)}}{\\sqrt{${a * a + b * b}}} = ${fmt(pDist, 2)}$.` });
        } else if (m === 3) {
          const yInt = -c / b;
          const xInt = -c / a;
          const area = 0.5 * Math.abs(xInt * yInt);
          const { options, correctAnswer } = buildNumericOptions(area, [area * 2, Math.abs(xInt + yInt), area + 1.5, Math.abs(xInt * yInt)], 2, 'sq units', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Area Bounded with Coordinate Axes', difficulty: 'advanced', stem: `Calculate the area of the right triangle formed by $${lineEq}$ and the $x$- and $y$-axes.`, options, correctAnswer, explanation: `Intercepts are $x=${fmt(xInt, 2)}$ and $y=${fmt(yInt, 2)}$. Area $= \\frac{1}{2}|x_0 y_0| = ${fmt(area, 2)}$.` });
        } else {
          const val = -(a / b);
          q = makeCourseNum(ctx, { subtopic: 'Standard to Slope-Intercept Conversion', difficulty: 'intermediate', stem: `Determine the slope $m$ of $${lineEq}$ (3 d.p., number only).`, correctAnswer: fmt(val, 3), explanation: `Rearranging $y = -\\frac{${a}}{${b}}x + \\frac{${-c}}{${b}}$ gives $m = ${fmt(val, 3)}$.` });
        }
        break;
      }
      case 3: { // Gradient and Intercepts
        const m1 = 1 + (k % 9);
        const c1 = -5 + (Math.floor(k / 2) % 13);
        const x0 = 2 + (k % 7);
        const y0 = m1 * x0 + c1;
        const slopeEq = `y = ${cLead(m1, 'x')} ${cConst(c1)}`.replace(/\s+/g, ' ').trim();
        if (m === 0) {
          const xInt = -c1 / m1;
          const { options, correctAnswer } = buildNumericOptions(xInt, [c1 / m1, -c1, c1, xInt + 1], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'x-Intercept Computation', difficulty: 'intermediate', stem: `Find the $x$-intercept of the line $${slopeEq}$ (Line #${k + 1}).`, options, correctAnswer, explanation: `Setting $y=0$ gives $x = -(${c1})/${m1} = ${fmt(xInt, 2)}$.` });
        } else if (m === 1) {
          const yNeed = -(1 / m1) * (0 - x0) + y0;
          q = makeCourseNum(ctx, { subtopic: 'Perpendicular Line y-Intercept', difficulty: 'advanced', stem: `A line is perpendicular to $${slopeEq}$ and passes through $(${x0}, ${y0})$. Compute its **$y$-intercept** (2 d.p., number only).`, correctAnswer: fmt(yNeed, 2), explanation: `$m_2 = -1/${m1}$. Substituting $(${x0},${y0})$ gives $c = ${y0} + ${x0}/${m1} = ${fmt(yNeed, 2)}$.` });
        } else if (m === 2) {
          const ix = 2 + (k % 8);
          const iy = 3 + (Math.floor(k / 3) % 9);
          const sl = -(iy / ix);
          const { options, correctAnswer } = buildNumericOptions(sl, [iy / ix, -(ix / iy), ix * iy, sl + 1], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Intercept Form of a Line', difficulty: 'intermediate', stem: `Find the gradient of the line in intercept form $\\frac{x}{${ix}} + \\frac{y}{${iy}} = 1$.`, options, correctAnswer, explanation: `$y = -\\frac{${iy}}{${ix}}x + ${iy}$, so $m = ${fmt(sl, 2)}$.` });
        } else if (m === 3) {
          const kPar = 2 + (k % 7);
          const ans = kPar * 3;
          const { options, correctAnswer } = buildNumericOptions(ans, [kPar, 3, -ans, ans + 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Parallelism Parameter', difficulty: 'advanced', stem: `Determine $p$ so that $y = \\frac{p}{3}x - 4$ is parallel to $y = ${kPar}x + 11$ (Check #${k + 1}).`, options, correctAnswer, explanation: `Equal gradients force $p/3 = ${kPar} \\Rightarrow p = ${ans}$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Direct Function Evaluation', difficulty: 'intermediate', stem: `If line $L$ has slope $${m1}$ and $y$-intercept $${c1}$, enter $y$ when $x = ${x0 + 3}$ (integer only).`, correctAnswer: String(m1 * (x0 + 3) + c1), explanation: `$y = ${m1}(${x0 + 3}) + (${c1}) = ${m1 * (x0 + 3) + c1}$.` });
        }
        break;
      }
      case 4: { // Distance and Midpoint
        const x1 = -5 + (k % 12);
        const y1 = -4 + (Math.floor(k / 3) % 10);
        const mx = 1 + (Math.floor(k / 2) % 8);
        const my = 2 + (Math.floor(k / 4) % 8);
        const x2 = 2 * mx - x1;
        const y2 = 2 * my - y1;
        if (m === 0) {
          const ans = `(${x2}, ${y2})`;
          q = makeCourseMcq(ctx, { subtopic: 'Finding Missing Endpoint', difficulty: 'intermediate', stem: `If $M(${mx}, ${my})$ is the midpoint of $AB$ and $A$ is $(${x1}, ${y1})$, find endpoint $B$.`, options: buildOptions(ans, [`(${mx - x1}, ${my - y1})`, `(${x1 - mx}, ${y1 - my})`, `(${(x1 + mx) / 2}, ${(y1 + my) / 2})`], ctx.rng), correctAnswer: ans, explanation: `$B = (2x_M - x_A, 2y_M - y_A) = (${x2}, ${y2})$.` });
        } else if (m === 1) {
          const d = Math.hypot(x2 - x1, y2 - y1);
          q = makeCourseNum(ctx, { subtopic: 'Segment Length from Midpoint', difficulty: 'advanced', stem: `Given $A(${x1},${y1})$ and midpoint $M(${mx},${my})$, calculate the **full length** $|AB|$ (2 d.p., number only).`, correctAnswer: fmt(d, 2), explanation: `$|AB| = 2|AM| = 2\\sqrt{(${mx - x1})^2+(${my - y1})^2} = ${fmt(d, 2)}$.` });
        } else if (m === 2) {
          const r = 3 + (k % 10);
          const dx = 1 + (k % Math.max(1, r - 1));
          const dy = Math.sqrt(r * r - dx * dx);
          const { options, correctAnswer } = buildNumericOptions(dy, [r - dx, r + dx, Math.hypot(r, dx), dy + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Distance Equation Unknown Coordinate', difficulty: 'advanced', stem: `Points $(0,0)$ and $(${dx}, y)$ ($y>0$) are distance $${r}$ apart. Find $y$ to $2$ d.p.`, options, correctAnswer, explanation: `$y = \\sqrt{${r}^2 - ${dx}^2} = ${fmt(dy, 2)}$.` });
        } else if (m === 3) {
          const d3 = Math.hypot(x2 - x1, y2 - y1, 3 + (k % 5));
          const { options, correctAnswer } = buildNumericOptions(d3, [Math.hypot(x2 - x1, y2 - y1), d3 * d3, d3 + 1.4, d3 * 0.6], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: '3D Euclidean Distance Extension', difficulty: 'expert', stem: `Compute the 3D distance between $(${x1},${y1},0)$ and $(${x2},${y2},${3 + (k % 5)})$ to $2$ d.p.`, options, correctAnswer, explanation: `$d = \\sqrt{(\\Delta x)^2+(\\Delta y)^2+(\\Delta z)^2} = ${fmt(d3, 2)}$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Manhattan vs Euclidean Check', difficulty: 'intermediate', stem: `Compute the midpoint $x$-coordinate of $(${x1},${y1})$ and $(${x2 + 1},${y2})$ (1 d.p., number only).`, correctAnswer: fmt((x1 + x2 + 1) / 2, 1), explanation: `$\\frac{${x1}+${x2 + 1}}{2} = ${fmt((x1 + x2 + 1) / 2, 1)}$.` });
        }
        break;
      }
      case 5: { // Equations of Circles
        const h = -4 + (k % 10);
        const kv = -3 + (Math.floor(k / 2) % 9);
        const r = 2 + (k % 8);
        const g = -h;
        const f = -kv;
        const c = h * h + kv * kv - r * r;
        const circleEq = `x^2 + y^2 ${cMid(2 * g, 'x')} ${cMid(2 * f, 'y')} ${cConst(c)} = 0`.replace(/\s+/g, ' ').trim();
        if (m === 0) {
          const ans = `(${h}, ${kv}),\\; r=${r}`;
          const opts = buildOptions(`$${ans}$`, [`$(${-h}, ${-kv}),\\; r=${r}$`, `$(${h}, ${kv}),\\; r=${r * r}$`, `$(${2 * g}, ${2 * f}),\\; r=${r}$`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'General Circle Equation to Centre/Radius', difficulty: 'intermediate', stem: `Determine the centre and radius of $${circleEq}$.`, options: opts, correctAnswer: `$${ans}$`, explanation: `Completing the square gives $${cShift('x', h)}^2+${cShift('y', kv)}^2=${r * r}$, so centre $(${h},${kv})$ and $r=${r}$.` });
        } else if (m === 1) {
          const px = h + r + 2 + (k % 5);
          const py = kv + 1 + (Math.floor(k / 3) % 4);
          const tang = Math.sqrt((px - h) ** 2 + (py - kv) ** 2 - r * r);
          q = makeCourseNum(ctx, { subtopic: 'Length of Tangent from External Point', difficulty: 'expert', stem: `Compute the tangent length from external point $(${px},${py})$ to circle $${cShift('x', h)}^2 + ${cShift('y', kv)}^2 = ${r * r}$ (2 d.p., number only).`, correctAnswer: fmt(tang, 2), explanation: `$t = \\sqrt{d^2 - r^2} = \\sqrt{${(px - h) ** 2 + (py - kv) ** 2} - ${r * r}} = ${fmt(tang, 2)}$.`, formula: 't = \\sqrt{(x_1-h)^2+(y_1-k)^2-r^2}' });
        } else if (m === 2) {
          const area = Math.PI * r * r;
          const { options, correctAnswer } = buildNumericOptions(area, [2 * Math.PI * r, r * r, area * 2, area * 0.5], 2, 'sq units', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Circle Area from General Equation', difficulty: 'advanced', stem: `Compute the area enclosed by $${circleEq}$.`, options, correctAnswer, explanation: `Since $r^2 = g^2+f^2-c = ${r * r}$, Area $= \\pi r^2 = ${fmt(area, 2)}$.` });
        } else if (m === 3) {
          const dCent = r + 1 + (k % 6);
          const orthR = Math.sqrt(dCent * dCent - r * r);
          const { options, correctAnswer } = buildNumericOptions(orthR, [dCent - r, dCent + r, Math.hypot(dCent, r), orthR + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Orthogonal Circles Condition', difficulty: 'expert', stem: `Two circles intersect **orthogonally** with centre separation $d=${dCent}$. If $r_1=${r}$, find $r_2$ to $2$ d.p.`, options, correctAnswer, explanation: `Orthogonality obeys $r_1^2 + r_2^2 = d^2 \\Rightarrow r_2 = \\sqrt{${dCent}^2 - ${r}^2} = ${fmt(orthR, 2)}$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Radius Squared Extraction', difficulty: 'intermediate', stem: `Find the **diameter** of the circle $${circleEq}$ (integer only).`, correctAnswer: String(2 * r), explanation: `$r = \\sqrt{${r * r}} = ${r}$, so diameter $= 2r = ${2 * r}$.` });
        }
        break;
      }
      case 6: { // Trigonometric Ratios
        const p = 3 + (k % 8);
        const qv = 4 + (Math.floor(k / 3) % 9);
        const hyp = Math.hypot(p, qv);
        if (m === 0) {
          const cosV = qv / hyp;
          const { options, correctAnswer } = buildNumericOptions(cosV, [p / hyp, p / qv, hyp / qv, 1 - cosV], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Acute Right-Triangle Ratios', difficulty: 'intermediate', stem: `In a right triangle with opposite side $${p}$ and adjacent side $${qv}$, compute $\\cos\\theta$ to $3$ d.p.`, options, correctAnswer, explanation: `Hypotenuse $=\\sqrt{${p}^2+${qv}^2}=${fmt(hyp, 2)}$, so $\\cos\\theta = ${qv}/${fmt(hyp, 2)} = ${fmt(cosV, 3)}$.` });
        } else if (m === 1) {
          const elev = 22 + (k % 45);
          const dist = 15 + (k % 40) * 2;
          const h = dist * Math.tan(elev * Math.PI / 180);
          q = makeCourseNum(ctx, { subtopic: 'Angle of Elevation', difficulty: 'intermediate', stem: `From $${dist}\\,\\text{m}$ horizontally away from a tower base, the angle of elevation to the top is $${elev}^\\circ$. Find the tower height in $\\text{m}$ (2 d.p., number only).`, correctAnswer: fmt(h, 2), explanation: `$h = d\\tan\\theta = ${dist}\\tan(${elev}^\\circ) = ${fmt(h, 2)}\\,\\text{m}$.` });
        } else if (m === 2) {
          const ang = 100 + (k % 245);
          const s = Math.sin(ang * Math.PI / 180);
          const sign = s >= 0 ? 'Positive' : 'Negative';
          const opts = buildOptions(`${sign} (${fmt(s, 3)})`, [`Positive (${fmt(Math.abs(s), 3)})`, `Negative (${fmt(-Math.abs(s), 3)})`, `Zero (0.000)`, `Undefined`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'CAST Quadrant Sign Rule', difficulty: 'intermediate', stem: `Evaluate the sign and value of $\\sin(${ang}^\\circ)$ to $3$ d.p.`, options: opts, correctAnswer: `${sign} (${fmt(s, 3)})`, explanation: `By the CAST quadrant rule, $\\sin(${ang}^\\circ) = ${fmt(s, 3)}$ (${sign}).` });
        } else if (m === 3) {
          const val = hyp / p;
          const { options, correctAnswer } = buildNumericOptions(val, [hyp / qv, p / hyp, qv / p, val + 0.3], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Reciprocal Ratios (csc)', difficulty: 'advanced', stem: `For an acute angle $\\theta$ with $\\tan\\theta = ${p}/${qv}$, evaluate $\\csc\\theta$ to $3$ d.p.`, options, correctAnswer, explanation: `$\\csc\\theta = 1/\\sin\\theta = \\text{hyp}/\\text{opp} = ${fmt(hyp, 2)}/${p} = ${fmt(val, 3)}$.` });
        } else {
          const d = 10 + (k % 30);
          const bear = 35 + (k % 50);
          q = makeCourseNum(ctx, { subtopic: 'Bearings & Easting Component', difficulty: 'advanced', stem: `A vessel sails $${d}\\,\\text{km}$ on a true bearing of $0${bear}^\\circ$. Compute its **eastward displacement** in $\\text{km}$ (2 d.p., number only).`, correctAnswer: fmt(d * Math.sin(bear * Math.PI / 180), 2), explanation: `Eastward component $= d\\sin(\\text{bearing}) = ${d}\\sin(${bear}^\\circ) = ${fmt(d * Math.sin(bear * Math.PI / 180), 2)}\\,\\text{km}$.` });
        }
        break;
      }
      case 7: { // Trigonometric Identities
        const th = 12 + (k % 70);
        const r = th * Math.PI / 180;
        if (m === 0) {
          const val = 2 * Math.sin(r) * Math.cos(r);
          const { options, correctAnswer } = buildNumericOptions(val, [Math.cos(2 * r), Math.sin(r) + Math.cos(r), -val, Math.sin(r) * Math.cos(r)], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Double-Angle Sine Identity', difficulty: 'intermediate', stem: `Simplify and evaluate $2\\sin(${th}^\\circ)\\cos(${th}^\\circ)$ to $3$ d.p.`, options, correctAnswer, explanation: `$2\\sin\\theta\\cos\\theta = \\sin(2\\theta) = \\sin(${2 * th}^\\circ) = ${fmt(val, 3)}$.` });
        } else if (m === 1) {
          const val = Math.sin(r) ** 2;
          q = makeCourseNum(ctx, { subtopic: 'Power-Reduction Identity', difficulty: 'advanced', stem: `Evaluate $\\frac{1 - \\cos(${2 * th}^\\circ)}{2}$ to $3$ d.p. (number only).`, correctAnswer: fmt(val, 3), explanation: `Using $\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2}$, the value is $\\sin^2(${th}^\\circ) = ${fmt(val, 3)}$.` });
        } else if (m === 2) {
          const ids = [
            { s: '$1 + \\cot^2\\theta = \\csc^2\\theta$', t: true, w: 'Divide $\\sin^2\\theta+\\cos^2\\theta=1$ by $\\sin^2\\theta$.' },
            { s: '$\\cos(A-B) = \\cos A\\cos B - \\sin A\\sin B$', t: false, w: 'The correct sign is $+$ for $\\cos(A-B)$.' },
            { s: '$\\sin(A+B) - \\sin(A-B) = 2\\cos A\\sin B$', t: true, w: 'Subtracting the two addition formulas cancels $\\sin A\\cos B$.' },
            { s: '$\\tan(2\\theta) = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}$', t: false, w: 'Denominator must be $1 - \\tan^2\\theta$ ($1+\\tan^2\\theta$ gives $\\sin 2\\theta$).' },
          ];
          const id = pick(ids, k);
          q = makeCourseTF(ctx, { subtopic: 'Identity Verification', difficulty: 'advanced', stem: `True or False (Verify #${k + 1}): ${id.s} holds wherever both sides are defined.`, isTrue: id.t, explanation: id.w });
        } else if (m === 3) {
          const tHalf = Math.tan((th / 2) * Math.PI / 180);
          const check = (2 * tHalf) / (1 + tHalf * tHalf);
          const { options, correctAnswer } = buildNumericOptions(check, [Math.cos(r), Math.tan(r), 1 - check, check * 0.5], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Weierstrass t-Substitution', difficulty: 'expert', stem: `Let $t = \\tan(${fmt(th / 2, 1)}^\\circ) \\approx ${fmt(tHalf, 3)}$. Evaluate $\\frac{2t}{1+t^2}$ to $3$ d.p.`, options, correctAnswer, explanation: `By the half-angle substitution, $\\frac{2t}{1+t^2} = \\sin(${th}^\\circ) = ${fmt(check, 3)}$.` });
        } else {
          const s = 2 * Math.sin((th + 10) * Math.PI / 180) * Math.cos(10 * Math.PI / 180);
          q = makeCourseNum(ctx, { subtopic: 'Sum-to-Product Factorization', difficulty: 'expert', stem: `Compute $\\sin(${th + 20}^\\circ) + \\sin(${th}^\\circ)$ to $3$ d.p. (number only).`, correctAnswer: fmt(s, 3), explanation: `$2\\sin(${th + 10}^\\circ)\\cos(10^\\circ) = ${fmt(s, 3)}$.` });
        }
        break;
      }
      case 8: { // Trigonometric Equations
        const nMult = 1 + (k % 5);
        const val = pick([0.5, -0.5, 0.707, -0.707, 0.866], k);
        if (m === 0) {
          const roots = 2 * nMult;
          const { options, correctAnswer } = buildNumericOptions(roots, [nMult, 4 * nMult, roots - 1, roots + 1], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Counting Roots in [0, 2π)', difficulty: 'advanced', stem: `How many distinct solutions does $\\sin(${cLead(nMult, 'x')}) = ${val}$ have in $[0, 2\\pi)$ (Set #${k + 1})?`, options, correctAnswer, explanation: `One full period of $\\sin(kx)$ gives 2 solutions for any $|c|<1$. Over $[0,2\\pi)$ there are ${nMult} full cycles $\\Rightarrow ${roots}$ roots.` });
        } else if (m === 1) {
          const c = Number((0.2 + (k % 15) * 0.05).toFixed(2));
          const xDeg = Math.acos(c) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Principal Solution (cos)', difficulty: 'intermediate', stem: `Find the **smallest positive** solution $x$ (in degrees, 1 d.p., number only) to $\\cos x = ${c.toFixed(2)}$.`, correctAnswer: fmt(xDeg, 1), explanation: `$x = \\arccos(${c.toFixed(2)}) = ${fmt(xDeg, 1)}^\\circ$.` });
        } else if (m === 2) {
          const rDeg = 18 + (k % 65);
          const second = 180 - rDeg;
          const { options, correctAnswer } = buildNumericOptions(second, [360 - rDeg, 180 + rDeg, 90 - rDeg, rDeg], 0, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Second Quadrant Solution (sin)', difficulty: 'intermediate', stem: `If $\\theta_1 = ${rDeg}^\\circ$ solves $\\sin\\theta = c > 0$, what is the second solution in $(0^\\circ, 360^\\circ)$?`, options, correctAnswer, explanation: `Sine is positive in Quadrants I and II: $\\theta_2 = 180^\\circ - ${rDeg}^\\circ = ${second}^\\circ$.` });
        } else if (m === 3) {
          const p = 1 + (k % 4);
          const qv = 1 + (Math.floor(k / 2) % 4);
          const ans = (Math.atan(p / qv) * 180) / Math.PI;
          const { options, correctAnswer } = buildNumericOptions(ans, [90 - ans, 180 - ans, ans + 20, ans * 0.5], 1, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Homogeneous Linear Trig Equation', difficulty: 'expert', stem: `Find the smallest positive root (in degrees) of $${qv}\\sin x - ${p}\\cos x = 0$ (Case #${k + 1}).`, options, correctAnswer, explanation: `Dividing by $\\cos x$ gives $\\tan x = ${p}/${qv} \\Rightarrow x = ${fmt(ans, 1)}^\\circ$.` });
        } else {
          const a = 2 + (k % 4);
          const c = Number((0.15 + (k % 14) * 0.05).toFixed(2));
          const xD = (Math.asin(c) * 180) / Math.PI / a;
          q = makeCourseNum(ctx, { subtopic: 'Multiple-Angle Solution', difficulty: 'advanced', stem: `Find the **least positive** $x$ (degrees, 2 d.p., number only) solving $\\sin(${a}x) = ${c.toFixed(2)}$.`, correctAnswer: fmt(xD, 2), explanation: `$${a}x = \\arcsin(${c.toFixed(2)}) \\Rightarrow x = ${fmt(xD, 2)}^\\circ$.` });
        }
        break;
      }
      case 9: { // Angles and Radians
        const r = 4 + (k % 18);
        const deg = 25 + (k % 140);
        const rad = deg * Math.PI / 180;
        if (m === 0) {
          const arc = r * rad;
          const { options, correctAnswer } = buildNumericOptions(arc, [r * deg, 2 * Math.PI * r, 0.5 * r * r * rad, arc * 2], 2, 'cm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Arc Length (Radians)', difficulty: 'intermediate', stem: `A circle of radius $${r}\\,\\text{cm}$ subtends a central angle of $${deg}^\\circ$. Calculate the arc length $s$.`, options, correctAnswer, explanation: `Convert $\\theta = ${fmt(rad, 4)}\\,\\text{rad}$. Then $s = r\\theta = ${r}\\times${fmt(rad, 4)} = ${fmt(arc, 2)}\\,\\text{cm}$.`, formula: 's = r\\theta' });
        } else if (m === 1) {
          const sec = 0.5 * r * r * rad;
          q = makeCourseNum(ctx, { subtopic: 'Circular Sector Area', difficulty: 'intermediate', stem: `Compute the area of a sector with $r = ${r}\\,\\text{cm}$ and central angle $${deg}^\\circ$ in $\\text{cm}^2$ (2 d.p., number only).`, correctAnswer: fmt(sec, 2), explanation: `$A = \\frac{1}{2}r^2\\theta = 0.5(${r}^2)(${fmt(rad, 4)}) = ${fmt(sec, 2)}\\,\\text{cm}^2$.` });
        } else if (m === 2) {
          const seg = 0.5 * r * r * (rad - Math.sin(rad));
          const { options, correctAnswer } = buildNumericOptions(seg, [0.5 * r * r * rad, 0.5 * r * r * Math.sin(rad), seg * 2, seg + r], 2, 'cm²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Minor Circular Segment Area', difficulty: 'expert', stem: `Find the **minor segment area** of a circle ($r=${r}\\,\\text{cm}$) cut off by a chord subtending $${deg}^\\circ$ at the centre.`, options, correctAnswer, explanation: `$A_{\\text{seg}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta) = ${fmt(seg, 2)}\\,\\text{cm}^2$.`, formula: 'A_{\\text{seg}}=\\frac{1}{2}r^2(\\theta-\\sin\\theta)' });
        } else if (m === 3) {
          const rpm = 60 + (k % 30) * 20;
          const omega = (rpm * 2 * Math.PI) / 60;
          const { options, correctAnswer } = buildNumericOptions(omega, [rpm / 60, rpm * Math.PI, omega * 2, omega * 0.5], 2, 'rad/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Angular Velocity Conversion', difficulty: 'advanced', stem: `A flywheel rotates at $${rpm}\\,\\text{rev min}^{-1}$ (RPM). Convert its angular speed to $\\text{rad s}^{-1}$.`, options, correctAnswer, explanation: `$\\omega = \\frac{2\\pi N}{60} = ${fmt(omega, 2)}\\,\\text{rad s}^{-1}$.` });
        } else {
          const thRad = 0.5 + (k % 35) * 0.12;
          q = makeCourseNum(ctx, { subtopic: 'Radians to Degrees', difficulty: 'intermediate', stem: `Convert $${thRad.toFixed(2)}\\,\\text{rad}$ into degrees (1 d.p., number only).`, correctAnswer: fmt(thRad * 180 / Math.PI, 1), explanation: `$${thRad.toFixed(2)} \\times \\frac{180}{\\pi} = ${fmt(thRad * 180 / Math.PI, 1)}^\\circ$.` });
        }
        break;
      }
      case 10: { // Vectors (dot product, angle, cross product)
        const ax = -3 + (k % 8);
        const ay = 1 + (Math.floor(k / 2) % 6);
        const az = -2 + (Math.floor(k / 3) % 6);
        const bx = 2 + (k % 5);
        const by = -3 + (Math.floor(k / 2) % 7);
        const bz = 1 + (Math.floor(k / 4) % 5);
        const dot = ax * bx + ay * by + az * bz;
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(dot, [dot + 4, -dot, Math.abs(ax * bx) + Math.abs(ay * by) + Math.abs(az * bz), dot - 3], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: '3D Dot Product', difficulty: 'intermediate', stem: `Compute $\\mathbf{a}\\cdot\\mathbf{b}$ for $\\mathbf{a}=(${ax},${ay},${az})$ and $\\mathbf{b}=(${bx},${by},${bz})$.`, options, correctAnswer, explanation: `$\\mathbf{a}\\cdot\\mathbf{b} = (${ax})(${bx})+(${ay})(${by})+(${az})(${bz}) = ${dot}$.` });
        } else if (m === 1) {
          const ma = Math.hypot(ax, ay, az);
          const mb = Math.hypot(bx, by, bz);
          const ang = Math.acos(Math.max(-1, Math.min(1, dot / (ma * mb)))) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Angle Between 3D Vectors', difficulty: 'advanced', stem: `Find the angle (degrees, 1 d.p., number only) between $\\mathbf{a}=(${ax},${ay},${az})$ and $\\mathbf{b}=(${bx},${by},${bz})$.`, correctAnswer: fmt(ang, 1), explanation: `$\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|\\,|\\mathbf{b}|} = \\frac{${dot}}{${fmt(ma * mb, 2)}} \\Rightarrow \\theta = ${fmt(ang, 1)}^\\circ$.` });
        } else if (m === 2) {
          const cx = ay * bz - az * by;
          const cy = az * bx - ax * bz;
          const cz = ax * by - ay * bx;
          const mag = Math.hypot(cx, cy, cz);
          const { options, correctAnswer } = buildNumericOptions(mag, [Math.abs(dot), mag * 0.5, mag + 2, Math.hypot(ax, ay, az)], 2, 'sq units', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Cross Product Parallelogram Area', difficulty: 'expert', stem: `Compute the area $|\\mathbf{a}\\times\\mathbf{b}|$ of the parallelogram spanned by $\\mathbf{a}=(${ax},${ay},${az})$ and $\\mathbf{b}=(${bx},${by},${bz})$.`, options, correctAnswer, explanation: `$\\mathbf{a}\\times\\mathbf{b}=(${cx},${cy},${cz})$, so $|\\mathbf{a}\\times\\mathbf{b}| = ${fmt(mag, 2)}$.` });
        } else if (m === 3) {
          const proj = dot / Math.hypot(bx, by, bz);
          const { options, correctAnswer } = buildNumericOptions(proj, [dot / Math.hypot(ax, ay, az), dot, proj * 2, proj + 1], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Scalar Projection', difficulty: 'expert', stem: `Calculate the scalar projection $\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a}$ of $\\mathbf{a}=(${ax},${ay},${az})$ onto $\\mathbf{b}=(${bx},${by},${bz})$.`, options, correctAnswer, explanation: `$\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|} = \\frac{${dot}}{${fmt(Math.hypot(bx, by, bz), 2)}} = ${fmt(proj, 2)}$.` });
        } else {
          const needZ = -(ax * bx + ay * by) / az || 0;
          q = makeCourseNum(ctx, { subtopic: 'Orthogonality Condition', difficulty: 'advanced', stem: `Find $z$ so that $\\mathbf{u}=(${ax},${ay},${az || 1})$ and $\\mathbf{v}=(${bx},${by},z)$ are perpendicular (2 d.p., number only).`, correctAnswer: fmt(-(ax * bx + ay * by) / (az || 1), 2), explanation: `Setting $\\mathbf{u}\\cdot\\mathbf{v}=0$ gives $z = \\frac{-(${ax * bx + ay * by})}{${az || 1}} = ${fmt(-(ax * bx + ay * by) / (az || 1), 2)}$ (ref ${fmt(needZ, 2)}).` });
        }
        break;
      }
      case 11: { // Vector Addition and Subtraction
        const f1 = 10 + (k % 40);
        const f2 = 12 + (Math.floor(k / 2) % 35);
        const th = 20 + (k % 120);
        const res = Math.sqrt(f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(th * Math.PI / 180));
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(res, [Math.sqrt(f1 * f1 + f2 * f2 - 2 * f1 * f2 * Math.cos(th * Math.PI / 180)), f1 + f2, Math.hypot(f1, f2), res * 0.8], 2, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Parallelogram Law of Addition', difficulty: 'advanced', stem: `Two forces of magnitudes $${f1}\\,\\text{N}$ and $${f2}\\,\\text{N}$ act with included angle $${th}^\\circ$. Calculate $|\\mathbf{F}_1 + \\mathbf{F}_2|$.`, options, correctAnswer, explanation: `$R = \\sqrt{F_1^2+F_2^2+2F_1F_2\\cos\\theta} = ${fmt(res, 2)}\\,\\text{N}$.` });
        } else if (m === 1) {
          const diff = Math.sqrt(f1 * f1 + f2 * f2 - 2 * f1 * f2 * Math.cos(th * Math.PI / 180));
          q = makeCourseNum(ctx, { subtopic: 'Vector Subtraction Magnitude', difficulty: 'advanced', stem: `Given $|\\mathbf{u}|=${f1}$, $|\\mathbf{v}|=${f2}$, and angle $${th}^\\circ$ between them, compute $|\\mathbf{u} - \\mathbf{v}|$ (2 d.p., number only).`, correctAnswer: fmt(diff, 2), explanation: `$|\\mathbf{u}-\\mathbf{v}| = \\sqrt{${f1}^2+${f2}^2-2(${f1})(${f2})\\cos(${th}^\\circ)} = ${fmt(diff, 2)}$.` });
        } else if (m === 2) {
          const s = 2 + (k % 4);
          const ax = -2 + (k % 7);
          const ay = 3 + (k % 6);
          const bx = 4 - (k % 5);
          const by = 1 + (Math.floor(k / 3) % 8);
          const mag = Math.hypot(s * ax - bx, s * ay - by);
          const { options, correctAnswer } = buildNumericOptions(mag, [Math.hypot(ax - bx, ay - by), mag * 2, Math.hypot(s * ax + bx, s * ay + by), mag + 1.5], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Linear Combinations', difficulty: 'intermediate', stem: `Let $\\mathbf{a}=(${ax},${ay})$ and $\\mathbf{b}=(${bx},${by})$. Calculate $|${s}\\mathbf{a} - \\mathbf{b}|$ to $2$ d.p.`, options, correctAnswer, explanation: `$${s}\\mathbf{a}-\\mathbf{b} = (${s * ax - bx}, ${s * ay - by})$, magnitude $= ${fmt(mag, 2)}$.` });
        } else if (m === 3) {
          const opts = buildOptions(`$${fmt(res, 2)}\\,\\text{N}$`, [`$${fmt(f1 + f2, 2)}\\,\\text{N}$`, `$${fmt(Math.abs(f1 - f2), 2)}\\,\\text{N}$`, `$${fmt(res * 0.5, 2)}\\,\\text{N}$`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Equilibrant Magnitude', difficulty: 'intermediate', stem: `What magnitude must the **equilibrant force** have to balance forces $${f1}\\,\\text{N}$ and $${f2}\\,\\text{N}$ inclined at $${th}^\\circ$?`, options: opts, correctAnswer: `$${fmt(res, 2)}\\,\\text{N}$`, explanation: `The equilibrant is equal in magnitude and opposite in direction to the resultant ($${fmt(res, 2)}\\,\\text{N}$).` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Maximum Resultant', difficulty: 'intermediate', stem: `What is the maximum possible magnitude of $\\mathbf{u}+\\mathbf{v}$ when $|\\mathbf{u}|=${f1}$ and $|\\mathbf{v}|=${f2}$? (Integer only.)`, correctAnswer: String(f1 + f2), explanation: `Maximum occurs at $\\theta=0^\\circ$ giving $|\\mathbf{u}|+|\\mathbf{v}|=${f1 + f2}$.` });
        }
        break;
      }
      case 12: { // Vector Components
        const vx = 2 + (k % 9);
        const vy = -3 + (Math.floor(k / 2) % 10);
        const vz = 1 + (Math.floor(k / 3) % 8);
        const mag = Math.hypot(vx, vy, vz);
        if (m === 0) {
          const dirCos = vx / mag;
          const { options, correctAnswer } = buildNumericOptions(dirCos, [vy / mag, vz / mag, Math.sqrt(1 - dirCos * dirCos), vx / (vx + vy + vz || 1)], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Direction Cosines', difficulty: 'advanced', stem: `Calculate the direction cosine $\\cos\\alpha$ (along the $x$-axis) for $\\mathbf{v} = (${vx}, ${vy}, ${vz})$.`, options, correctAnswer, explanation: `$\\cos\\alpha = v_x / |\\mathbf{v}| = ${vx} / ${fmt(mag, 2)} = ${fmt(dirCos, 3)}$.` });
        } else if (m === 1) {
          const f = 30 + (k % 60);
          const ang = 18 + (k % 55);
          q = makeCourseNum(ctx, { subtopic: 'Rectangular Resolution', difficulty: 'intermediate', stem: `Resolve a $${f}\\,\\text{N}$ vector inclined at $${ang}^\\circ$ above the $+x$-axis into its **vertical ($y$) component** in $\\text{N}$ (2 d.p., number only).`, correctAnswer: fmt(f * Math.sin(ang * Math.PI / 180), 2), explanation: `$F_y = F\\sin\\theta = ${f}\\sin(${ang}^\\circ) = ${fmt(f * Math.sin(ang * Math.PI / 180), 2)}\\,\\text{N}$.` });
        } else if (m === 2) {
          const uy = vy / mag;
          const { options, correctAnswer } = buildNumericOptions(uy, [vx / mag, vz / mag, -uy, uy * 2], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Unit Vector Component', difficulty: 'intermediate', stem: `Find the $\\hat{\\mathbf{j}}$-component of the unit vector $\\hat{\\mathbf{v}} = \\mathbf{v}/|\\mathbf{v}|$ for $\\mathbf{v}=(${vx},${vy},${vz})$.`, options, correctAnswer, explanation: `$\\hat{v}_y = ${vy} / ${fmt(mag, 2)} = ${fmt(uy, 3)}$.` });
        } else if (m === 3) {
          const cA = Number((0.3 + (k % 5) * 0.1).toFixed(2));
          const cB = Number((0.4 + (k % 4) * 0.1).toFixed(2));
          const cG = Math.sqrt(Math.max(0, 1 - cA * cA - cB * cB));
          const { options, correctAnswer } = buildNumericOptions(cG, [1 - cA - cB, Math.hypot(cA, cB), cG * 0.7, cG + 0.15], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Direction Cosine Identity', difficulty: 'expert', stem: `A 3D vector has direction cosines $\\cos\\alpha=${cA.toFixed(2)}$ and $\\cos\\beta=${cB.toFixed(2)}$ with $\\cos\\gamma>0$. Find $\\cos\\gamma$ (Item #${k + 1}).`, options, correctAnswer, explanation: `$\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1 \\Rightarrow \\cos\\gamma = \\sqrt{1-${fmt(cA * cA + cB * cB, 4)}} = ${fmt(cG, 3)}$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Unit Vector Normalization', difficulty: 'intermediate', stem: `Find the magnitude $|\\mathbf{v}|$ of $\\mathbf{v} = ${vx}\\hat{\\mathbf{i}} ${vy >= 0 ? `+ ${vy}` : `- ${-vy}`}\\hat{\\mathbf{j}} + ${vz}\\hat{\\mathbf{k}}$ (2 d.p., number only).`, correctAnswer: fmt(mag, 2), explanation: `$|\\mathbf{v}| = \\sqrt{${vx * vx}+${vy * vy}+${vz * vz}} = ${fmt(mag, 2)}$.` });
        }
        break;
      }
      case 13: { // Limits
        const a = 1 + (k % 12);
        const b = 2 + (Math.floor(k / 3) % 9);
        if (m === 0) {
          const lim = 2 * a;
          const { options, correctAnswer } = buildNumericOptions(lim, [a, a * a, 0, lim + 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: '0/0 Factorization Limits', difficulty: 'intermediate', stem: `Evaluate $\\lim_{x \\to ${a}} \\frac{x^2 - ${a * a}}{x - ${a}}$.`, options, correctAnswer, explanation: `Factor $(x-${a})(x+${a})/(x-${a}) = x+${a} \\to 2(${a}) = ${lim}$.` });
        } else if (m === 1) {
          const lim = b / a;
          q = makeCourseNum(ctx, { subtopic: 'Trigonometric Standard Limit', difficulty: 'advanced', stem: `Evaluate $\\lim_{x \\to 0} \\frac{\\sin(${cLead(b, 'x')})}{${cLead(a, 'x')}}$ (3 d.p., number only).`, correctAnswer: fmt(lim, 3), explanation: `$\\frac{${b}}{${a}}\\lim_{x\\to 0}\\frac{\\sin(${cLead(b, 'x')})}{${cLead(b, 'x')}} = ${b}/${a} = ${fmt(lim, 3)}$.` });
        } else if (m === 2) {
          const c = 1 + (k % 8);
          const lim = b / c;
          const { options, correctAnswer } = buildNumericOptions(lim, [a / c, c / b, 0, lim + 1], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Limits at Infinity', difficulty: 'intermediate', stem: `Evaluate $\\lim_{x \\to \\infty} \\frac{${cLead(b, 'x^2')} ${cMid(a, 'x')} - 7}{${cLead(c, 'x^2')} - 3x + 5}$.`, options, correctAnswer, explanation: `Divide numerator and denominator by $x^2$: leading coefficients give $${b}/${c} = ${fmt(lim, 3)}$.` });
        } else if (m === 3) {
          const lim = 1 / (2 * Math.sqrt(a));
          const { options, correctAnswer } = buildNumericOptions(lim, [Math.sqrt(a), 1 / Math.sqrt(a), 2 * Math.sqrt(a), lim * 0.5], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Rationalizing Radical Limits', difficulty: 'expert', stem: `Evaluate $\\lim_{x \\to ${a}} \\frac{\\sqrt{x} - \\sqrt{${a}}}{x - ${a}}$ to $3$ d.p.`, options, correctAnswer, explanation: `Multiply by conjugate $\\sqrt{x}+\\sqrt{${a}}$: limit $= \\frac{1}{2\\sqrt{${a}}} = ${fmt(lim, 3)}$.` });
        } else {
          const lim = Math.exp(b);
          q = makeCourseNum(ctx, { subtopic: 'Exponential Limit Definition', difficulty: 'expert', stem: `Evaluate $\\lim_{n \\to \\infty} \\left(1 + \\frac{${b}}{n}\\right)^n$ to $2$ d.p. (number only).`, correctAnswer: fmt(lim, 2), explanation: `Standard Euler limit gives $e^{${b}} = ${fmt(lim, 2)}$.` });
        }
        break;
      }
      case 14: { // Differentiation
        const qk = Math.floor(k / 5);
        const a = 1 + (qk % 13);
        const b = 2 + (Math.floor(qk / 3) % 17);
        const n = 2 + (Math.floor(qk / 5) % 6);
        const x0 = 1 + (Math.floor(qk / 7) % 11);
        if (m === 0) {
          const cOff = 1 + (qk % 19);
          const dVal = a * n * Math.pow(x0, n - 1) - b;
          const { options, correctAnswer } = buildNumericOptions(dVal, [a * Math.pow(x0, n) - b * x0, dVal + b, a * n * x0, dVal - 2], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Power Rule Derivative', difficulty: 'intermediate', stem: `Find $f'(${x0})$ for $f(x) = ${cLead(a, `x^{${n}}`)} - ${b}x + ${cOff}$.`, options, correctAnswer, explanation: `$f'(x) = ${a * n}x${n - 1 === 1 ? '' : `^{${n - 1}}`} - ${b} \\Rightarrow f'(${x0}) = ${dVal}$.` });
        } else if (m === 1) {
          // Chain rule: d/dx (ax + b)^n at x = x0
          const aC = 1 + (qk % 7);
          const bC = 1 + (Math.floor(qk / 7) % 11);
          const nC = 2 + (Math.floor(qk / 3) % 4);
          const xC = 1 + (Math.floor(qk / 11) % 6);
          const inner = aC * xC + bC;
          const ans = nC * aC * Math.pow(inner, nC - 1);
          q = makeCourseNum(ctx, { subtopic: 'Chain Rule', difficulty: 'advanced', stem: `Using the chain rule, evaluate $\\frac{d}{dx}\\left[(${cLead(aC, 'x')} + ${bC})^{${nC}}\\right]$ at $x = ${xC}$ (integer only).`, correctAnswer: String(ans), explanation: `$n\\cdot a(${cLead(aC, 'x')}+${bC})^{${nC - 1}} = ${nC}(${aC})(${inner})^{${nC - 1}} = ${ans}$.` });
        } else if (m === 2) {
          // Quotient rule: d/dx (ax)/(x + b) at x0 = ab / (x0+b)^2
          const ans = (a * b) / Math.pow(x0 + b, 2);
          const { options, correctAnswer } = buildNumericOptions(ans, [a, (a * x0) / (x0 + b), -ans, ans * 2], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Quotient Rule', difficulty: 'advanced', stem: `Evaluate $f'(${x0})$ for $f(x) = \\frac{${cLead(a, 'x')}}{x + ${b}}$ to $3$ d.p.`, options, correctAnswer, explanation: `$f'(x) = \\frac{a(x+b)-ax}{(x+b)^2} = \\frac{${a * b}}{(x+${b})^2} \\Rightarrow f'(${x0}) = ${fmt(ans, 3)}$.` });
        } else if (m === 3) {
          // Product rule: d/dx (b x^n e^{ax}) at x=1
          const aE = 1 + (qk % 5);
          const bE = 1 + (Math.floor(qk / 5) % 13);
          const ans = bE * (n + aE) * Math.exp(aE);
          const { options, correctAnswer } = buildNumericOptions(ans, [bE * n * aE * Math.exp(aE), bE * aE * Math.exp(aE), bE * n * Math.exp(aE), ans + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Product Rule (Exponential)', difficulty: 'expert', stem: `Find $f'(1)$ for $f(x) = ${cLead(bE, `x^{${n}}`)} e^{${cLead(aE, 'x')}}$ to $2$ d.p.`, options, correctAnswer, explanation: `$f'(x) = ${bE}(${n}x${n - 1 === 1 ? '' : `^{${n - 1}}`} + ${cLead(aE, `x^{${n}}`)})e^{${cLead(aE, 'x')}} \\Rightarrow f'(1) = ${bE}(${n + aE})e^{${aE === 1 ? '' : aE}} = ${fmt(ans, 2)}$.` });
        } else {
          // Implicit differentiation slope of c1 x^2 + a y^2 = c1 + a at (1, 1)
          const c1 = 1 + (Math.floor(qk / 13) % 11);
          const sl = -c1 / a;
          q = makeCourseNum(ctx, { subtopic: 'Implicit Differentiation', difficulty: 'expert', stem: `For the ellipse $${cLead(c1, 'x^2')} + ${cLead(a, 'y^2')} = ${c1 + a}$, compute $\\frac{dy}{dx}$ at $(1, 1)$ (3 d.p., number only).`, correctAnswer: fmt(sl, 3), explanation: `$${2 * c1}x + ${2 * a}y\\frac{dy}{dx}=0 \\Rightarrow \\frac{dy}{dx} = -\\frac{${cLead(c1, 'x')}}{${cLead(a, 'y')}} = -\\frac{${c1}}{${a}} = ${fmt(sl, 3)}$.` });
        }
        break;
      }
      case 15: { // Applications of Differentiation
        const qk = Math.floor(k / 5);
        const r = 2 + (qk % 13);
        const sRaw = 1 + (Math.floor(qk / 3) % 11);
        const s = sRaw === r ? sRaw + 1 : sRaw;
        if (m === 0) {
          const perim = 20 + (qk % 90) * 4;
          const maxArea = (perim / 4) ** 2;
          const { options, correctAnswer } = buildNumericOptions(maxArea, [perim * perim, maxArea * 0.5, maxArea * 2, perim], 0, 'm²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Optimization (Max Area)', difficulty: 'advanced', stem: `A rectangular enclosure is fenced with $${perim}\\,\\text{m}$ of wire. What is the **maximum achievable area**?`, options, correctAnswer, explanation: `Setting $A'(x)=0$ for $A=x(${perim / 2}-x)$ gives a square of side $${perim / 4}\\,\\text{m}$, area $= ${maxArea}\\,\\text{m}^2$.` });
        } else if (m === 1) {
          const xLo = Math.min(r, s);
          const xHi = Math.max(r, s);
          const maxVal = 2 * xLo ** 3 - 3 * (r + s) * xLo ** 2 + 6 * r * s * xLo;
          q = makeCourseNum(ctx, { subtopic: 'Stationary Point Identification', difficulty: 'expert', stem: `Find the **local maximum value** of $f(x) = 2x^3 - ${3 * (r + s)}x^2 + ${6 * r * s}x$ (stationary points at $x=${xLo}$ and $x=${xHi}$). Integer only.`, correctAnswer: String(maxVal), explanation: `Second derivative test $f''(${xLo}) < 0$ confirms local max at $x = ${xLo}$, giving $f(${xLo}) = ${maxVal}$.` });
        } else if (m === 2) {
          const x0 = 1 + (Math.floor(qk / 7) % 11);
          const cN = 1 + (qk % 9);
          const slope = 2 * s * x0;
          const normSlope = -1 / slope;
          const { options, correctAnswer } = buildNumericOptions(normSlope, [slope, -slope, 1 / slope, normSlope * 2], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Normal Line Gradient', difficulty: 'advanced', stem: `Find the gradient of the **normal** to $y = ${cLead(s, 'x^2')} + ${cN}$ at $x = ${x0}$.`, options, correctAnswer, explanation: `Tangent slope $y'(${x0}) = ${slope}$, so normal slope $m_n = -1/${slope} = ${fmt(normSlope, 3)}$.` });
        } else if (m === 3) {
          const drdt = 0.15 + (Math.floor(qk / 13) % 17) * 0.12;
          const dAdt = 2 * Math.PI * r * drdt;
          const { options, correctAnswer } = buildNumericOptions(dAdt, [Math.PI * r * r * drdt, Math.PI * r * drdt, dAdt * 2, dAdt * 0.5], 2, 'cm²/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Related Rates', difficulty: 'expert', stem: `A circular ripple expands with $\\frac{dr}{dt} = ${drdt.toFixed(2)}\\,\\text{cm s}^{-1}$. Find $\\frac{dA}{dt}$ when $r = ${r}\\,\\text{cm}$.`, options, correctAnswer, explanation: `$\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt} = 2\\pi(${r})(${drdt.toFixed(2)}) = ${fmt(dAdt, 2)}\\,\\text{cm}^2\\text{s}^{-1}$.` });
        } else {
          const t0 = 1 + (Math.floor(qk / 11) % 12);
          const cLin = 2 + (qk % 9);
          const v = 3 * t0 * t0 - 2 * s * t0 + cLin;
          q = makeCourseNum(ctx, { subtopic: 'Rectilinear Kinematics (v = ds/dt)', difficulty: 'intermediate', stem: `A particle has displacement $s(t) = t^3 - ${cLead(s, 't^2')} + ${cLin}t$. Compute its instantaneous velocity at $t = ${t0}\\,\\text{s}$ (integer only).`, correctAnswer: String(v), explanation: `$v(t) = s'(t) = 3t^2 - ${2 * s}t + ${cLin} \\Rightarrow v(${t0}) = ${v}\\,\\text{m/s}$.` });
        }
        break;
      }
      case 16: { // Basic Integration
        const qk = Math.floor(k / 5);
        const a = 1 + (qk % 11);
        const b = 1 + (Math.floor(qk / 3) % 13);
        const u = 1 + (Math.floor(qk / 7) % 6);
        const v = u + 1 + (Math.floor(qk / 11) % 5);
        if (m === 0) {
          const val = (a / 3) * (v ** 3 - u ** 3) + (b / 2) * (v ** 2 - u ** 2);
          const { options, correctAnswer } = buildNumericOptions(val, [a * (v ** 2 - u ** 2) + b * (v - u), val * 2, val * 0.5, val + a], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Definite Polynomial Integral', difficulty: 'intermediate', stem: `Evaluate $\\int_{${u}}^{${v}} (${cLead(a, 'x^2')} + ${cLead(b, 'x')})\\,dx$ to $2$ d.p.`, options, correctAnswer, explanation: `$\\left[\\frac{${a}}{3}x^3 + \\frac{${b}}{2}x^2\\right]_{${u}}^{${v}} = ${fmt(val, 2)}$.` });
        } else if (m === 1) {
          const aExp = 1 + (qk % 5);
          const hi = 1 + (Math.floor(qk / 5) % 4);
          const coef = 1 + (Math.floor(qk / 7) % 13);
          const val = (coef / aExp) * (Math.exp(aExp * hi) - 1);
          const coeffFrac = coef === aExp ? '' : `\\frac{${coef}}{${aExp}}`;
          q = makeCourseNum(ctx, { subtopic: 'Exponential Substitution', difficulty: 'advanced', stem: `Evaluate $\\int_{0}^{${hi}} ${coef === 1 ? '' : coef}e^{${cLead(aExp, 'x')}}\\,dx$ to $2$ d.p. (number only).`, correctAnswer: fmt(val, 2), explanation: `$\\left[${coeffFrac}e^{${cLead(aExp, 'x')}}\\right]_0^{${hi}} = ${fmt(val, 2)}$.` });
        } else if (m === 2) {
          const cRad = 1 + (qk % 9);
          const bRad = 1 + (Math.floor(qk / 9) % 15);
          const area = cRad * (2 / 3) * Math.pow(bRad, 3 / 2);
          const { options, correctAnswer } = buildNumericOptions(area, [cRad * Math.pow(bRad, 3 / 2), area * 2, area * 0.5, 2 * cRad * Math.sqrt(bRad)], 2, 'sq units', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Area Under Curve', difficulty: 'advanced', stem: `Find the area under $y = ${cRad === 1 ? '' : cRad}\\sqrt{x}$ between $x = 0$ and $x = ${bRad}$.`, options, correctAnswer, explanation: `$\\int_0^{${bRad}} ${cLead(cRad, 'x^{1/2}')}\\,dx = \\frac{${2 * cRad}}{3}(${bRad})^{3/2} = ${fmt(area, 2)}$.` });
        } else if (m === 3) {
          const pNum = 1 + (Math.floor(qk / 11) % 9);
          const hiU = 1 + (Math.floor(qk / 7) % 4);
          const exact = (pNum * Math.log(1 + a * hiU * hiU)) / (2 * a);
          const { options, correctAnswer } = buildNumericOptions(exact, [pNum * Math.log(1 + a * hiU * hiU), exact * 2, exact * 0.5, exact + 0.3], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Logarithmic u-Substitution', difficulty: 'expert', stem: `Evaluate $\\int_{0}^{${hiU}} \\frac{${cLead(pNum, 'x')}}{1 + ${cLead(a, 'x^2')}}\\,dx$ to $3$ d.p.`, options, correctAnswer, explanation: `Let $u = 1+${cLead(a, 'x^2')} \\Rightarrow du = ${2 * a}x\\,dx$. Integral $= \\frac{${pNum}}{${2 * a}}\\ln(${1 + a * hiU * hiU}) = ${fmt(exact, 3)}$.` });
        } else {
          const dist = 0.5 * a * (v ** 2 - u ** 2) + b * (v - u);
          q = makeCourseNum(ctx, { subtopic: 'Displacement from Velocity', difficulty: 'intermediate', stem: `A body moves with velocity $v(t) = ${cLead(a, 't')} + ${b}\\,\\text{m s}^{-1}$. Find the displacement between $t=${u}\\,\\text{s}$ and $t=${v}\\,\\text{s}$ in $\\text{m}$ (1 d.p., number only).`, correctAnswer: fmt(dist, 1), explanation: `$\\int_{${u}}^{${v}}(${cLead(a, 't')}+${b})\\,dt = ${fmt(dist, 1)}\\,\\text{m}$.` });
        }
        break;
      }
      default:
        q = makeCourseNum(ctx, { subtopic: 'Calculus Drill', difficulty: 'intermediate', stem: `Evaluate $\\int_0^${k + 1} 2x\\,dx$`, correctAnswer: String((k + 1) ** 2), explanation: 'Power rule.' });
    }

    addUniqueQ(ctx, out, q);
    k++;
  }
  return out;
}

let cached: Question[] | null = null;
export function getMth103QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('mth-103', 'mth103', 20260301, TOPICS, buildTopic);
  return cached;
}
