export type BranchId = 'gayatri' | 'verma' | 'radhika';

export interface Branch {
  id: BranchId;
  shortName: string;
  tagLabel: string;
  name: string;
  role: string;
  isMain: boolean;
  photo: string;
  photoAlt: string;
  desc: string;
  address: string;
  hours: string;
  phones: string[];
  services: string[];
  mapQuery?: string;
  photoFit: 'cover' | 'contain';
  photoSize: { width: number; height: number };
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qual: string;
  reg: string;
  branch: BranchId;
  branchLabel: string;
  schedule: string;
  days: string[];
  /** Number to call to confirm timing; defaults to the main helpline. */
  callNumber?: string;
}

export interface ImagingTest {
  id: string;
  name: string;
  sub: string;
}

export interface Helpline {
  id: string;
  raw: string;
  display: string;
  label: string;
  primary: boolean;
}

export const PHOTOS = {
  gayatri: '/images/Img-1.webp',
  verma: '/images/Img-3.webp',
  radhika: '/images/radhika.jpg',
} as const;

export const BRANCH_ORDER: BranchId[] = ['gayatri', 'verma', 'radhika'];

export const BRANCHES: Record<BranchId, Branch> = {
  gayatri: {
    id: 'gayatri',
    shortName: 'Gayatri Medical Store',
    tagLabel: 'Main Shop',
    name: 'M/s Gayatri Medical Store',
    role: 'Main Shop • Chemist & Druggist',
    isMain: true,
    photo: PHOTOS.gayatri,
    photoFit: 'cover',
    photoSize: { width: 900, height: 1200 },
    photoAlt: 'M/s Gayatri Medical Store storefront in Kalchini, Alipurduar',
    desc: 'Our primary 24×7 allopathic pharmacy opposite Uttar Latabari Rural Hospital. Stocked with prescription medicines, hospital essentials, and daily healthcare items, with visiting physicians and specialists.',
    address:
      'Opposite Uttar Latabari Rural Hospital, Gandhi Nagar, Nimti Road, P.O. Kalchini, Uttar Latabari, Dist. Alipurduar, West Bengal (735214 / 735217)',
    hours: 'Open 24 Hours (Monday – Sunday)',
    phones: ['7363099741'],
    services: [
      '24×7 Prescription Medicines',
      'Allopathic Chemist & Druggist',
      'Visiting Doctors (OPD)',
      'Paytm & UPI Accepted',
      'Affordable / Subsidized Care',
    ],
    mapQuery: 'Gayatri+Medical+Store+Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar',
  },
  verma: {
    id: 'verma',
    shortName: 'Verma Diagnostic Centre',
    tagLabel: 'Branch',
    name: 'Verma Diagnostic Centre',
    role: 'Branch • Diagnostics & Clinical Lab',
    isMain: false,
    photo: PHOTOS.verma,
    photoFit: 'contain',
    photoSize: { width: 1400, height: 525 },
    photoAlt:
      'Verma Diagnostic Centre signboard listing Ultrasound, Digital X-Ray, Pathology, ECG and Echocardiography',
    desc: 'Dedicated imaging, cardiac testing, and pathology branch of Gayatri Medical Store. Offers Ultrasound (USG), Digital X-Ray, Dental X-Ray, 12-Lead ECG, Echocardiography, clinical lab panels, and Home Sample Collection.',
    address:
      'Near Uttar Latabari R.H. (Rural Hospital), P.O. Kalchini, Dist. Alipurduar, West Bengal',
    hours: 'Daily Diagnostics • Specialist OPD & USG on scheduled days',
    phones: ['7363099741', '9735035830'],
    services: [
      'Ultrasound (USG)',
      'Digital X-Ray & Dental X-Ray',
      'Digital ECG (12 Leads)',
      'Echocardiography',
      'Pathology (Blood, Urine & Stool)',
      'Home Sample Collection',
    ],
  },
  radhika: {
    id: 'radhika',
    shortName: 'Radhika Homeo Pharmacy',
    tagLabel: 'Branch',
    name: 'M/s Radhika Homeo Pharmacy',
    role: 'Branch • Homoeopathic Pharmacy',
    isMain: false,
    photo: PHOTOS.radhika,
    photoFit: 'cover',
    photoSize: { width: 960, height: 540 },
    photoAlt: 'M/s Radhika Homeo Pharmacy storefront near R.H. Hospital',
    desc: 'Our dedicated homoeopathy branch located near R.H. Hospital, carrying classical homoeopathic dilutions, mother tinctures, and biochemic remedies alongside specialist homoeopathy consultation.',
    address:
      'Near R.H. Hospital (Uttar Latabari Rural Hospital), P.O. Kalchini, Dist. Alipurduar, West Bengal',
    hours: 'Call for daily pharmacy & doctor timings',
    phones: ['7363099741', '9735035830'],
    services: [
      'Homoeopathic Dilutions',
      'Mother Tinctures & Biochemic',
      'BHMS Doctor Consultation',
      'Paytm & UPI Accepted',
    ],
  },
};

export const DOCTORS: Doctor[] = [
  // Gayatri Medical Store (Main Shop)
  {
    id: 'd1',
    name: 'Dr. Mrinmoy Bairagi',
    specialty: 'Child Specialist (Paediatrics)',
    qual: 'M.B.B.S., M.D. (Paediatrics), P.G.P.N. (Boston Univ., U.S.A.)',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Every Tuesday • 4:00 PM',
    days: ['Tuesday'],
  },
  {
    id: 'd2',
    name: 'Dr. Jhumee Baraik',
    specialty: 'Gynaecologist',
    qual: 'M.B.B.S. (Kol), M.S. (Obst. & Gynae)',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Every Wednesday • 3:00 PM',
    days: ['Wednesday'],
  },
  {
    id: 'd3',
    name: 'Dr. Amlan Paira',
    specialty: 'Ayurvedic Physician',
    qual: 'B.Sc., B.M.A.S. (Cal), H & FWT & PET (Cal)',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Every Wednesday • 1:00 PM',
    days: ['Wednesday'],
  },
  {
    id: 'd4',
    name: 'Dr. Sailen Sarkar',
    specialty: 'General Physician',
    qual: 'M.O.R.H.C. Hospital',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
  },
  {
    id: 'd5',
    name: 'Dr. A. Kumar',
    specialty: 'General Physician',
    qual: 'M.B.B.S. (Patna)',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
  },
  {
    id: 'd6',
    name: 'Dr. Arijit Chowdhury',
    specialty: 'Dental Surgeon',
    qual: 'B.D.S., M.D.S. (Dental Surgeon)',
    reg: '',
    branch: 'gayatri',
    branchLabel: 'Gayatri Medical (Main)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
  },
  // Verma Diagnostic Centre (Branch)
  {
    id: 'd7',
    name: 'Dr. Anubhuti Jha',
    specialty: 'Obstetrician & Gynaecologist',
    qual: 'M.B.B.S., M.S. (Obs. & Gynae) • Gold Medalist',
    reg: 'Reg. No. 85006 (WBMC)',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Every Sunday • 12:00 PM',
    days: ['Sunday'],
  },
  {
    id: 'd8',
    name: 'Dr. Swarup Paul',
    specialty: 'Orthopaedic Surgeon',
    qual: 'M.B.B.S., M.S. (Orthopaedic) • Trauma, Arthroplasty, Arthroscopy • Attached to Alipurduar District Hospital',
    reg: 'Reg. No. 75952',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Every Sunday • 3:00 PM',
    days: ['Sunday'],
  },
  {
    id: 'd9',
    name: 'Dr. Ramadas Murmu',
    specialty: 'Radiologist (Ultrasound)',
    qual: 'M.B.B.S., M.D., D.M.R.D. (Kol)',
    reg: '',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Mon & Fri • 10:00 AM – 4:00 PM',
    days: ['Monday', 'Friday'],
  },
  {
    id: 'd10',
    name: 'Dr. Debjit Roy',
    specialty: 'Ultrasound Specialist',
    qual: 'R.M.O., C.T., C.B.E.T.',
    reg: '',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Sun 11 AM–1 PM • Wed 3 PM–5 PM',
    days: ['Sunday', 'Wednesday'],
  },
  {
    id: 'd11',
    name: 'Dr. Ravikanth Reddy',
    specialty: 'Radiologist',
    qual: 'M.D., D.N.B., E.D.I.R., F.R.C.R.',
    reg: 'Reg. No. 83065 (WBMC)',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
    callNumber: '9735035830',
  },
  {
    id: 'd12',
    name: 'Dr. D. Roy',
    specialty: 'Consultant Ultrasonographer',
    qual: 'M.B.B.S., C.B.E.T. • Dept. of Radiology',
    reg: 'Reg. No. 75157 (WBHC)',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
    callNumber: '9735035830',
  },
  {
    id: 'd13',
    name: 'Dr. Subhadip Kundu',
    specialty: 'Dental Surgeon',
    qual: 'B.D.S. (Bangalore, Karnataka)',
    reg: '',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
  },
  // Radhika Homeo Pharmacy (Branch)
  {
    id: 'd14',
    name: 'Dr. Soumita Kundu',
    specialty: 'Homeopathy Doctor',
    qual: 'B.H.M.S. (Kolkata)',
    reg: '',
    branch: 'radhika',
    branchLabel: 'Radhika Homeo (Branch)',
    schedule: 'Call to confirm',
    days: ['Appointment'],
  },
];

export const IMAGING_TESTS: ImagingTest[] = [
  {
    id: 'usg',
    name: 'Ultrasound (USG)',
    sub: 'Abdomen, pregnancy & routine scans with specialist radiologists',
  },
  {
    id: 'xray',
    name: 'Digital X-Ray',
    sub: 'High-clarity digital radiographs with quick reporting',
  },
  {
    id: 'dental-xray',
    name: 'Dental Digital X-Ray',
    sub: 'Targeted dental imaging for root & jaw evaluation',
  },
  {
    id: 'ecg',
    name: 'Digital ECG (12 Leads)',
    sub: '12-lead electrocardiogram cardiac screening',
  },
  {
    id: 'echo',
    name: 'Echocardiography',
    sub: 'Cardiac ultrasound (Eco-Cardiography)',
  },
  {
    id: 'pathology',
    name: 'Pathology (Blood, Urine & Stool)',
    sub: 'Routine & diagnostic sample testing with home collection',
  },
];

export const LAB_DEPTS: string[] = [
  'Haematology',
  'Biochemistry',
  'Microbiology',
  'Serology',
  'Urine Analysis',
];

export const HELPLINES: Helpline[] = [
  {
    id: 'main',
    raw: '7363099741',
    display: '+91 73630 99741',
    label: 'Main Pharmacy & Appointments',
    primary: true,
  },
  {
    id: 'lab',
    raw: '9735035830',
    display: '+91 97350 35830',
    label: 'Verma Lab & Home Collection',
    primary: false,
  },
];

export const BOOKING_SERVICES = [
  {
    value: 'Doctor Consultation',
    label: 'Doctor Consultation (OPD Slot)',
  },
  {
    value: 'Lab Test / Home Sample Collection',
    label: 'Lab Test / Home Sample Collection (Verma Diagnostic)',
  },
  {
    value: 'Medicine Availability Check',
    label: 'Medicine Availability Check (Gayatri 24×7 Main)',
  },
  {
    value: 'Homoeopathy Enquiry',
    label: 'Homoeopathy Medicine / Consultation (Radhika Homeo)',
  },
] as const;

export const BOOKING_BRANCH_OPTIONS = [
  'M/s Gayatri Medical Store (Main Shop)',
  'Verma Diagnostic Centre (Branch)',
  'M/s Radhika Homeo Pharmacy (Branch)',
] as const;

export const DOCTOR_SERVICE = 'Doctor Consultation';

/** For every service except a doctor consultation, the branch is implied. */
export const SERVICE_DEFAULT_BRANCH: Record<string, string | undefined> = {
  'Lab Test / Home Sample Collection': BOOKING_BRANCH_OPTIONS[1],
  'Medicine Availability Check': BOOKING_BRANCH_OPTIONS[0],
  'Homoeopathy Enquiry': BOOKING_BRANCH_OPTIONS[2],
};

export const MAIN_PHONE = HELPLINES[0].raw;
export const WHATSAPP_URL = 'https://wa.me/91' + MAIN_PHONE;

/** Weekday name in India (the shop's time zone), e.g. "Sunday". */
export function getTodayName(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(now);
}

export function isAvailableToday(doc: Doctor, today: string = getTodayName()): boolean {
  return doc.days.includes(today);
}

export function getDoctorCount(branchId?: BranchId): number {
  return branchId ? DOCTORS.filter((d) => d.branch === branchId).length : DOCTORS.length;
}

export function formatPhoneDisplay(raw: string): string {
  return raw.length === 10 ? `+91 ${raw.slice(0, 5)} ${raw.slice(5)}` : raw;
}
