// 사이트 전역 정보: 스토어 주소, 회사 정보, 메뉴를 한곳에서 관리한다.

export const SITE = {
  name: '루틴톡',
  nameEn: 'RoutineTalk',
  title: '루틴톡 (RoutineTalk) - 대화하듯 기록하는 나만의 데일리 루틴',
  description:
    '대화하듯 가볍게 기록하고 한눈에 확인하는 채팅형 루틴 습관 플래너, 루틴톡(RoutineTalk) 공식 웹사이트입니다.',
  url: 'https://nook-labs.github.io',
  ogImage: '/app_icon.png',
} as const;

export const STORE = {
  googlePlay: 'https://play.google.com/store/apps/details?id=com.nooklabs.routinetalk',
  // public/share-config.js 의 appStoreUrl 과 같은 주소를 유지할 것
  appStore: 'https://apps.apple.com/kr/app/id6821495757',
} as const;

export const COMPANY = {
  name: '누크랩스 (Nook Labs)',
  ceo: '이상준',
  bizNumber: '638-10-03306',
  address: '경기도 의왕시 오전천로 54',
  mailOrderNumber: '제 2026-경기의왕-0391 호',
  email: 'nooklabs.official@gmail.com',
} as const;

export const NAV = [
  { label: '소개', href: '/' },
  { label: '공지사항', href: '/notice.html' },
  { label: '고객지원', href: '/support.html' },
] as const;

export const FOOTER_LINKS = [
  { label: '공지사항', href: '/notice.html' },
  { label: '고객지원', href: '/support.html' },
  { label: '이용약관', href: '/terms.html' },
  { label: '개인정보처리방침', href: '/privacy.html' },
] as const;
