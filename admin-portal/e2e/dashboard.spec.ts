import { test, expect } from '@playwright/test';

test.describe('Dashboard 測試', () => {
  test.beforeEach(async ({ page }) => {
    // 先登入
    await page.goto('/login');
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL('/dashboard');
  });

  test('應該顯示 Dashboard 內容', async ({ page }) => {
    await expect(page.getByText('管理後台')).toBeVisible();
    await expect(page.getByTestId('username-display')).toBeVisible();
  });

  test('應該顯示統計卡片', async ({ page }) => {
    await expect(page.getByText('總用戶數')).toBeVisible();
    await expect(page.getByText('今日訪問')).toBeVisible();
    await expect(page.getByText('系統狀態')).toBeVisible();
    await expect(page.getByText('待處理')).toBeVisible();
  });

  test('應該顯示最近活動', async ({ page }) => {
    await expect(page.getByText('最近活動')).toBeVisible();
  });

  test('登出功能應該正常運作', async ({ page }) => {
    await page.getByTestId('logout-button').click();

    // 應該重定向到登入頁面
    await expect(page).toHaveURL('/login');
    await expect(page.getByText('管理後台登入')).toBeVisible();
  });

  test('登出後再訪問 dashboard 應該重定向到登入頁', async ({ page }) => {
    await page.getByTestId('logout-button').click();
    await expect(page).toHaveURL('/login');

    // 嘗試直接訪問 dashboard
    await page.goto('/dashboard');

    // 應該被重定向回登入頁
    await expect(page).toHaveURL('/login');
  });
});
