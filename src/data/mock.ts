export type UserRole = 'SUPER_ADMIN' | 'PASTOR' | 'LEADER' | 'TEACHER'

export type GroupType = 'DEPARTMENT' | 'MINISTRY'

export interface GroupSummary {
  id: number
  name: string
  type: GroupType
  position?: string
}

export interface UserProfile {
  id: number
  name: string
  rank: string
  familyRole: string
  phone: string
  isLunar: boolean
  birthDate: string
  groups: GroupSummary[]
}

export interface Household {
  id: number
  name: string
  address: string
  headUser: string
  memberCount: number
}

export interface GroupInfo {
  id: number
  name: string
  type: GroupType
  leader: string
  members: number
}

export interface VisitationLog {
  id: number
  household: string
  visitDate: string
  attendees: string[]
  passage: string
  content: string
  isPrivate: boolean
}

export const roles: { key: UserRole; label: string; scope: string }[] = [
  { key: 'SUPER_ADMIN', label: 'Super Admin', scope: '전체 교회/보안 설정' },
  { key: 'PASTOR', label: 'Pastor', scope: '심방/목회 데이터 열람' },
  { key: 'LEADER', label: 'Leader', scope: '부서 관리/멤버 배정' },
  { key: 'TEACHER', label: 'Teacher', scope: '반 출석/기록 입력' },
]

export const users: UserProfile[] = [
  {
    id: 1,
    name: '김은별',
    rank: '권사',
    familyRole: '세대주',
    phone: '010-5523-9921',
    isLunar: true,
    birthDate: '1976-04-18',
    groups: [
      { id: 1, name: '1교구', type: 'DEPARTMENT' },
      { id: 4, name: '시온성가대', type: 'MINISTRY', position: 'Soprano' },
    ],
  },
  {
    id: 2,
    name: '박정우',
    rank: '집사',
    familyRole: '배우자',
    phone: '010-4412-7790',
    isLunar: false,
    birthDate: '1974-09-02',
    groups: [
      { id: 2, name: '남선교회', type: 'DEPARTMENT' },
      { id: 5, name: '미디어팀', type: 'MINISTRY', position: '송출' },
    ],
  },
  {
    id: 3,
    name: '이유진',
    rank: '청년',
    familyRole: '자녀',
    phone: '010-1102-2249',
    isLunar: false,
    birthDate: '2002-12-07',
    groups: [{ id: 6, name: '청년부', type: 'DEPARTMENT' }],
  },
]

export const households: Household[] = [
  {
    id: 1,
    name: '김은별 가정',
    address: '서울 강동구 천호대로 110',
    headUser: '김은별',
    memberCount: 3,
  },
  {
    id: 2,
    name: '박정우 가정',
    address: '서울 송파구 올림픽로 27',
    headUser: '박정우',
    memberCount: 4,
  },
]

export const groups: GroupInfo[] = [
  { id: 1, name: '1교구', type: 'DEPARTMENT', leader: '안태웅 목사', members: 32 },
  { id: 2, name: '남선교회', type: 'DEPARTMENT', leader: '김상현 장로', members: 18 },
  { id: 3, name: '청년부', type: 'DEPARTMENT', leader: '윤소희 전도사', members: 41 },
  { id: 4, name: '시온성가대', type: 'MINISTRY', leader: '최은혜 권사', members: 24 },
  { id: 5, name: '미디어팀', type: 'MINISTRY', leader: '박지훈 집사', members: 12 },
]

export const visitations: VisitationLog[] = [
  {
    id: 1,
    household: '김은별 가정',
    visitDate: '2026-01-18',
    attendees: ['안태웅 목사', '최은혜 권사'],
    passage: '시편 23:1-3',
    content: '새해 기도제목을 나누고 가정예배를 드림.',
    isPrivate: true,
  },
  {
    id: 2,
    household: '박정우 가정',
    visitDate: '2026-01-12',
    attendees: ['윤소희 전도사'],
    passage: '요한복음 15:4',
    content: '자녀 진로와 신앙 상담 진행.',
    isPrivate: false,
  },
]

export const quickStats = [
  { label: '등록 성도', value: '1,284명', trend: '+5% 이번 분기' },
  { label: '심방 예정', value: '18건', trend: '이번 주 6건' },
  { label: '미배정 그룹', value: '7명', trend: '2명 추가됨' },
  { label: '생일자', value: '12명', trend: '이번 주' },
]

export const inviteQueue = [
  { name: '홍은지', role: 'Teacher', status: '초대 대기' },
  { name: '정현우', role: 'Leader', status: '수락 완료' },
]
