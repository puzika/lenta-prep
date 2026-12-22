import { expect, test } from '@playwright/test'

test.describe('Slider', () => {
  test('should show only the first 3 items', async ({ page }) => {
    await page.goto('http://127.0.0.1:6006/iframe.html?id=feature-slider--default&viewMode=story');

    const slider = page.getByTestId('slider');

    await expect(slider.getByText('Item 1')).toBeInViewport();
    await expect(slider.getByText('Item 2')).toBeInViewport();
    await expect(slider.getByText('Item 3')).toBeInViewport();
    await expect(slider.getByText('Item 4')).not.toBeInViewport();
    await expect(slider.getByText('Item 5')).not.toBeInViewport();
    await expect(slider.getByText('Item 6')).not.toBeInViewport();
  })

  test('should only show next button', async ({ page }) => {
    await page.goto('http://127.0.0.1:6006/iframe.html?id=feature-slider--default&viewMode=story');

    const slider = page.getByTestId('slider');
    const prevBtn = slider.getByTestId('prev-button');
    const nextBtn = slider.getByTestId('next-button');

    await expect(prevBtn).not.toBeVisible();
    await expect(nextBtn).toBeVisible();

    await nextBtn.click();
    await prevBtn.click();

    await expect(prevBtn).not.toBeVisible();
    await expect(nextBtn).toBeVisible();
  })

  test('should show both buttons', async ({ page }) => {
    await page.goto('http://127.0.0.1:6006/iframe.html?id=feature-slider--default&viewMode=story');

    const slider = page.getByTestId('slider');
    const prevBtn = slider.getByTestId('prev-button');
    const nextBtn = slider.getByTestId('next-button');

    await nextBtn.click();

    await expect(prevBtn).toBeVisible();
    await expect(nextBtn).toBeVisible();
  })

  test('should only last button', async ({ page }) => {
    await page.goto('http://127.0.0.1:6006/iframe.html?id=feature-slider--default&viewMode=story');

    const slider = page.getByTestId('slider');
    const prevBtn = slider.getByTestId('prev-button');
    const nextBtn = slider.getByTestId('next-button');

    await nextBtn.click();
    await nextBtn.click();
    await nextBtn.click();

    await expect(prevBtn).toBeVisible();
    await expect(nextBtn).not.toBeVisible();
  })

  test('should not show either button', async ({ page }) => {
    await page.goto('http://127.0.0.1:6006/iframe.html?id=feature-slider--nowhere-to-slide&viewMode=story');

    const slider = page.getByTestId('slider');
    const prevBtn = slider.getByTestId('prev-button');
    const nextBtn = slider.getByTestId('next-button');

    await expect(prevBtn).not.toBeVisible();
    await expect(nextBtn).not.toBeVisible();
  })
})