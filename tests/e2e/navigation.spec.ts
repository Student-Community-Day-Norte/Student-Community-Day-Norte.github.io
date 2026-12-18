import { expect, test } from '@playwright/test';
import { HASH_LINKS } from '../../src/lib/hash-links.ts';

for (const [hash, target] of Object.entries(HASH_LINKS)) {
  test(`given the hash link /${hash}, when opened, then lands on ${target}`, async ({ page }) => {
    await page.goto(`/${hash}`);
    await expect(page).toHaveURL(target);
  });
}

test('given the schedule, when switching language, then stays on the schedule', async ({
  page,
  isMobile,
}) => {
  await page.goto('/programacao');
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/schedule');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('given a phone, when the menu opens, then it reaches every section', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The menu button only exists on small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.locator('#menu');
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'Programação' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Programação');
});

test('given the home page, when reading the main button, then it leads to the tickets', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Garantir ingresso' })).toHaveAttribute(
    'href',
    /abicora\.com/,
  );
});
