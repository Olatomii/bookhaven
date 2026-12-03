import { expect, test } from '@playwright/test';

test('a saved shelf book survives a reload in the same browser', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'My library' }).click();
  await page.getByRole('button', { name: 'Add a book', exact: true }).click();

  const editor = page.getByRole('dialog', { name: 'Add a book' });
  await editor.getByLabel('Book title').fill('The Test Reader');
  await editor.getByLabel('Author').fill('Alex Reader');
  await editor.getByLabel('Reading status').selectOption('Reading');
  await editor.getByRole('button', { name: 'Add to library' }).click();
  await expect(page.getByRole('dialog', { name: 'Book details' })).toContainText('The Test Reader');

  await page.reload();
  await page.getByRole('button', { name: 'My library' }).click();
  const book = page.getByRole('button', { name: 'The Test Reader', exact: true });
  await expect(book).toBeVisible();
  await book.click();
  const details = page.getByRole('dialog', { name: 'Book details' });
  await expect(details).toContainText('Alex Reader');
  await expect(details).toContainText('Reading');
});

test('a classic reopens at its saved reading position after reload', async ({ page }) => {
  await page.goto('/');
  const title = 'Pride and Prejudice';
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  const open = card.getByRole('button', { name: 'Read now' });
  const reader = page.getByRole('dialog', { name: `Read ${title}` });
  const position = reader.getByRole('slider', { name: 'Reading position' });
  const scroller = reader.locator('.reader-scroll');

  await open.click();
  await expect(position).toBeEnabled();
  await scroller.evaluate(node => {
    node.scrollTop = Math.round((node.scrollHeight - node.clientHeight) * 0.37);
  });
  await expect(position).toHaveValue('37');

  await page.reload();
  await open.click();
  await expect(position).toBeEnabled();
  await expect(position).toHaveValue('37');
  await expect.poll(() => scroller.evaluate(node => Math.round(
    node.scrollTop / (node.scrollHeight - node.clientHeight) * 100
  ))).toBe(37);
});
