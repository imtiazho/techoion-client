import { test, expect } from '@playwright/test';

test('browse a seeded catalog and use shopping tools', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Power your/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
  await page.screenshot({ path: 'test-results/storefront.png', fullPage: true });
  await page.getByRole('link', { name: 'Shop laptops' }).click();
  await expect(page.getByRole('heading', { name: 'Laptop', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Shopping cart' })).toBeVisible();
  await expect(page.getByText('Estimated subtotal')).toBeVisible();
  await page.getByRole('link', { name: 'Continue to COD checkout' }).click();
  await page.getByLabel('Full name').fill('Example Customer');
  await page.getByLabel('Phone number').fill('01000000000');
  await page.getByLabel('Address', { exact: true }).fill('Example Road');
  await page.getByLabel('City').fill('Dhaka');
  await page.getByRole('button', { name: 'Place COD order' }).click();
  await expect(page.getByRole('heading', { name: 'Order received' })).toBeVisible();
});
