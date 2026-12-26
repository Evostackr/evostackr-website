export type { Product } from './data/products';
export { products } from './data/products';
export type { Service } from './data/services';
export { services } from './data/services';

export interface CaseStudy {
  id: string;
  name: string;
  category: string;
  problem: string;
  solution: string;
  technologies: string[];
  url?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'sms-campaign-manager-case',
    name: 'SMS Campaign Manager',
    category: 'Android Engineering',
    problem: 'Businesses face prohibitive third-party SMS gateway fees and carrier rate-limiting when conducting bulk mobile outreach.',
    solution: 'Built a native Android Dual-SIM bulk dispatch engine leveraging persistent Foreground Services, intelligent throttling, and local SQLite deduplication.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room SQLite', 'Android SDK 35', 'Foreground Services'],
    url: 'https://blog.evostackr.in/product-launches',
  },
  {
    id: '24idchat-case',
    name: '24IDChat',
    category: 'Communication Platform',
    problem: 'Existing messaging platforms require permanent phone numbers or accounts, exposing user identities and retaining persistent logs.',
    solution: 'Designed and built an ephemeral messaging platform with unique 24-hour rotating identities, sub-15ms WebSocket delivery, and automated 24h disposal.',
    technologies: ['React 19', 'TypeScript', 'WebSocket', 'Node.js', 'Vite'],
    url: 'https://24idchat.evostackr.in/',
  },
  {
    id: 'tempemailfree-case',
    name: 'TempEmailFree',
    category: 'Privacy Utility',
    problem: 'Users need disposable email addresses for sign-ups without exposing personal inboxes to spam, marketing lists, or credential leaks.',
    solution: 'Built a serverless temporary email service with real-time auto-refreshing inboxes and algorithmic OTP verification code detection.',
    technologies: ['Next.js', 'React 19', 'TypeScript', 'Edge API', 'Tailwind CSS'],
    url: 'https://blog.evostackr.in/product-launches',
  },
];

export interface ClosedTestingApp {
  id: string;
  name: string;
  packageId: string;
  playUrl: string;
  category: string;
  iconPath: string;
  description?: string;
  featured?: boolean;
  completedDate?: string;
  dateLabel?: string;
}

export const closedTestingApps: ClosedTestingApp[] = [
  {
    id: 'trainstatus-live',
    name: 'TrainStatus Live',
    packageId: 'com.trainstatuslive.trainstatus_mobile',
    playUrl: 'https://play.google.com/store/apps/details?id=com.trainstatuslive.trainstatus_mobile',
    category: 'Travel & Transit',
    iconPath: '/portfolio-icons/com_trainstatuslive_trainstatus_mobile.webp',
    description: 'Live Indian Railways train running status, delay history, arrival alerts, timetables, and local metro/bus routes.',
    featured: true,
    completedDate: 'Dec 23, 2026',
    dateLabel: 'Live After Testing',
  },
  {
    id: 'vidoai-generator',
    name: 'VidoAI - AI Video Generator',
    packageId: 'com.vidoai.generator',
    playUrl: 'https://play.google.com/store/apps/details?id=com.vidoai.generator',
    category: 'Video & AI',
    iconPath: '/portfolio-icons/com_vidoai_generator.webp',
    description: 'AI video generation app on Android. Granted Google Play production access on Dec 2, 2026 after closed testing.',
    featured: true,
    completedDate: 'Dec 2, 2026',
    dateLabel: 'Production Access',
  },
  {
    id: 'jalwa-live',
    name: 'Jalwa Live',
    packageId: 'com.jalwalive.app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.jalwalive.app',
    category: 'Entertainment',
    iconPath: '/portfolio-icons/com_jalwalive_app.webp',
    description: 'Live interactive broadcasting and social entertainment streaming platform on Android.',
    featured: true,
    completedDate: 'Dec 19, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'quezzy',
    name: 'Quezzy',
    packageId: 'com.quezzy.quiz_app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.quezzy.quiz_app',
    category: 'Quiz & Education',
    iconPath: '/portfolio-icons/com_quezzy_quiz_app.webp',
    description: 'Multi-category trivia challenge and interactive knowledge assessment application.',
    completedDate: 'Dec 24, 2025',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'notely',
    name: 'Notely',
    packageId: 'com.notely.notes_app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.notely.notes_app',
    category: 'Productivity',
    iconPath: '/portfolio-icons/com_notely_notes_app.webp',
    description: 'Minimalist note-taking, checklists, and daily personal organizer utility.',
    completedDate: 'Mar 13, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'online-ludo',
    name: 'Online Ludo',
    packageId: 'com.online.ludo_game',
    playUrl: 'https://play.google.com/store/apps/details?id=com.online.ludo_game',
    category: 'Games',
    iconPath: '/portfolio-icons/com_online_ludo_game.webp',
    description: 'Real-time multiplayer digital board game with room lobbies and live dice matches.',
    completedDate: 'Sep 26, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'sarkari-result',
    name: 'Sarkari Result',
    packageId: 'com.sarkariresult.sarkariresult_app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.sarkariresult.sarkariresult_app',
    category: 'Information',
    iconPath: '/portfolio-icons/com_sarkariresult_sarkariresult_app.webp',
    description: 'Public job notifications, examination results, and government recruitment updates.',
    completedDate: 'Oct 12, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'cricmatch',
    name: 'CricMatch',
    packageId: 'com.cricmatch.app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.cricmatch.app',
    category: 'Sports',
    iconPath: '/portfolio-icons/com_cricmatch_app.webp',
    description: 'Real-time cricket score updates, match schedules, and ball-by-ball commentary.',
    completedDate: 'Dec 22, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'tutorconnect',
    name: 'TutorConnect',
    packageId: 'com.TutorConnect',
    playUrl: 'https://play.google.com/store/apps/details?id=com.TutorConnect',
    category: 'Education',
    iconPath: '/portfolio-icons/com_TutorConnect.webp',
    description: 'Tutor-student discovery platform connecting learners with specialized subject mentors.',
    completedDate: 'Sep 16, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'pdf-me',
    name: 'PDF Me',
    packageId: 'com.pdfme.pdfeditor',
    playUrl: 'https://play.google.com/store/apps/details?id=com.pdfme.pdfeditor',
    category: 'Productivity',
    iconPath: '/portfolio-icons/com_pdfme_pdfeditor.webp',
    description: 'Mobile document scanner, PDF editor, conversion, and digital signature tool.',
    completedDate: 'Sep 22, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'online-dating',
    name: 'Online Dating',
    packageId: 'com.online.datingapp',
    playUrl: 'https://play.google.com/store/apps/details?id=com.online.datingapp',
    category: 'Dating',
    iconPath: '/portfolio-icons/com_online_datingapp.webp',
    description: 'Location-based social discovery, verified profiles, and private messaging.',
    completedDate: 'Oct 23, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'myastro-ai',
    name: 'MyAstro AI',
    packageId: 'com.myastro.ai',
    playUrl: 'https://play.google.com/store/apps/details?id=com.myastro.ai',
    category: 'Astrology',
    iconPath: '/portfolio-icons/com_myastro_ai.webp',
    description: 'AI-assisted astrological readings, birth chart calculations, and daily horoscopes.',
    completedDate: 'Oct 31, 2026',
    dateLabel: 'Play Store Updated',
  },
  {
    id: 'home-workout',
    name: 'Home Workout',
    packageId: 'com.homeworkout.fitness_app',
    playUrl: 'https://play.google.com/store/apps/details?id=com.homeworkout.fitness_app',
    category: 'Fitness',
    iconPath: '/portfolio-icons/com_homeworkout_fitness_app.webp',
    description: 'Daily exercise routines, no-equipment fitness challenges, and calorie trackers.',
    completedDate: 'Oct 12, 2026',
    dateLabel: 'Play Store Updated',
  },
];
