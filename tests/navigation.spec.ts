/**
 * Navigation, as a recruiter in the read-only demo: every page loads from the sidebar
 * (desktop) or the drawer (mobile), deep links work, and unknown URLs show the 404 page.
 */
import { expect, test } from '@playwright/test'
import { openRecruiterDemo } from './helpers'

test.describe('navigation', () => {
  test.beforeEach(async ({ page }) => {
    await openRecruiterDemo(page)
  })

  test('dashboard shows live totals and the health score', async ({ page }) => {
    await expect(page.getByTestId('home-hero')).toBeVisible()
    await expect(page.getByTestId('home-stats')).toContainText('₹')
    await expect(page.getByTestId('health-score-value')).toHaveText(/\d+\/100/)
  })

  test('moves between pages and supports deep links', async ({ page, isMobile }) => {
    const open = async (testId: string) => {
      if (isMobile) {
        await page.getByTestId('mobile-menu-btn').click()
        await page.getByTestId('mobile-nav-drawer').getByTestId(testId).click()
        await expect(page.getByTestId('mobile-nav-drawer')).toBeHidden()
      } else {
        await page.getByTestId(testId).click()
      }
    }

    await open('nav-transactions-link')
    await expect(page).toHaveURL(/\/transactions$/)
    await expect(page.getByTestId('transaction-list-row').first()).toBeVisible()

    await open('nav-analytics-link')
    await expect(page).toHaveURL(/\/analytics$/)
    await expect(page.getByTestId('analytics-category-chart')).toBeVisible()

    await page.goto('/transactions')
    await expect(page.getByTestId('transactions-header')).toBeVisible()
  })

  test('unknown addresses show the 404 page', async ({ page }) => {
    await page.goto('/no-such-page')
    await expect(page.getByTestId('not-found')).toBeVisible()
  })
})
