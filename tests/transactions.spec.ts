/**
 * Transactions: filter the demo data, then, in a fresh account, add one through the form
 * (with validation), edit it, and delete it through the confirm dialog.
 */
import { expect, test, type Page } from '@playwright/test'
import { openRecruiterDemo, signUp } from './helpers'

const uniqueName = () => `E2E test ${Date.now()}`

const pickOption = async (page: Page, triggerTestId: string, option: string) => {
  await page.getByTestId(triggerTestId).click()
  await page.getByRole('option', { name: option, exact: true }).click()
}

test.describe('transactions', () => {
  test('filters by search, type and category, then clears', async ({ page }) => {
    await openRecruiterDemo(page)
    await page.getByTestId('nav-transactions-link').click()
    const rows = page.getByTestId('transaction-list-row')

    await page.getByTestId('transaction-filters-search-input').fill('rent')
    await expect(rows.first()).toContainText(/rent/i)

    await page.getByTestId('transaction-filters-clear-btn').click()
    await pickOption(page, 'transaction-filters-type-select', 'Income')
    await expect(page.getByTestId('transaction-list-amount').first()).toHaveText(/^\+/)

    await pickOption(page, 'transaction-filters-category-select', 'Income')
    await expect(page.getByTestId('transactions-header')).toContainText(/\d+ of \d+/)

    await page.getByTestId('transaction-filters-search-input').fill('zzzz-no-match')
    await expect(page.getByTestId('transaction-list-empty')).toBeVisible()

    await page.getByTestId('transaction-filters-clear-btn').click()
    await expect(page.getByTestId('transaction-filters-clear-btn')).toBeHidden()
  })

  test('adds, edits and deletes a transaction', async ({ page }) => {
    await signUp(page)
    await page.getByTestId('nav-transactions-link').click()
    await expect(page.getByTestId('transaction-list-empty')).toBeVisible()
    const name = uniqueName()

    // Validation stops an empty form
    await page.getByTestId('transactions-add-btn').click()
    await page.getByTestId('transaction-form-submit-btn').click()
    const dialog = page.getByTestId('transaction-dialog')
    await expect(dialog).toContainText('Description is required')
    await expect(dialog).toContainText('Enter an amount')
    await expect(dialog).toContainText('Pick a category')

    // Add
    await page.getByTestId('transaction-form-description-input').fill(name)
    await page.getByTestId('transaction-form-amount-input').fill('1234')
    await pickOption(page, 'transaction-form-category-select', 'Shopping')
    await page.getByTestId('transaction-form-submit-btn').click()
    await expect(page.getByTestId('alert-toast')).toContainText('Transaction added')
    await expect(dialog).toBeHidden()

    await page.getByTestId('transaction-filters-search-input').fill(name)
    const row = page.getByTestId('transaction-list-row')
    await expect(row).toHaveCount(1)
    await expect(row).toContainText('₹1,234')

    // Edit
    await row.hover()
    await row.getByTestId('transaction-list-edit-btn').click()
    await page.getByTestId('transaction-form-amount-input').fill('999')
    await page.getByTestId('transaction-form-submit-btn').click()
    await expect(page.getByTestId('alert-toast').last()).toContainText('Transaction updated')
    await expect(row).toContainText('₹999')

    // Delete, after cancelling once
    await row.hover()
    await row.getByTestId('transaction-list-delete-btn').click()
    await page.getByTestId('transactions-delete-dialog-cancel-btn').click()
    await expect(row).toHaveCount(1)

    await row.hover()
    await row.getByTestId('transaction-list-delete-btn').click()
    await page.getByTestId('transactions-delete-dialog-confirm-btn').click()
    await expect(page.getByTestId('alert-toast').last()).toContainText('Transaction deleted')
    await expect(page.getByTestId('transaction-list-empty')).toBeVisible()
  })
})
