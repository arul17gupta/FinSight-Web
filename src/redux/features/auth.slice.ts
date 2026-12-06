import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  session: Auth.Session | null
  /**
   * Where to go after a deliberate sign-out (e.g. the sign-up page from the demo banner).
   * Null means the sign-in page, returning to the current page afterwards.
   */
  signOutRedirect: string | null
}

const initialState: AuthState = { session: null, signOutRedirect: null }

export const NO_PERMISSIONS: Auth.Permissions = {
  canEditTransactions: false,
  canManageUsers: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signedIn(state, action: PayloadAction<Auth.Session>) {
      state.session = action.payload
      state.signOutRedirect = null
    },
    /** Pass a path to leave for it; with none, the route guard sends the user to sign in. */
    signedOut(state, action: PayloadAction<string | undefined>) {
      state.session = null
      state.signOutRedirect = action.payload ?? null
    },
  },
  selectors: {
    selectSession: (state) => state.session,
    selectUser: (state) => state.session?.user ?? null,
    selectPermissions: (state) => state.session?.permissions ?? NO_PERMISSIONS,
    selectSignOutRedirect: (state) => state.signOutRedirect,
  },
})

export const { signedIn, signedOut } = authSlice.actions
export const { selectSession, selectUser, selectPermissions, selectSignOutRedirect } =
  authSlice.selectors
export default authSlice.reducer
