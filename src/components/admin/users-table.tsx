import { cn } from '@/lib/utils'
import { ROLE_BADGE_CLASS } from './constants'

const joinedFormatter = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' })

export const UsersTable = ({ users }: { users: Auth.UserSummary[] }) => (
  <div className="glass overflow-x-auto rounded-xl" data-testid="admin-users-table">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border text-left text-xs text-muted-foreground">
          <th className="px-4 py-3 font-medium">Name</th>
          <th className="px-4 py-3 font-medium">Email</th>
          <th className="px-4 py-3 font-medium">Role</th>
          <th className="px-4 py-3 text-right font-medium">Transactions</th>
          <th className="px-4 py-3 font-medium">Joined</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr
            key={user.id}
            className="border-b border-border/50 last:border-0"
            data-testid="admin-users-row"
          >
            <td className="px-4 py-3 font-medium text-foreground">
              {user.name}
              {!user.enabled && (
                <span className="ml-2 text-xs text-muted-foreground">(disabled)</span>
              )}
            </td>
            <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
            <td className="px-4 py-3">
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-medium',
                  ROLE_BADGE_CLASS[user.role],
                )}
              >
                {user.role.toLowerCase()}
              </span>
            </td>
            <td className="px-4 py-3 text-right text-foreground tabular-nums">
              {user.transactionCount.toLocaleString('en-IN')}
            </td>
            <td className="px-4 py-3 text-muted-foreground">
              {joinedFormatter.format(new Date(user.createdAt))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
