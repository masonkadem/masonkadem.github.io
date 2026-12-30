export interface ScholarCitation {
  num: number;
  title: string;
  venue: string;
  year: string;
  href: string;
}

export interface CourseItem {
  code: string;
  title: string;
  role?: string;
  institution:
    | 'McMaster'
    | 'Mohawk'
    | 'Western'
    | 'Fanshawe'
    | 'Vector Institute'
    | 'STEM Canada';
}

export const SCHOLAR_CITATIONS: Record<number, ScholarCitation> = {
  1: {
    num: 1,
    title: 'Interpreting Transformers Through Attention Head Intervention',
    venue: 'arXiv:2601.04398',
    year: '2026',
    href: 'https://arxiv.org/abs/2601.04398',
  },
  2: {
    num: 2,
    title: 'Cross-Site Transformers Are Robust Heart Rate Estimators',
    venue: 'IEEE Sensors Applications Symposium (SAS) / arXiv:2611.28366',
    year: '2027',
    href: 'https://arxiv.org/abs/2611.28366',
  },
  3: {
    num: 3,
    title: 'Mechanistically Interpretable Wearable-Based Sleep Staging',
    venue: 'IEEE Annual Congress on Artificial Intelligence of Things (AIoT)',
    year: '2025',
    href: 'https://ieeexplore.ieee.org/document/11416354',
  },
  4: {
    num: 4,
    title:
      'Human-Centered Ambient and Wearable Sensing for Automated Monitoring in Dementia Care: A Scoping Review',
    venue: 'IEEE Internet of Things Journal / arXiv:2603.05516',
    year: '2026',
    href: 'https://arxiv.org/abs/2603.05516',
  },
  5: {
    num: 5,
    title: "XGBoost for Interpretable Alzheimer's Decision Support",
    venue: 'Proceedings of the AAAI Symposium Series',
    year: '2023',
    href: 'https://doi.org/10.1609/aaaiss.v1i1.27491',
  },
  6: {
    num: 6,
    title:
      'An Ultrasound-Exclusive Non-Invasive Computational Diagnostic Framework for Personalized Cardiology of Aortic Valve Stenosis',
    venue: 'Medical Image Analysis',
    year: '2023',
    href: 'https://doi.org/10.1016/j.media.2023.102795',
  },
  7: {
    num: 7,
    title:
      'Hemodynamic Modeling, Medical Imaging, and Machine Learning and Their Applications to Cardiovascular Interventions',
    venue: 'IEEE Reviews in Biomedical Engineering (Featured Article)',
    year: '2022',
    href: 'https://pubmed.ncbi.nlm.nih.gov/35015648/',
  },
  8: {
    num: 8,
    title: 'Human-Clinical AI Agent Collaboration',
    venue: 'Proceedings of the AAAI Symposium Series',
    year: '2025',
    href: 'https://doi.org/10.1609/aaaiss.v6i1.36060',
  },
  9: {
    num: 9,
    title: 'Protocol-Dependence of Middle Cerebral Artery Dilation to Modest Hypercapnia',
    venue: 'Applied Physiology, Nutrition, and Metabolism',
    year: '2021',
    href: 'https://doi.org/10.1139/apnm-2021-0220',
  },
  10: {
    num: 10,
    title: 'Exploring Cerebrovascular Function in Osteoarthritis: "Heads-up"',
    venue: 'Physiological Reports',
    year: '2019',
    href: 'https://doi.org/10.14814/phy2.14212',
  },
  11: {
    num: 11,
    title:
      'Perception Is All You Need: A Neuroscience Framework for Low Cost Sensorless Gaze in HRI',
    venue: 'arXiv:2604.09829',
    year: '2026',
    href: 'https://arxiv.org/abs/2604.09829',
  },
  12: {
    num: 12,
    title: 'Pupil Dilation Is Sensitive to Semantic Ambiguity and Acoustic Degradation',
    venue: 'Trends in Hearing',
    year: '2020',
    href: 'https://doi.org/10.1177/2331216520964068',
  },
};

export const COURSES: CourseItem[] = [
  {
    code: 'KINESIOL 731',
    title: 'Supervised Machine Learning for the Physiologist',
    role: 'Graduate Course',
    institution: 'McMaster',
  },
  {
    code: 'MECHENG 4BF3',
    title: 'Biofluid Mechanics Systems',
    role: 'Guest Lecturer',
    institution: 'McMaster',
  },
  {
    code: 'KIN 4B03',
    title: 'Cardiovascular Disease, Pathophysiology and Rehabilitation',
    role: 'Guest Lecturer',
    institution: 'McMaster',
  },
  {
    code: 'ENGINEER 1PA3',
    title: 'Introduction to Engineering Design and Practice',
    role: 'TA',
    institution: 'McMaster',
  },
  {
    code: 'COMP 10261',
    title: 'Introduction to Intelligent Systems',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'COMP 10001',
    title: 'Programming Fundamentals',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'COMP 10259',
    title: 'Client Side Web Programming',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'COMP CO835',
    title: 'AI System Design',
    role: 'Developed',
    institution: 'Mohawk',
  },
  {
    code: 'COMP CO836',
    title: 'Foundations of Artificial Intelligence',
    role: 'Developed',
    institution: 'Mohawk',
  },
  {
    code: 'COMP CO710',
    title: 'HTML and CSS',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'COMP 10294',
    title: 'AI System Design',
    role: 'Developed',
    institution: 'Mohawk',
  },
  {
    code: 'COMP 10219',
    title: 'Digital Forensics',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'CYBR 10011',
    title: 'Cyber Security Management',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'INFO 10302',
    title: 'Data Analytics for Healthcare',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'INFO 10300',
    title: 'Digital Health Devices',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'INFO 10298',
    title: 'Telehealth, Virtual Hospitals and Remote Patient Monitoring',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'MGMT 10180',
    title: 'Change Management and Process Modelling',
    role: 'Professor',
    institution: 'Mohawk',
  },
  {
    code: 'SRTY-3009',
    title: 'Computational Intelligence for Security',
    role: 'Developed',
    institution: 'Fanshawe',
  },
  {
    code: 'PSYCH 2820E',
    title: 'Research Methods and Statistics',
    role: 'TA',
    institution: 'Western',
  },
  {
    code: 'Vector Institute',
    title: 'ML Fundamentals',
    role: 'Instructor',
    institution: 'Vector Institute',
  },
  {
    code: 'STEM Canada',
    title: 'Applied AI',
    role: 'Developed',
    institution: 'STEM Canada',
  },
];
