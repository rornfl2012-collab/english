export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  target?: number;
  suffix?: string;
  displayValue: string;
  label: string;
  isAccent?: boolean;
}

export interface FeatureItem {
  id: string;
  icon: 'users' | 'monitor' | 'clock' | 'graduation' | 'book' | 'badge-check';
  title: string;
  description: string;
}

export interface LearningStep {
  id: string;
  step: string;
  title: string;
  description: string;
  isAccent?: boolean;
  duration: string;
  format: string;
  highlights: string[];
}

export type CourseKey = 'basic' | 'standard' | 'premium';

export interface CourseItem {
  id: CourseKey;
  tier: string;
  badgeText?: string;
  isRecommended?: boolean;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  features: string[];
  targetAudience: string;
  weeklyHours: string;
  recommendedDuration: string;
  sampleTopics: string[];
  ctaVariant: 'outline' | 'accent';
  mailtoSubject: string;
}

export type ReviewCategory = 'all' | 'basic' | 'standard' | 'premium';

export interface ReviewItem {
  id: string;
  headline: string;
  body: string;
  author: string;
  role: string;
  duration: string;
  course: Exclude<ReviewCategory, 'all'>;
  courseLabel: string;
  goalTag: string;
  rating: number;
  beforeLevel: string;
  afterLevel: string;
  avatar?: string;
  avatarTone?: 'navy' | 'sky' | 'indigo';
  featured?: boolean;
}

export type FaqCategory = 'all' | 'level' | 'schedule' | 'tuition' | 'hybrid';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  preview?: boolean;
}

export interface CenterLocation {
  id: string;
  name: string;
  address: string;
  subway: string;
  weekdayHours: string;
  saturdayHours: string;
  rooms: string;
  phone: string;
}

export interface LevelStage {
  code: string;
  cefr: string;
  name: string;
  summary: string;
  recommendedCourse: CourseKey;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    score: number;
  }[];
}

export const CONTACT_INFO = {
  brand: 'GLOBAL TALK ENGLISH',
  phone: '02-0000-0000',
  phoneHref: 'tel:02-0000-0000',
  email: 'consult@globaltalk.example',
  emailHref:
    'mailto:consult@globaltalk.example?subject=%5BGLOBAL%20TALK%5D%20%EB%AC%B4%EB%A3%8C%20%EC%83%81%EB%8B%B4%20%EC%8B%A0%EC%B2%AD',
  consultRecipientEmail: 'rornfl2012@gmail.com',
  address: '서울특별시 강남구 테헤란로 000 (예시)',
  weekdayHours: '07:00 — 22:00',
  saturdayHours: '09:00 — 18:00',
  closedNotice: '일요일 · 공휴일 휴무',
};

export const CONSULT_LEVEL_OPTIONS = [
  '입문 (기초 단어·문장)',
  '초급 (간단한 일상 회화)',
  '중급 (비즈니스·자유 토론)',
  '고급 (유창성·발표 교정)',
] as const;

export const CONSULT_COURSE_OPTIONS = [
  '기초 회화 스타터 (Basic)',
  'Standard 인텐시브 (추천)',
  '1:1 비즈니스 마스터 (Premium)',
  '1:1 무료 레벨 진단 먼저 받기',
] as const;

export type ConsultCourseOption = (typeof CONSULT_COURSE_OPTIONS)[number];

export const COURSE_KEY_TO_CONSULT_OPTION: Record<CourseKey, ConsultCourseOption> = {
  basic: '기초 회화 스타터 (Basic)',
  standard: 'Standard 인텐시브 (추천)',
  premium: '1:1 비즈니스 마스터 (Premium)',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_speaking_portrait_1796653710819.jpg',
  alt: 'GLOBAL TALK ENGLISH 라운지에서 원어민 강사 및 소그룹 수강생들과 영어로 대화하며 미소 짓는 모습',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'top', label: 'HOME', href: '#top' },
  { id: 'why-globaltalk', label: 'ABOUT', href: '#why-globaltalk' },
  { id: 'method', label: 'PROGRAM', href: '#method' },
  { id: 'courses', label: 'COURSE', href: '#courses' },
  { id: 'reviews', label: 'REVIEW', href: '#reviews' },
  { id: 'contact-cta', label: 'CONTACT', href: '#contact-cta' },
];

export const STATS: StatItem[] = [
  {
    id: 'students',
    target: 12400,
    suffix: '+',
    displayValue: '12,400+',
    label: '누적 수강생 수 (예시)',
  },
  {
    id: 'years',
    target: 14,
    suffix: '년',
    displayValue: '14년',
    label: '성인 회화 커리큘럼 운영',
  },
  {
    id: 'satisfaction',
    displayValue: '97.2%',
    label: '수업 만족도 및 재등록률',
    isAccent: true,
  },
  {
    id: 'centers',
    target: 6,
    suffix: '개',
    displayValue: '6개',
    label: '수도권 직영 러닝 센터',
  },
];

export const WHY_FEATURES: FeatureItem[] = [
  {
    id: 'small-group',
    icon: 'users',
    title: '최대 4인 소그룹 발화',
    description:
      '동일 레벨 수강생 최대 4명으로 구성되어 50분 내내 충분한 말하기 기회를 확보합니다.',
  },
  {
    id: 'hybrid',
    icon: 'monitor',
    title: '온·오프라인 자유 병행',
    description:
      '바쁜 날에는 집이나 사무실에서 실시간 화상으로, 여유 있는 날에는 센터에서 대면 수업에 참여합니다.',
  },
  {
    id: 'flexible-schedule',
    icon: 'clock',
    title: '유연한 시간표 예약',
    description:
      '평일 오전 7시부터 밤 10시까지 내 스케줄에 맞춰 원하는 요일과 시간대에 수업을 예약할 수 있습니다.',
  },
  {
    id: 'coaching',
    icon: 'graduation',
    title: '전담 1:1 학습 코칭',
    description:
      '학습 매니저가 매주 발화 녹음과 과제를 점검하며 개인별 취약 표현을 밀착 교정합니다.',
  },
  {
    id: 'pre-study',
    icon: 'book',
    title: '사전 예습 디지털 콘텐츠',
    description:
      '수업 전 15분 핵심 표현과 발음 예습을 마치고 입장해 수업 시간의 몰입도를 극대화합니다.',
  },
  {
    id: 'verified-teachers',
    icon: 'badge-check',
    title: '검증된 원어민·이중언어 강사진',
    description:
      '체계적인 티칭 트레이닝을 수료한 강사진이 틀려도 주눅 들지 않는 안전한 대화 분위기를 만듭니다.',
  },
];

export const LEARNING_STEPS: LearningStep[] = [
  {
    id: 'step-01',
    step: 'STEP 01',
    title: '1:1 레벨 진단',
    description:
      '어휘·발음·문장 구성력을 정밀 측정해 나에게 딱 맞는 시작 단계를 배정받습니다.',
    duration: '약 30분 (무료)',
    format: '대면 또는 실시간 화상 1:1',
    highlights: [
      '유창성·정확성·발음·어휘·청취 5개 영역 분석 리포트 제공',
      '현재 목표(직무·면접·여행·일상)에 맞는 최적 기간 및 주당 빈도 설계',
      '부담 없는 자유 대화 방식으로 영어 울렁증 진단',
    ],
  },
  {
    id: 'step-02',
    step: 'STEP 02',
    title: '15분 사전 예습',
    description:
      '모바일과 PC로 핵심 상황 표현을 미리 듣고 따라 말하며 수업 준비를 마칩니다.',
    duration: '수업 전 15분',
    format: '모바일 · 웹 디지털 워크북',
    highlights: [
      '실제 원어민 대화 클립 쉐도잉 및 핵심 패턴 6~8개 학습',
      '출퇴근길 이어폰으로 끝내는 짧고 명확한 마이크로 러닝',
      '수업 중 바로 활용할 나만의 예시 문장 3줄 준비',
    ],
  },
  {
    id: 'step-03',
    step: 'STEP 03',
    title: '50분 소그룹 수업',
    description:
      '원어민 강사와 함께 예습한 표현을 실제 롤플레이와 토론에 바로 적용합니다.',
    duration: '50분 100% 영어 몰입',
    format: '최대 4인 동일 레벨 클래스',
    highlights: [
      '수강생 1인당 평균 발화 시간 극대화 (대형 강의 대비 약 4배)',
      '워밍업 → 상황별 롤플레이 → 미니 토론 → 즉각 표현 리캐스팅',
      '당일 일정에 따라 센터 오프라인 ↔ 실시간 화상 자유 선택',
    ],
  },
  {
    id: 'step-04',
    step: 'STEP 04',
    title: '1:1 피드백 코칭',
    description:
      '전담 코치가 30분 1:1 세션으로 교정 노트를 전달하고 다음 목표를 설계합니다.',
    duration: '30분 밀착 리뷰',
    format: '전담 코치 1:1 세션',
    highlights: [
      '수업 중 자주 반복되는 어색한 직역 표현을 자연스러운 문장으로 교정',
      '개인별 맞춤 복습 노트 및 다음 주 핵심 발화 미션 제공',
      '매월 말 레벨업 체크로 눈에 보이는 실력 변화 확인',
    ],
    isAccent: true,
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'basic',
    tier: 'BASIC',
    title: '기초 회화 스타터',
    subtitle: '영어 울렁증을 깨고 일상 문장을 만드는 첫 걸음',
    image: '/src/assets/images/course_basic_1796653711640.jpg',
    imageAlt: 'GLOBAL TALK ENGLISH 기초 회화 스타터(BASIC) 소그룹 영어 입문 수업 모습',
    features: [
      '주 2회 소그룹 회화 (50분)',
      '모바일 예습 콘텐츠 무제한',
      '월 2회 전담 코치 학습 점검',
    ],
    targetAudience: '영어 말하기를 처음 시작하거나 단어 위주로만 답하게 되는 분 (L1–L2)',
    weeklyHours: '주 약 2.5시간 (수업 100분 + 예습)',
    recommendedDuration: '3 ~ 6개월',
    sampleTopics: ['자기소개와 일상 루틴', '해외 여행·카페·호텔 실전', '기본 시제로 경험 말하기'],
    ctaVariant: 'outline',
    mailtoSubject: '[GLOBAL TALK] Basic 코스 상담',
  },
  {
    id: 'standard',
    tier: 'STANDARD',
    badgeText: 'BEST CHOICE',
    isRecommended: true,
    title: 'Standard 인텐시브',
    subtitle: '직장인·대학생을 위한 주 3회 균형 커리큘럼',
    image: '/src/assets/images/course_standard_1796653713021.jpg',
    imageAlt: 'GLOBAL TALK ENGLISH Standard 인텐시브 4인 소그룹 영어 토론 수업 모습',
    features: [
      '주 3회 소그룹 + 토론 클럽 (50분)',
      '주 1회 1:1 발음·문장 코칭 (30분)',
      '온·오프라인 자유 교차 수강',
    ],
    targetAudience: '짧은 문장은 가능하지만 논리적으로 길게 말하고 싶은 직장인·대학생 (L2–L4)',
    weeklyHours: '주 약 4시간 (수업 180분 + 예습)',
    recommendedDuration: '6개월 권장',
    sampleTopics: ['의견 제시와 찬반 토론', '실무 스몰토크·일정 조율', '뉴스·트렌드 요약 스피킹'],
    ctaVariant: 'accent',
    mailtoSubject: '[GLOBAL TALK] Standard 코스 상담',
  },
  {
    id: 'premium',
    tier: 'PREMIUM',
    title: '1:1 비즈니스 마스터',
    subtitle: '해외 미팅·프레젠테이션·영어 면접 집중 대비',
    image: '/src/assets/images/course_premium_1796653713733.jpg',
    imageAlt: 'GLOBAL TALK ENGLISH 1:1 비즈니스 마스터 원어민 전담 영어 프레젠테이션 코칭 모습',
    features: [
      '전담 원어민 1:1 집중 세션',
      '실무 이메일·발표 스크립트 첨삭',
      '문화 클럽 및 소그룹 무제한',
    ],
    targetAudience: '외국계 이직, 해외 지사 협업, 영문 발표 등 명확한 단기 목표가 있는 분 (L3–L6)',
    weeklyHours: '주 4~6시간 맞춤 설계',
    recommendedDuration: '2 ~ 4개월 집중',
    sampleTopics: ['글로벌 회의 주도 및 Q&A', '영어 면접 모의 압박 코칭', '협상·설득 프레젠테이션'],
    ctaVariant: 'outline',
    mailtoSubject: '[GLOBAL TALK] Premium 코스 상담',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    headline: '"해외 화상 회의에서 먼저 발언해요"',
    body: '단어만 나열하던 수준이었는데, 매주 소그룹 토론과 코칭을 거치며 6개월 만에 영어로 주간 리포트를 직접 발표하고 있습니다.',
    author: '김지현',
    role: 'IT 프로덕트 매니저',
    duration: '8개월 수강',
    course: 'standard',
    courseLabel: 'Standard 인텐시브',
    goalTag: '비즈니스 회의',
    rating: 5.0,
    beforeLevel: 'L2',
    afterLevel: 'L4',
    avatar: '/src/assets/images/avatar_jihyun_1796653714907.jpg',
    featured: true,
  },
  {
    id: 'rev-2',
    headline: '"두 달 만에 영어 면접 자신감 상승"',
    body: '틀릴까 봐 입을 못 떼던 습관이 가장 컸는데, 강사님이 편안한 분위기를 만들어주셔서 영어로 생각하는 속도가 확실히 빨라졌어요.',
    author: '박민준',
    role: '대학생',
    duration: '4개월 수강',
    course: 'premium',
    courseLabel: '1:1 비즈니스 마스터',
    goalTag: '취업 · 면접',
    rating: 5.0,
    beforeLevel: 'L2',
    afterLevel: 'L4',
    avatar: '/src/assets/images/avatar_minjun_1796653715978.jpg',
    featured: true,
  },
  {
    id: 'rev-3',
    headline: '"야근해도 온라인 전환으로 완주했어요"',
    body: '평일엔 화상으로, 주말엔 센터에서 대면 수업으로 이어가니 중간에 포기하지 않고 1년 넘게 꾸준히 영어를 쓰고 있습니다.',
    author: '이도현',
    role: '마케팅 팀장',
    duration: '12개월 수강',
    course: 'standard',
    courseLabel: 'Standard 인텐시브',
    goalTag: '온·오프라인 병행',
    rating: 5.0,
    beforeLevel: 'L3',
    afterLevel: 'L5',
    avatarTone: 'navy',
    featured: true,
  },
  {
    id: 'rev-4',
    headline: '"10년 만에 영어 왕초보 탈출했어요"',
    body: '수능 이후 영어를 손 놓아서 첫날 정말 긴장했는데, 15분 예습하고 같은 레벨 3명이랑 말하니 3개월 차에 해외여행 주문을 다 제가 했어요.',
    author: '정수빈',
    role: '간호사',
    duration: '5개월 수강',
    course: 'basic',
    courseLabel: '기초 회화 스타터',
    goalTag: '일상 · 여행 회화',
    rating: 4.9,
    beforeLevel: 'L1',
    afterLevel: 'L2',
  },
  {
    id: 'rev-5',
    headline: '"발표 스크립트 첨삭이 실무에 바로 통했어요"',
    body: '싱가포르 파트너사 발표를 앞두고 1:1 집중 세션을 들었습니다. 단순히 문법만 고쳐주는 게 아니라 현지 임원이 자연스럽게 받아들이는 어조로 다듬어 주셨어요.',
    author: '최현우',
    role: '해외영업 과장',
    duration: '3개월 수강',
    course: 'premium',
    courseLabel: '1:1 비즈니스 마스터',
    goalTag: '프레젠테이션',
    rating: 5.0,
    beforeLevel: 'L4',
    afterLevel: 'L5',
  },
  {
    id: 'rev-6',
    headline: '"전담 코치님 덕분에 작심삼일 극복"',
    body: '항상 인강만 결제해 두고 안 들었는데, 매주 발화 녹음을 확인하고 교정 노트를 주시니까 자연스럽게 숙제하고 말하게 되더라고요.',
    author: '한서연',
    role: 'UX 디자이너',
    duration: '6개월 수강',
    course: 'basic',
    courseLabel: '기초 회화 스타터',
    goalTag: '학습 습관',
    rating: 4.8,
    beforeLevel: 'L1',
    afterLevel: 'L3',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 91, count: 116 },
  { stars: 4, percent: 7, count: 9 },
  { stars: 3, percent: 2, count: 2 },
  { stars: 2, percent: 0, count: 0 },
  { stars: 1, percent: 0, count: 0 },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '영어를 거의 못해도 수업을 따라갈 수 있나요?',
    answer:
      '네. 입학 전 1:1 무료 레벨 진단을 통해 현재 말하기 실력을 정확히 파악하고, 같은 수준의 소그룹 클래스로 배정되므로 부담 없이 시작하실 수 있습니다.',
    category: 'level',
    categoryLabel: '레벨·수업',
    preview: true,
  },
  {
    id: 'faq-2',
    question: '수업 시간은 매주 고정해야 하나요?',
    answer:
      '아닙니다. 평일 오전 7시부터 오후 10시, 주말 오전까지 열리는 다양한 시간대 중에서 매주 원하는 일정을 자유롭게 예약·변경할 수 있습니다.',
    category: 'schedule',
    categoryLabel: '예약·일정',
    preview: true,
  },
  {
    id: 'faq-3',
    question: '온라인과 오프라인 수업을 섞어서 들을 수 있나요?',
    answer:
      '가능합니다. 출근일이나 외근 일정에 따라 센터 오프라인 수업과 실시간 화상 수업을 제한 없이 교차 선택하실 수 있습니다.',
    category: 'hybrid',
    categoryLabel: '온·오프라인',
    preview: true,
  },
  {
    id: 'faq-4',
    question: '수강료 안내는 어떻게 받을 수 있나요?',
    answer:
      '전화(02-0000-0000) 또는 이메일 문의를 주시면 목표 기간과 주당 수업 횟수에 맞춘 상세 커리큘럼 및 비용 안내를 바로 받아보실 수 있습니다.',
    category: 'tuition',
    categoryLabel: '수강료·등록',
    preview: true,
  },
  {
    id: 'faq-5',
    question: '당일 갑작스러운 야근이나 출장이 생기면 취소·변경이 되나요?',
    answer:
      '수업 시작 2시간 전까지 모바일에서 횟수 차감 없이 자유롭게 일정을 변경하거나 실시간 화상 수업으로 전환하실 수 있습니다.',
    category: 'schedule',
    categoryLabel: '예약·일정',
  },
  {
    id: 'faq-6',
    question: '강사진은 모두 원어민인가요?',
    answer:
      '글로벌 티칭 자격과 사내 트레이닝을 수료한 원어민 강사진이 정규 회화 수업을 진행합니다. 입문(L1) 단계나 1:1 학습 코칭은 한국어 소통이 가능한 이중언어 코치가 함께 지원합니다.',
    category: 'level',
    categoryLabel: '레벨·수업',
  },
  {
    id: 'faq-7',
    question: '등록한 센터 외에 다른 지점에서도 수업 들을 수 있나요?',
    answer:
      '네. 강남·여의도·광화문·판교·홍대·잠실 6개 수도권 직영 센터 모두 교차 이용 가능합니다. 평일엔 회사 근처, 주말엔 집 근처 센터로 예약해 보세요.',
    category: 'hybrid',
    categoryLabel: '온·오프라인',
  },
  {
    id: 'faq-8',
    question: '무료 1:1 레벨 진단만 받아봐도 되나요?',
    answer:
      '물론입니다. 레벨 진단과 5개 영역 분석 리포트는 완전 무료이며, 등록을 강요하지 않습니다. 현재 실력과 필요한 학습 기간을 먼저 확인해 보세요.',
    category: 'tuition',
    categoryLabel: '수강료·등록',
  },
];

export const CENTERS: CenterLocation[] = [
  {
    id: 'gangnam',
    name: '강남 센터 (본원)',
    address: '서울특별시 강남구 테헤란로 000 (예시)',
    subway: '2호선·신분당선 강남역 도보 3분',
    weekdayHours: '07:00 — 22:00',
    saturdayHours: '09:00 — 18:00',
    rooms: '소그룹 룸 12실 · 1:1 코칭룸 6실 · 라운지',
    phone: '02-0000-0000',
  },
  {
    id: 'yeouido',
    name: '여의도 센터',
    address: '서울특별시 영등포구 국제금융로 00 (예시)',
    subway: '5·9호선 여의도역 도보 4분',
    weekdayHours: '07:00 — 22:00',
    saturdayHours: '09:00 — 18:00',
    rooms: '소그룹 룸 8실 · 비즈니스 미팅룸 4실',
    phone: '02-0000-0001',
  },
  {
    id: 'gwanghwamun',
    name: '광화문 센터',
    address: '서울특별시 종로구 종로 00 (예시)',
    subway: '5호선 광화문역 도보 2분',
    weekdayHours: '07:00 — 22:00',
    saturdayHours: '09:00 — 17:00',
    rooms: '소그룹 룸 9실 · 1:1 코칭룸 4실',
    phone: '02-0000-0002',
  },
  {
    id: 'pangyo',
    name: '판교 센터',
    address: '경기도 성남시 분당구 판교역로 000 (예시)',
    subway: '신분당선 판교역 도보 5분',
    weekdayHours: '07:30 — 22:00',
    saturdayHours: '09:00 — 18:00',
    rooms: '소그룹 룸 8실 · 1:1 코칭룸 5실',
    phone: '031-000-0003',
  },
  {
    id: 'hongdae',
    name: '홍대 센터',
    address: '서울특별시 마포구 양화로 000 (예시)',
    subway: '2호선 홍대입구역 도보 3분',
    weekdayHours: '09:00 — 22:00',
    saturdayHours: '09:00 — 18:00',
    rooms: '소그룹 룸 7실 · 컬처 클럽 라운지',
    phone: '02-0000-0004',
  },
  {
    id: 'jamsil',
    name: '잠실 센터',
    address: '서울특별시 송파구 올림픽로 000 (예시)',
    subway: '2·8호선 잠실역 도보 4분',
    weekdayHours: '08:00 — 22:00',
    saturdayHours: '09:00 — 18:00',
    rooms: '소그룹 룸 8실 · 1:1 코칭룸 4실',
    phone: '02-0000-0005',
  },
];

export const LEVEL_STAGES: LevelStage[] = [
  {
    code: 'L1',
    cefr: 'A1',
    name: 'Starter',
    summary: '기본 단어와 짧은 인사말을 문장으로 연결하는 입문 단계',
    recommendedCourse: 'basic',
  },
  {
    code: 'L2',
    cefr: 'A2',
    name: 'Elementary',
    summary: '일상·여행 상황에서 기본 시제로 내 의사를 표현하는 단계',
    recommendedCourse: 'basic',
  },
  {
    code: 'L3',
    cefr: 'B1',
    name: 'Intermediate',
    summary: '친숙한 주제에 대해 이유와 예시를 들어 대화를 이어가는 단계',
    recommendedCourse: 'standard',
  },
  {
    code: 'L4',
    cefr: 'B2',
    name: 'Upper-Intermediate',
    summary: '업무 회의·토론에서 자연스럽게 의견을 제시하고 반박하는 단계',
    recommendedCourse: 'standard',
  },
  {
    code: 'L5',
    cefr: 'C1',
    name: 'Advanced',
    summary: '복잡한 비즈니스 프레젠테이션과 협상을 유연하게 주도하는 단계',
    recommendedCourse: 'premium',
  },
  {
    code: 'L6',
    cefr: 'C2',
    name: 'Executive',
    summary: '뉘앙스와 문화적 맥락까지 살려 임원급 소통을 수행하는 단계',
    recommendedCourse: 'premium',
  },
];

export const SAMPLE_WEEKLY_SCHEDULE = [
  { day: '월', time: '07:30', mode: '온라인', title: '15분 예습 + 소그룹 회화 (50분)' },
  { day: '수', time: '19:30', mode: '오프라인', title: '센터 소그룹 토론 클럽 (50분)' },
  { day: '금', time: '12:20', mode: '온라인', title: '점심 전담 코치 1:1 피드백 (30분)' },
  { day: '토', time: '10:30', mode: '오프라인', title: '주말 실전 롤플레이 세션 (50분)' },
];

export const LEVEL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '원어민이 갑자기 영어로 말을 걸었을 때 현재 나의 반응은?',
    options: [
      { label: '머리가 하얘지고 단어도 잘 떠오르지 않는다', score: 1 },
      { label: '질문은 대충 이해하지만 짧은 단어로만 답한다', score: 2 },
      { label: '조금 더듬지만 문장으로 기본 의사는 전달한다', score: 3 },
      { label: '자연스럽게 응대하지만 전문 표현이 아쉽다', score: 4 },
    ],
  },
  {
    id: 'q2',
    question: '영어 회화를 시작하려는 가장 큰 목표는 무엇인가요?',
    options: [
      { label: '영어 울렁증 극복 및 해외여행·일상 대화', score: 1 },
      { label: '꾸준한 말하기 습관 형성 및 자신감 회복', score: 2 },
      { label: '외국계 취업·영어 면접 및 사내 소통 대비', score: 3 },
      { label: '해외 미팅 주도·프레젠테이션·협상 실무', score: 4 },
    ],
  },
  {
    id: 'q3',
    question: '일주일에 영어 수업과 예습에 투자할 수 있는 시간은?',
    options: [
      { label: '주 2회 정도, 부담 없이 2~3시간', score: 1 },
      { label: '주 3회 이상, 균형 있게 4시간 내외', score: 2 },
      { label: '단기 목표를 위해 주 5시간 이상 집중 가능', score: 4 },
    ],
  },
  {
    id: 'q4',
    question: '가장 선호하는 수업 방식은 무엇인가요?',
    options: [
      { label: '같은 레벨 동료들과 편하게 말하는 소그룹', score: 1 },
      { label: '소그룹 토론 + 주 1회 1:1 교정 밸런스', score: 2 },
      { label: '내 직무·스크립트 중심의 1:1 맞춤형 코칭', score: 4 },
    ],
  },
];
