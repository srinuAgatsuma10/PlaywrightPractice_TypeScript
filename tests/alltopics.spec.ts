import { test, expect, Locator } from '@playwright/test';

test.describe('All Playwright UI automation topics', () => {
  test.beforeEach(async ({ page }) => {
    // Common page setup for all topic-based tests
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
    await expect(page).toHaveTitle('Automation Testing Practice: PlaywrightPractice');
  });

  // Topic 1: Page title, navigation, and built-in locator strategies
  test('Page navigation, title and built-in locators', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Automation Testing Practice');
    await expect(page.getByRole('heading', { name: 'PlaywrightPractice' })).toBeVisible();

    // Using getByRole, getByLabel, getByPlaceholder and getByAltText locators
    await page.getByRole('textbox', { name: 'Username:' }).fill('Monkey D Luffy');
    await page.getByLabel('Email Address:').fill('luffy@test.com');
    await page.getByPlaceholder('Enter your full name').fill('Roronoa Zoro');
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('123-456-7890');

    const termsCheckBox: Locator = page.getByRole('checkbox', { name: 'Accept terms' });
    await termsCheckBox.check();
    await expect(termsCheckBox).toBeChecked();

    // Using getByTitle to click a button with title attribute
    const saveButton: Locator = page.getByTitle('Click to save your changes');
    await saveButton.click();

    await expect(page.getByText('This is an important alert message!')).toBeVisible();
    await expect(page.getByText('List item 1')).toBeVisible();
    await expect(page.getByAltText('logo image')).toBeVisible();
  });

  // Topic 2: Button, checkbox, radio button and form input interactions
  test('Buttons, radio buttons, dropdowns and form controls', async ({ page }) => {
    await page.getByRole('button', { name: 'Primary Action' }).click();
    await page.getByRole('button', { name: 'Toggle Button' }).click();

    await page.getByLabel('Standard').check();
    await expect(page.getByLabel('Standard')).toBeChecked();

    await page.getByRole('spinbutton', { name: 'Your Age:' }).fill('28');
    await expect(page.getByRole('spinbutton', { name: 'Your Age:' })).toHaveValue('28');

    await page.getByRole('textbox', { name: 'Password:' }).fill('Playwright@123');
    await page.getByRole('button', { name: 'Submit Form' }).click();

    const text = page.getByText('Click the button above to submit your information.');
    await expect(text).toBeVisible();
  });

  // Topic 3: Keyboard, mouse and scroll actions
  test('Keyboard, mouse, scrolling and hover actions', async ({ page }) => {
    const searchBox = page.getByPlaceholder('Search products...');
    await searchBox.fill('Laptop');
    await searchBox.press('Enter');

    await page.getByRole('link', { name: 'Home' }).first().hover();
    await page.mouse.move(300, 300);
    await page.keyboard.press('PageDown');

    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
  });

  // Topic 4: Reading static table data and validating values
  test('Static web table validation', async ({ page }) => {
    const table = page.locator('table').first();

    await expect(table).toContainText('BookName');
    await expect(table).toContainText('Learn Selenium');
    await expect(table).toContainText('Learn Java');
    await expect(table).toContainText('Master In Selenium');

    const row = table.locator('tbody tr').filter({ hasText: 'Learn Java' });
    await expect(row).toContainText('Mukesh');
    await expect(row.locator('td').nth(3)).toHaveText('500');
  });

  // Topic 5: File upload using setInputFiles for single and multiple files
  test('File upload operations', async ({ page }) => {
    const firstInput = page.locator('input[type="file"]').first();
    const secondInput = page.locator('input[type="file"]').nth(1);

    await firstInput.setInputFiles({
      name: 'single-upload.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('This is a Playwright single file upload test.')
    });

    await secondInput.setInputFiles([
      {
        name: 'multi-upload-1.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('First multi-upload file')
      },
      {
        name: 'multi-upload-2.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Second multi-upload file')
      }
    ]);

    await page.getByRole('button', { name: 'Upload Single File' }).click();
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click();

    // Verify the file input actually contains uploaded items
    await expect.poll(async () => await firstInput.evaluate((el) => (el as HTMLInputElement).files?.length ?? 0)).toBeGreaterThan(0);
    await expect.poll(async () => await secondInput.evaluate((el) => (el as HTMLInputElement).files?.length ?? 0)).toBeGreaterThan(0);
  });

  // Topic 6: Pagination table and checkbox selection flow
  test('Pagination table interaction', async ({ page }) => {
    const table = page.locator('table').nth(2);
    await expect(table).toContainText('Smartphone');
    await expect(table).toContainText('Laptop');
    await expect(table).toContainText('$10.99');

    const firstCheckbox = table.locator('tbody tr').nth(0).locator('input[type="checkbox"]');
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked();
  });
});
