import { UsersTable } from '@/components/admin'
import { ErrorState, PageHeader } from '@/components/shared'
import { Skeleton } from '@/components/ui/skeleton'
import { useAdminUsersQuery } from '@/utils/api/queries/adminQueries'

const AdminUsersPage = () => {
  const users = useAdminUsersQuery()

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <PageHeader
        title="Users"
        description={
          users.data
            ? `${users.data.length.toLocaleString('en-IN')} accounts, newest first`
            : 'Everyone with a FinSight account'
        }
        testId="admin-users-header"
      />

      {users.isError ? (
        <ErrorState
          title="Couldn't load users"
          message={users.error.message}
          onRetry={() => users.refetch()}
          testId="admin-users-error"
        />
      ) : users.isPending ? (
        <Skeleton className="h-64 rounded-xl" />
      ) : (
        <UsersTable users={users.data} />
      )}
    </div>
  )
}

export default AdminUsersPage
