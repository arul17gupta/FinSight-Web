import { useEffect, type ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { selectSession, selectSignOutRedirect, signedOut } from '@/redux/features/auth.slice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { usePermissions } from '@/hooks/use-permissions'
import { Routes } from '@/utils/constants/routes'
import { isSessionValid } from '@/utils/helpers/session-storage'

/** Where the guest pages send someone once they sign in. */
interface FromState {
  from?: { pathname: string; search?: string }
}

const useValidSession = () => {
  const dispatch = useAppDispatch()
  const session = useAppSelector(selectSession)
  const valid = isSessionValid(session)

  // A token can expire while the tab sits open: drop it rather than send it
  useEffect(() => {
    if (session && !valid) dispatch(signedOut())
  }, [dispatch, session, valid])

  return valid
}

/**
 * Signed-in pages. Anyone else goes to sign in, and comes back here afterwards, unless they
 * just signed out on purpose: then they go where the sign-out asked.
 */
export const RequireAuth = () => {
  const location = useLocation()
  const signOutRedirect = useAppSelector(selectSignOutRedirect)
  if (!useValidSession()) {
    if (signOutRedirect) return <Navigate to={signOutRedirect} replace />
    const state: FromState = { from: { pathname: location.pathname, search: location.search } }
    return <Navigate to={Routes.LOGIN} replace state={state} />
  }
  return <Outlet />
}

/** Sign-in and sign-up. Someone already signed in goes on to where they were headed. */
export const GuestOnly = () => {
  const location = useLocation()
  if (useValidSession()) {
    const from = (location.state as FromState | null)?.from
    const to = from ? `${from.pathname}${from.search ?? ''}` : Routes.HOME
    return <Navigate to={to} replace />
  }
  return <Outlet />
}

interface RequirePermissionProps {
  permission: keyof Auth.Permissions
  children: ReactNode
}

/** Hides a page from users without the permission, as if it didn't exist. */
export const RequirePermission = ({ permission, children }: RequirePermissionProps) =>
  usePermissions()[permission] ? children : <Navigate to={Routes.HOME} replace />
