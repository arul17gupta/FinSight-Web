import { expect, type Page } from '@playwright/test'

/** The recruiter path: one click from the sign-in page into the read-only demo. */
export const openRecruiterDemo = async (page: Page) => {
  await page.goto('/login')
  await page.getByTestId('auth-recruiter-demo-btn').click()
  await expect(page.getByTestId('home-hero')).toBeVisible()
  await expect(page.getByTestId('demo-readonly-banner')).toBeVisible()
}

export interface TestUser {
  name: string
  email: string
  password: string
}

/** A fresh account per call, so tests never share data. */
export const newTestUser = (): TestUser => {
  const id = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`
  return { name: 'E2E Tester', email: `e2e-${id}@finsight.test`, password: `e2e-pass-${id}` }
}

export const signUp = async (page: Page, user: TestUser = newTestUser()) => {
  await page.goto('/signup')
  await page.getByTestId('signup-form-name-input').fill(user.name)
  await page.getByTestId('signup-form-email-input').fill(user.email)
  await page.getByTestId('signup-form-password-input').fill(user.password)
  await page.getByTestId('signup-form-submit-btn').click()
  await expect(page.getByTestId('home-hero')).toBeVisible()
  return user
}

export const signIn = async (page: Page, user: Pick<TestUser, 'email' | 'password'>) => {
  await page.getByTestId('login-form-email-input').fill(user.email)
  await page.getByTestId('login-form-password-input').fill(user.password)
  await page.getByTestId('login-form-submit-btn').click()
}
