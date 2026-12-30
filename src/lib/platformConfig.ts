export const PLATFORM_DEFAULTS = {
  platformName: 'JIMSKAY ACADEMIC HUB',
  shortName: 'Jimskay Hub',
  tagline: 'University learning, structured question banks, and realistic CBT preparation.',
  defaultInstitution: 'Obafemi Awolowo University (OAU)',
  defaultSession: '2025/2026',
  defaultSemester: 'Harmattan' as const,
  defaultLevel: '100 Level',
  defaultTargetQuestions: 5000,
  bootstrappedAdminEmail: 'jimohjamihu6@gmail.com',
};

export const OAU_LOGO_URL = '/oau-logo.png';
export const OAU_LOGO_FALLBACK_URL = '/oau-logo.png';
export const HERO_LIBRARY_IMAGE = '/src/assets/images/hero_campus_library_1798129362054.jpg';
export const MATH_COVER_IMAGE = '/src/assets/images/course_stem_calculus_1798129361499.jpg';
export const CHEM_COVER_IMAGE = '/src/assets/images/course_chemistry_lab_1798129363753.jpg';
export const PHY_COVER_IMAGE = '/src/assets/images/course_physics_optics_1798129362247.jpg';

export const INSTITUTIONS = [
  'Obafemi Awolowo University (OAU)',
  'University of Ibadan (UI)',
  'University of Lagos (UNILAG)',
  'Ahmadu Bello University (ABU)',
  'Other Institution (Configurable)',
];

export const OAU_COLLEGES = [
  'None (Direct Faculty)',
  'College of Health Sciences',
];

export const FACULTIES_BY_COLLEGE: Record<string, string[]> = {
  'None (Direct Faculty)': [
    'Faculty of Technology',
    'Faculty of Science',
    'Faculty of Computing Science and Engineering',
    'Faculty of Administration',
    'Faculty of Agriculture',
    'Faculty of Arts',
    'Faculty of Education',
    'Faculty of Environmental Design and Management',
    'Faculty of Law',
    'Faculty of Pharmacy',
    'Faculty of Social Sciences',
    'Other Faculty',
  ],
  'College of Health Sciences': [
    'Faculty of Basic Medical Sciences',
    'Faculty of Clinical Sciences',
    'Faculty of Dentistry',
  ],
};

export const FACULTIES_BY_OAU = [
  'Faculty of Administration',
  'Faculty of Agriculture',
  'Faculty of Arts',
  'Faculty of Basic Medical Sciences',
  'Faculty of Clinical Sciences',
  'Faculty of Computing Science and Engineering',
  'Faculty of Dentistry',
  'Faculty of Education',
  'Faculty of Environmental Design and Management',
  'Faculty of Law',
  'Faculty of Pharmacy',
  'Faculty of Science',
  'Faculty of Social Sciences',
  'Faculty of Technology',
  'Other Faculty',
];

export const DEPARTMENTS_BY_FACULTY: Record<string, string[]> = {
  'Faculty of Administration': [
    'Accounting',
    'Business Administration',
    'International Relations',
    'Local Government and Development Studies',
    'Public Administration',
  ],
  'Faculty of Agriculture': [
    'Agricultural Economics',
    'Agricultural Extension and Rural Development',
    'Animal Sciences',
    'Crop Production and Protection',
    'Family Nutrition and Consumer Sciences',
    'Plant Science',
    'Soil Science and Land Resources Management',
  ],
  'Faculty of Arts': [
    'Dramatic Arts',
    'English',
    'Foreign Languages',
    'History',
    'Linguistics and African Languages',
    'Music',
    'Philosophy',
    'Religious Studies',
  ],
  'Faculty of Basic Medical Sciences': [
    'Anatomy and Cell Biology',
    'Haematology and Immunology',
    'Human Nutrition and Dietetics',
    'Medical Biochemistry',
    'Medical Microbiology and Parasitology',
    'Medical Pharmacology and Therapeutics',
    'Medical Rehabilitation',
    'Morbid Anatomy and Forensic Medicine',
    'Nursing Sciences',
    'Physiological Sciences',
  ],
  'Faculty of Clinical Sciences': [
    'Anaesthesia',
    'Community Health and Nutrition',
    'Dermatology and Venereology',
    'Medicine',
    'Mental Health',
    'Obstetrics, Gynaecology and Perinatology',
    'Ophthalmology',
    'Orthopaedics and Traumatology',
    'Paediatrics and Child Health',
    'Radiology',
    'Surgery',
  ],
  'Faculty of Computing Science and Engineering': [
    'Computer Engineering',
    'Computer Science and Cyber Security',
    'Information Systems',
    'Intelligent System Engineering',
    'Software Engineering',
  ],
  'Faculty of Dentistry': [
    'Child Dental Health',
    'Oral and Maxillofacial Surgery and Oral Pathology',
    'Preventive and Community Dentistry',
    'Restorative Dentistry',
  ],
  'Faculty of Education': [
    'Adult Education and Lifelong Learning',
    'Arts and Social Sciences Education',
    'Counselling and Human Development',
    'Educational Foundations and Counselling',
    'Educational Management',
    'Institute of Education',
    'Physical and Health Education',
    'Science and Technology Education',
  ],
  'Faculty of Environmental Design and Management': [
    'Architecture',
    'Building',
    'Estate Management',
    'Fine and Applied Arts',
    'Quantity Surveying',
    'Surveying and Geoinformatics',
    'Urban and Regional Planning',
  ],
  'Faculty of Law': [
    'Business Law',
    'International Law',
    'Jurisprudence and Private Law',
    'Public Law',
  ],
  'Faculty of Pharmacy': [
    'Clinical Pharmacy and Pharmacy Administration',
    'Drug Research and Production Unit (DRPU)',
    'Pharmaceutical Chemistry',
    'Pharmaceutical Microbiology',
    'Pharmaceutics and Industrial Pharmacy',
    'Pharmacognosy',
    'Pharmacology',
  ],
  'Faculty of Science': [
    'Biochemistry and Molecular Biology',
    'Botany',
    'Chemistry',
    'Geology',
    'Mathematics',
    'Microbiology',
    'Physics and Engineering Physics',
    'Statistics',
    'Zoology',
  ],
  'Faculty of Social Sciences': [
    'Demography and Social Statistics',
    'Economics',
    'Geography',
    'Political Science',
    'Psychology',
    'Sociology and Anthropology',
  ],
  'Faculty of Technology': [
    'Aerospace Engineering',
    'Agricultural and Environmental Engineering',
    'African Institute for Science Policy and Innovation (AISPI)',
    'Chemical Engineering',
    'Civil Engineering',
    'Electronic and Electrical Engineering',
    'Food Science and Technology',
    'Materials Science and Engineering',
    'Mechanical Engineering',
  ],
  'Other Faculty': ['General / Inter-Faculty Programme'],
};

export const DEPARTMENTS_SUGGESTIONS = Array.from(
  new Set(Object.values(DEPARTMENTS_BY_FACULTY).flat())
);

/**
 * Automatically recommends courses from the 13 starter OAU 100-level courses
 * based on the student's selected department and faculty.
 */
export function getRecommendedCoursesForDepartment(
  department: string,
  faculty: string,
  availableCourseIds: string[]
): string[] {
  const dept = department.toLowerCase();
  const fac = faculty.toLowerCase();
  const all13 = [
    'mth-101',
    'mth-103',
    'chm-101',
    'chm-107',
    'phy-101',
    'phy-103',
    'phy-107',
    'get-101',
    'gst-111',
    'mee-101',
    'cee-101',
    'lib-001',
    'bio-101',
  ];

  let recommended: string[] = [];

  if (
    dept.includes('engineering') ||
    dept.includes('computer') ||
    dept.includes('software') ||
    dept.includes('food science') ||
    dept.includes('materials') ||
    dept.includes('information systems') ||
    dept.includes('cyber') ||
    dept.includes('intelligent system') ||
    dept.includes('aerospace') ||
    fac.includes('technology') ||
    fac.includes('computing')
  ) {
    recommended = [
      'mth-101',
      'mth-103',
      'chm-101',
      'chm-107',
      'phy-101',
      'phy-103',
      'phy-107',
      'get-101',
      'gst-111',
      'mee-101',
      'cee-101',
      'lib-001',
    ];
    if (dept.includes('agricultural') || dept.includes('food')) {
      recommended.push('bio-101');
    }
  } else if (
    dept.includes('medicine') ||
    dept.includes('anatomy') ||
    dept.includes('surgery') ||
    dept.includes('dent') ||
    dept.includes('oral') ||
    dept.includes('nursing') ||
    dept.includes('rehabilitation') ||
    dept.includes('nutrition') ||
    dept.includes('physiol') ||
    dept.includes('haematology') ||
    dept.includes('immunology') ||
    dept.includes('anaesthesia') ||
    dept.includes('radiology') ||
    dept.includes('paediatric') ||
    dept.includes('ophthalm') ||
    dept.includes('orthopaed') ||
    dept.includes('dermatol') ||
    dept.includes('mental health') ||
    dept.includes('obstetrics') ||
    dept.includes('community health') ||
    dept.includes('pharmac') ||
    dept.includes('drug research') ||
    dept.includes('biochemistry') ||
    dept.includes('botany') ||
    dept.includes('plant science') ||
    dept.includes('zoology') ||
    dept.includes('microbiology') ||
    dept.includes('agric') ||
    dept.includes('animal') ||
    dept.includes('crop') ||
    dept.includes('soil') ||
    fac.includes('basic medical') ||
    fac.includes('clinical') ||
    fac.includes('dentistry') ||
    fac.includes('health') ||
    fac.includes('pharmacy') ||
    fac.includes('agriculture')
  ) {
    recommended = [
      'bio-101',
      'chm-101',
      'chm-107',
      'phy-101',
      'phy-107',
      'mth-101',
      'gst-111',
      'lib-001',
    ];
  } else if (
    dept.includes('mathematics') ||
    dept.includes('statistics') ||
    dept.includes('physics') ||
    dept.includes('chemistry') ||
    dept.includes('geology') ||
    fac.includes('science')
  ) {
    recommended = [
      'mth-101',
      'mth-103',
      'chm-101',
      'chm-107',
      'phy-101',
      'phy-103',
      'phy-107',
      'gst-111',
      'lib-001',
    ];
    if (dept.includes('chemistry') || dept.includes('geology')) {
      recommended.push('bio-101');
    }
  } else if (fac.includes('environmental')) {
    recommended = [
      'mth-101',
      'phy-101',
      'phy-107',
      'mee-101',
      'cee-101',
      'gst-111',
      'lib-001',
    ];
  } else if (
    fac.includes('arts') ||
    fac.includes('law') ||
    fac.includes('administration') ||
    fac.includes('social sciences') ||
    fac.includes('education')
  ) {
    if (dept.includes('science and technology education')) {
      recommended = ['mth-101', 'chm-101', 'phy-101', 'bio-101', 'gst-111', 'lib-001'];
    } else if (dept.includes('economics') || dept.includes('demography') || dept.includes('geography')) {
      recommended = ['mth-101', 'gst-111', 'lib-001'];
    } else {
      recommended = ['gst-111', 'lib-001'];
    }
  } else {
    recommended = ['mth-101', 'phy-101', 'chm-101', 'bio-101', 'gst-111', 'lib-001'];
  }

  const deduped = Array.from(new Set(recommended));
  const allowed = availableCourseIds.length > 0 ? new Set(availableCourseIds) : new Set(all13);
  const filtered = deduped.filter((id) => allowed.has(id));
  return filtered.length > 0 ? filtered : Array.from(allowed).slice(0, 6);
}

export const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level'];

export const CSV_QUESTION_TEMPLATE = `courseCode,topicTitle,subtopic,difficulty,questionType,stem,optionA,optionB,optionC,optionD,correctAnswer,explanation,workedSolution,formula,sourceClassification
MTH101,Sets and Logic,De Morgan Laws,beginner,mcq_single,"If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∩ B?","{1, 4}","{2, 3}","{1, 2, 3, 4}","∅","{2, 3}","The intersection contains only elements common to both sets.","Check each element of A: 2 and 3 also appear in B.","A ∩ B = {x | x ∈ A and x ∈ B}",original
PHY101,Kinematics,Equations of Motion,intermediate,numerical,"A particle starts from rest and accelerates uniformly at 4 m/s² for 5 s. Find its final velocity in m/s.",,,,,"20","Using v = u + at with u = 0.","v = 0 + (4)(5) = 20 m/s.","v = u + at",original`;

export function sanitizeId(raw: string): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9_\-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
