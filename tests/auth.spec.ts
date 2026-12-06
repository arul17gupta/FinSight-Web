/**
 * Sign-in, sign-up and the recruiter demo: guarded pages redirect, bad sign-ins are explained,
 * a new account starts empty, and the demo account can look but not change anything.
 */
import { expect, test } from '@playwright/test'
import { newTestUser, openRecruiterDemo, signIn, signUp } from './helpers'

test.describe('auth', () => {
  test('signed-out visitors are sent to sign in, then back to the page they wanted', async ({
    page,
  }) => {
    const user = await signUp(page)
    await page.getByTestId('sidebar-sign-out-btn').click()
    await expect(page).toHaveURL(/\/login$/)

    await page.goto('/analytics')
    await expect(page).toHaveURL(/\/login$/)
    await expect(page.getByTestId('auth-recruiter-card')).toBeVisible()

    await signIn(page, user)
    await expect(page).toHaveURL(/\/analytics$/)
  })

  test('explains a wrong password and a taken email', async ({ page }) => {
    const user = await signUp(page)
    await page.getByTestId('sidebar-sign-out-btn').click()

    await signIn(page, { email: user.email, password: 'not-the-password' })
    await expect(page.getByTestId('login-form-error')).toHaveText('Wrong email or password.')

    await page.getByTestId('login-signup-link').click()
    await page.getByTestId('signup-form-name-input').fill('Someone else')
    await page.getByTestId('signup-form-email-input').fill(user.email)
    await page.getByTestId('signup-form-password-input').fill('another-password')
    await page.getByTestId('signup-form-submit-btn').click()
    await expect(page.getByTestId('signup-form-error')).toContainText('already exists')
  })

  test('checks the sign-up form before sending it', async ({ page }) => {
    await page.goto('/signup')
    await page.getByTestId('signup-form-email-input').fill('nope')
    await page.getByTestId('signup-form-password-input').fill('short')
    await page.getByTestId('signup-form-submit-btn').click()
    const form = page.getByTestId('signup-form')
    await expect(form).toContainText('Name is required')
    await expect(form).toContainText('Enter a valid email')
    await expect(form).toContainText('Use at least 8 characters')
  })

  test('a new account starts empty and stays signed in after a reload', async ({ page }) => {
    const user = newTestUser()
    await signUp(page, user)
    await expect(page.getByTestId('sidebar-user-name')).toHaveText(user.name)
    await expect(page.getByTestId('sidebar-user-role')).toHaveText('Personal account')
    await expect(page.getByTestId('demo-readonly-banner')).toBeHidden()
    await expect(page.getByTestId('nav-admin-users-link')).toBeHidden()

    await page.getByTestId('nav-transactions-link').click()
    await expect(page.getByTestId('transaction-list-empty')).toBeVisible()
    await expect(page.getByTestId('transactions-add-btn')).toBeVisible()

    await page.reload()
    await expect(page.getByTestId('transactions-header')).toBeVisible()

    // Admin pages are hidden from regular users
    await page.goto('/admin/users')
    await expect(page).toHaveURL(/\/$/)
  })

  test('recruiter demo opens in one click, with sample data and no editing', async ({ page }) => {
    await openRecruiterDemo(page)
    await expect(page.getByTestId('sidebar-user-role')).toHaveText('Recruiter view (read-only)')
    await expect(page.getByTestId('home-stats')).toContainText('₹')

    await page.getByTestId('nav-transactions-link').click()
    await expect(page.getByTestId('transaction-list-row').first()).toBeVisible()
    await expect(page.getByTestId('transactions-add-btn')).toBeHidden()
    await expect(page.getByTestId('transaction-list-edit-btn')).toHaveCount(0)

    // The banner leads to sign-up and leaves the demo
    await page.getByTestId('demo-banner-signup-btn').click()
    await expect(page).toHaveURL(/\/signup$/)
    await page.goto('/')
    await expect(page).toHaveURL(/\/login$/)
  })
})
