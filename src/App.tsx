import { useMemo, useState } from 'react'

import UserCard from './components/UserCard'
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Input } from './components/ui/input'
import { Switch } from './components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { Textarea } from './components/ui/textarea'
import {
  groups,
  households,
  inviteQueue,
  quickStats,
  roles,
  users,
  visitations,
} from './data/mock'

const navItems = [
  { key: 'dashboard', label: '대시보드' },
  { key: 'members', label: '성도 · 가정' },
  { key: 'groups', label: '조직 관리' },
  { key: 'visits', label: '심방 관리' },
  { key: 'access', label: '권한 · 초대' },
  { key: 'settings', label: '환경설정' },
] as const

type NavKey = (typeof navItems)[number]['key']

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-16">
      <Card className="relative w-full max-w-md animate-fadeUp border-ink-100 bg-white">
        <CardHeader className="space-y-3">
          <div className="text-xs uppercase tracking-[0.2em] text-ink-400">행정간사 v1.0</div>
          <CardTitle className="font-body text-2xl">교회 행정 관리 로그인</CardTitle>
          <CardDescription>
            초대 기반 가입만 허용되는 관리자 모드입니다. 계정 권한은 담임/부교역자/부장/교사로 분리됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-ink-600">교회 관리자 이메일</label>
            <Input placeholder="admin@church.kr" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-ink-600">비밀번호</label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <div className="flex items-center justify-between text-xs text-ink-500">
            <span>초대 코드가 필요한 계정입니다.</span>
            <button className="text-ink-700 underline-offset-4 hover:underline">접근 요청</button>
          </div>
          <Button className="w-full" variant="accent" onClick={onLogin}>
            관리자 콘솔 접속
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [active, setActive] = useState<NavKey>('dashboard')

  const activeLabel = useMemo(
    () => navItems.find((item) => item.key === active)?.label ?? '',
    [active],
  )

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />
  }

  return (
    <div className="min-h-screen text-ink-900">
      <div className="flex min-h-screen">
        <aside className="flex w-64 flex-col gap-6 border-r border-ink-100 bg-white p-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400">행정간사 콘솔</p>
            <h1 className="font-body text-2xl text-ink-900">평안교회</h1>
            <p className="text-xs text-ink-500">SaaS + On-Premise 하이브리드</p>
          </div>
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                  active === item.key
                    ? 'bg-ink-900 text-white'
                    : 'text-ink-700 hover:bg-ink-50'
                }`}
                onClick={() => setActive(item.key)}
              >
                {item.label}
                {active === item.key && <span className="text-xs">●</span>}
              </button>
            ))}
          </div>
          <div className="mt-auto space-y-3 rounded-lg border border-ink-100 bg-ink-50 p-4 text-xs text-ink-600">
            <p className="font-semibold text-ink-800">담임 목사 전용</p>
            <p>기도제목/심방 메모는 보안 레벨에 따라 접근이 제한됩니다.</p>
            <Button variant="secondary" size="sm">
              보안 정책 보기
            </Button>
          </div>
        </aside>

        <main className="flex-1 px-10 py-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink-400">관리자 페이지</p>
              <h2 className="font-body text-3xl">{activeLabel}</h2>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline">온라인</Badge>
              <Badge variant="secondary">v1.0 Demo</Badge>
              <Button variant="ghost" size="sm" onClick={() => setIsAuthenticated(false)}>
                로그아웃
              </Button>
            </div>
          </header>

          <section className="mt-8 space-y-8">
            {active === 'dashboard' && (
              <div className="space-y-8 animate-fadeUp">
                <div className="grid gap-4 lg:grid-cols-4">
                  {quickStats.map((stat) => (
                    <Card key={stat.label}>
                      <CardHeader>
                        <CardDescription>{stat.label}</CardDescription>
                        <CardTitle className="text-2xl">{stat.value}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-ink-500">{stat.trend}</CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <Card>
                    <CardHeader>
                      <CardTitle>이번 주 목회 캘린더</CardTitle>
                      <CardDescription>심방/행사/생일자 일정 요약</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {visitations.map((visit) => (
                        <div
                          key={visit.id}
                          className="flex items-start justify-between gap-4 rounded-lg border border-ink-100 bg-white p-3"
                        >
                          <div>
                            <p className="font-medium text-ink-900">{visit.household}</p>
                            <p className="text-xs text-ink-500">
                              {visit.visitDate} · {visit.attendees.join(', ')}
                            </p>
                          </div>
                          <Badge variant={visit.isPrivate ? 'outline' : 'secondary'}>
                            {visit.isPrivate ? '담임 전용' : '공유'}
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>초대 현황</CardTitle>
                      <CardDescription>폐쇄형 가입을 위한 승인 대기</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {inviteQueue.map((invite) => (
                        <div
                          key={invite.name}
                          className="flex items-center justify-between rounded-lg border border-ink-100 bg-white px-3 py-2"
                        >
                          <div>
                            <p className="font-medium text-ink-900">{invite.name}</p>
                            <p className="text-xs text-ink-500">{invite.role}</p>
                          </div>
                          <Badge variant="secondary">{invite.status}</Badge>
                        </div>
                      ))}
                      <Button variant="outline" className="w-full">
                        초대 코드 생성
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {active === 'members' && (
              <div className="space-y-6 animate-fadeUp">
                <Tabs defaultValue="users">
                  <TabsList>
                    <TabsTrigger value="users">성도 관리</TabsTrigger>
                    <TabsTrigger value="households">가정 관리</TabsTrigger>
                  </TabsList>
                  <TabsContent value="users">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex gap-2">
                        <Input placeholder="이름, 직분 검색" className="w-64" />
                        <Button variant="outline">검색</Button>
                      </div>
                      <Button variant="accent">성도 등록</Button>
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {users.map((user) => (
                        <UserCard key={user.id} user={user} />
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="households">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Input placeholder="가정명 검색" className="w-64" />
                      <Button variant="accent">가정 생성</Button>
                    </div>
                    <Card className="mt-6">
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>가정명</TableHead>
                              <TableHead>세대주</TableHead>
                              <TableHead>주소</TableHead>
                              <TableHead className="text-right">구성원</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {households.map((household) => (
                              <TableRow key={household.id}>
                                <TableCell className="font-medium">{household.name}</TableCell>
                                <TableCell>{household.headUser}</TableCell>
                                <TableCell>{household.address}</TableCell>
                                <TableCell className="text-right">{household.memberCount}명</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {active === 'groups' && (
              <div className="space-y-6 animate-fadeUp">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <Input placeholder="부서/사역팀 검색" className="w-64" />
                    <Button variant="outline">검색</Button>
                  </div>
                  <Button variant="accent">그룹 생성</Button>
                </div>
                <Card>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>그룹명</TableHead>
                          <TableHead>유형</TableHead>
                          <TableHead>리더</TableHead>
                          <TableHead className="text-right">인원</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {groups.map((group) => (
                          <TableRow key={group.id}>
                            <TableCell className="font-medium">{group.name}</TableCell>
                            <TableCell>
                              <Badge variant={group.type === 'DEPARTMENT' ? 'department' : 'ministry'}>
                                {group.type === 'DEPARTMENT' ? '부서' : '사역팀'}
                              </Badge>
                            </TableCell>
                            <TableCell>{group.leader}</TableCell>
                            <TableCell className="text-right">{group.members}명</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            )}

            {active === 'visits' && (
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] animate-fadeUp">
                <Card>
                  <CardHeader>
                    <CardTitle>심방 기록</CardTitle>
                    <CardDescription>가정 단위 기록 및 동행자/본문 관리</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {visitations.map((visit) => (
                      <div key={visit.id} className="space-y-2 rounded-lg border border-ink-100 bg-white p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{visit.household}</p>
                            <p className="text-xs text-ink-500">
                              {visit.visitDate} · {visit.attendees.join(', ')}
                            </p>
                          </div>
                          <Badge variant={visit.isPrivate ? 'outline' : 'secondary'}>
                            {visit.isPrivate ? 'Private' : '공유'}
                          </Badge>
                        </div>
                        <p className="text-sm text-ink-700">{visit.passage}</p>
                        <p className="text-sm text-ink-600">{visit.content}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>심방 입력</CardTitle>
                    <CardDescription>민감 정보는 담임 전용으로 설정</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">가정 선택</label>
                      <Input placeholder="가정명 검색" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">동행자</label>
                      <Input placeholder="동행자 이름 입력" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">성경 본문</label>
                      <Input placeholder="예: 시편 23:1-3" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">기도 제목</label>
                      <Textarea placeholder="심방 내용 및 기도 제목 입력" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-ink-100 bg-ink-50 px-3 py-2 text-sm">
                      <span>담임목사 전용 (Private)</span>
                      <Switch defaultChecked />
                    </div>
                    <Button variant="accent" className="w-full">
                      심방 기록 저장
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {active === 'access' && (
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] animate-fadeUp">
                <Card>
                  <CardHeader>
                    <CardTitle>권한 레벨</CardTitle>
                    <CardDescription>4단계 RBAC 체계로 데이터 접근을 제어합니다.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>권한</TableHead>
                          <TableHead>설명</TableHead>
                          <TableHead>권장 대상</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {roles.map((role) => (
                          <TableRow key={role.key}>
                            <TableCell className="font-medium">{role.label}</TableCell>
                            <TableCell>{role.scope}</TableCell>
                            <TableCell className="text-ink-500">
                              {role.key === 'SUPER_ADMIN' && '담임목사'}
                              {role.key === 'PASTOR' && '부교역자'}
                              {role.key === 'LEADER' && '부서/사역 팀장'}
                              {role.key === 'TEACHER' && '교사/스태프'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>초대 기반 가입</CardTitle>
                    <CardDescription>관리자 초대 후에만 계정 생성 가능</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">초대 대상</label>
                      <Input placeholder="이메일 입력" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">권한 등급</label>
                      <Input placeholder="Super Admin / Pastor / Leader / Teacher" />
                    </div>
                    <Button className="w-full" variant="accent">
                      초대 발송
                    </Button>
                    <div className="pt-2 text-xs text-ink-500">현재 대기 중인 초대 2건</div>
                  </CardContent>
                </Card>
              </div>
            )}

            {active === 'settings' && (
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] animate-fadeUp">
                <Card>
                  <CardHeader>
                    <CardTitle>교회 환경설정</CardTitle>
                    <CardDescription>명칭, 로고, 기본 연락처를 관리합니다.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">교회명</label>
                      <Input defaultValue="평안교회" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">대표 연락처</label>
                      <Input defaultValue="02-123-4567" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-ink-600">교회 로고 URL</label>
                      <Input placeholder="https://..." />
                    </div>
                    <Button variant="accent">기본 정보 저장</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>배포 모드</CardTitle>
                    <CardDescription>SaaS / On-Premise 설정과 백업 자동화</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border border-ink-100 bg-white px-4 py-3">
                      <div>
                        <p className="font-medium">SaaS 멀티 테넌트</p>
                        <p className="text-xs text-ink-500">클라우드 운영 모드</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-ink-100 bg-white px-4 py-3">
                      <div>
                        <p className="font-medium">On-Premise 배포</p>
                        <p className="text-xs text-ink-500">Docker Standalone 설치</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="rounded-lg border border-ink-100 bg-ink-50 px-4 py-3 text-sm text-ink-600">
                      매일 02:00 자동 백업을 수행합니다. 보관 기간 30일.
                    </div>
                    <Button variant="outline">백업 정책 수정</Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
