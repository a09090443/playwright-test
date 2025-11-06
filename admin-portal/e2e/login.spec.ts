import { test, expect } from '@playwright/test';

test.describe('登入功能測試', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('應該顯示登入頁面', async ({ page }) => {
    await expect(page).toHaveTitle(/admin-portal/);
    await expect(page.getByText('管理後台登入')).toBeVisible();
  });

  test('應該顯示測試帳號提示', async ({ page }) => {
    await expect(page.getByText('測試帳號：admin')).toBeVisible();
    await expect(page.getByText('測試密碼：admin123')).toBeVisible();
  });

  test('使用錯誤的帳號密碼應該顯示錯誤訊息', async ({ page }) => {
    await page.getByTestId('username-input').fill('wronguser');
    await page.getByTestId('password-input').fill('wrongpass');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error-message')).toBeVisible();
    await expect(page.getByTestId('error-message')).toHaveText('帳號或密碼錯誤');
  });

  test('使用正確的帳號密碼應該成功登入並導航到 dashboard', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();

    // 等待導航到 dashboard
    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('管理後台')).toBeVisible();
    await expect(page.getByTestId('username-display')).toContainText('admin');
  });

  test('空白欄位應該禁用登入按鈕', async ({ page }) => {
    const loginButton = page.getByTestId('login-button');
    await expect(loginButton).toBeDisabled();

    await page.getByTestId('username-input').fill('admin');
    await expect(loginButton).toBeDisabled();

    await page.getByTestId('password-input').fill('admin123');
    await expect(loginButton).toBeEnabled();
  });
});
