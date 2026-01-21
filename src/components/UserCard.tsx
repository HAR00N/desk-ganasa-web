import { Badge } from './ui/badge'
import { Card, CardContent } from './ui/card'
import type { UserProfile } from '../data/mock'

const badgeVariantByType = {
  DEPARTMENT: 'department',
  MINISTRY: 'ministry',
} as const

interface UserCardProps {
  user: UserProfile
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <Card className="bg-white">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-body text-lg text-ink-900">{user.name}</p>
            <p className="text-sm text-ink-500">{user.rank}</p>
          </div>
          <Badge variant="secondary">{user.familyRole}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {user.groups.map((group) => (
            <Badge key={`${user.id}-${group.id}`} variant={badgeVariantByType[group.type]}>
              {group.name}
              {group.position ? ` · ${group.position}` : ''}
            </Badge>
          ))}
        </div>
        <div className="text-xs text-ink-500">
          {user.phone} · {user.birthDate}
          {user.isLunar ? ' (음력)' : ' (양력)'}
        </div>
      </CardContent>
    </Card>
  )
}
