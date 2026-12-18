export type ThemeMode = 'balanced' | 'dusk' | 'daylight';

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
  mapQuery: string;
  miniSubtitle: string;
  doctorCountLabel: string;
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
}

export interface ImagingTest {
  id: string;
  name: string;
  sub: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  lightboxTitle: string;
}

export interface Helpline {
  id: string;
  raw: string;
  display: string;
  label: string;
  primary: boolean;
}

export const PHOTOS = {
  gayatri: '/images/gayatri.jpg',
  verma: '/images/verma.jpg',
  radhika: '/images/radhika.jpg',
  lab: '/images/lab.jpg',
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
    photoAlt: 'M/s Gayatri Medical Store storefront in Kalchini, Alipurduar',
    desc: 'Our primary 24×7 allopathic pharmacy opposite Uttar Latabari Rural Hospital. Stocked with prescription medicines, hospital essentials, and daily healthcare items, with 6 visiting physicians and specialists.',
    address:
      'Opposite Uttar Latabari Rural Hospital, Gandhi Nagar, Nimti Road, P.O. Kalchini, Uttar Latabari, Dist. Alipurduar, West Bengal (735214 / 735217)',
    hours: 'Open 24 Hours (Monday – Sunday)',
    phones: ['7363099741'],
    services: [
      '24×7 Prescription Medicines',
      'Allopathic Chemist & Druggist',
      '6 Visiting Doctors (OPD)',
      'Paytm & UPI Accepted',
      'Affordable / Subsidized Care',
    ],
    mapQuery: 'Gayatri+Medical+Store+Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar',
    miniSubtitle: 'Open 24×7 • Opposite Uttar Latabari R.H.',
    doctorCountLabel: '6 Visiting Doctors',
  },
  verma: {
    id: 'verma',
    shortName: 'Verma Diagnostic Centre',
    tagLabel: 'Branch',
    name: 'Verma Diagnostic Centre',
    role: 'Branch • Diagnostics & Clinical Lab',
    isMain: false,
    photo: PHOTOS.verma,
    photoAlt:
      'Verma Diagnostic Centre signboard listing Ultrasound, Digital X-Ray, Pathology, ECG and Echocardiography',
    desc: 'Dedicated imaging, cardiac testing, and pathology branch of Gayatri Medical Store. Offers Ultrasound (USG), Digital X-Ray, Dental X-Ray, 12-Lead ECG, Echocardiography, clinical lab panels, and Home Sample Collection.',
    address:
      'Near Uttar Lothabari R.H. (Rural Hospital), P.O. Kalchini, Dist. Alipurduar, West Bengal',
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
    mapQuery: 'Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar',
    miniSubtitle: 'USG, X-Ray, ECG, Echo & Pathology',
    doctorCountLabel: '7 Visiting Doctors',
  },
  radhika: {
    id: 'radhika',
    shortName: 'Radhika Homeo Pharmacy',
    tagLabel: 'Branch',
    name: 'M/s Radhika Homeo Pharmacy',
    role: 'Branch • Homoeopathic Pharmacy',
    isMain: false,
    photo: PHOTOS.radhika,
    photoAlt: 'M/s Radhika Homeo Pharmacy storefront near R.H. Hospital',
    desc: 'Our dedicated homoeopathy branch located near R.H. Hospital, carrying classical homoeopathic dilutions, mother tinctures, and biochemic remedies alongside specialist homoeopathy consultation.',
    address:
      'Near R.H. Hospital (Uttar Latabari Rural Hospital), P.O. Kalchini, Dist. Alipurduar, West Bengal',
    hours: 'Call 73630 99741 for daily pharmacy & doctor timings',
    phones: ['7363099741', '9735035830'],
    services: [
      'Homoeopathic Dilutions',
      'Mother Tinctures & Biochemic',
      'BHMS Doctor Consultation',
      'Paytm & UPI Accepted',
    ],
    mapQuery: 'Uttar+Latabari+Rural+Hospital+Kalchini+Alipurduar',
    miniSubtitle: 'Homoeopathic remedies & BHMS care',
    doctorCountLabel: '1 Visiting Doctor',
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
    schedule: 'Call 73630 99741 to confirm',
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
    schedule: 'Call 73630 99741 to confirm',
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
    schedule: 'Call 73630 99741 to confirm',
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
    schedule: 'Call 97350 35830 to confirm',
    days: ['Appointment'],
  },
  {
    id: 'd12',
    name: 'Dr. D. Roy',
    specialty: 'Consultant Ultrasonographer',
    qual: 'M.B.B.S., C.B.E.T. • Dept. of Radiology',
    reg: 'Reg. No. 75157 (WBHC)',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Call 97350 35830 to confirm',
    days: ['Appointment'],
  },
  {
    id: 'd13',
    name: 'Dr. Subhadip Kundu',
    specialty: 'Dental Surgeon',
    qual: 'B.D.S. (Bangalore, Karnataka)',
    reg: '',
    branch: 'verma',
    branchLabel: 'Verma Diagnostic (Branch)',
    schedule: 'Call 73630 99741 to confirm',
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
    schedule: 'Call 73630 99741 to confirm',
    days: ['Appointment'],
  },
];

export const DAY_FILTERS: { value: string; label: string }[] = [
  { value: 'all', label: 'All Days' },
  { value: 'Sunday', label: 'Sunday' },
  { value: 'Monday', label: 'Monday' },
  { value: 'Tuesday', label: 'Tuesday' },
  { value: 'Wednesday', label: 'Wednesday' },
  { value: 'Friday', label: 'Friday' },
  { value: 'Appointment', label: 'Call to Confirm' },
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

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gayatri',
    src: PHOTOS.gayatri,
    alt: 'M/s Gayatri Medical Store main entrance and counter',
    title: 'M/s Gayatri Medical Store',
    caption: 'Main Shop • 24×7 Chemist & Druggist',
    lightboxTitle: 'M/s Gayatri Medical Store (Main Shop) — P.O. Kalchini, Dist. Alipurduar',
  },
  {
    id: 'verma',
    src: PHOTOS.verma,
    alt: 'Verma Diagnostic Centre outdoor signboard',
    title: 'Verma Diagnostic Centre',
    caption: 'Branch • USG, Digital X-Ray, ECG, Echo',
    lightboxTitle: 'Verma Diagnostic Centre (Branch) — Near Uttar Lothabari RH, Kalchini',
  },
  {
    id: 'radhika',
    src: PHOTOS.radhika,
    alt: 'M/s Radhika Homeo Pharmacy storefront and shelves',
    title: 'M/s Radhika Homeo Pharmacy',
    caption: 'Branch • Homoeopathic Remedies & Care',
    lightboxTitle: 'M/s Radhika Homeo Pharmacy (Branch) — Near R.H. Hospital, Kalchini',
  },
  {
    id: 'lab',
    src: PHOTOS.lab,
    alt: 'Clinical pathology laboratory board with test departments',
    title: 'Clinical Pathology Lab',
    caption: 'Branch • Home Sample Collection',
    lightboxTitle: 'Clinical Pathology Laboratory — Home Sample Collection: 7363099741 / 9735035830',
  },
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

export function formatPhoneDisplay(raw: string): string {
  return raw.length === 10 ? `+91 ${raw.slice(0, 5)} ${raw.slice(5)}` : raw;
}
