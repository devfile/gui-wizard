import { expect, test } from '@playwright/test'
import { goToStep, readYaml } from './helpers'

/** Tab in an empty field inserts its placeholder, the example value. */
test.describe('Tab fills the placeholder', () => {
  test('fills a text field and moves on the second time', async ({ page }) => {
    await page.goto('/')

    const name = page.locator('input[name="name"]')
    await name.focus()
    await expect(page.getByText('Tab', { exact: true })).toBeVisible()

    await page.keyboard.press('Tab')
    await expect(name).toHaveValue('my-project')
    await expect(name).toBeFocused()

    // The field is no longer empty, so Tab navigates again.
    await page.keyboard.press('Tab')
    await expect(name).not.toBeFocused()

    expect((await readYaml(page)).metadata.name).toBe('my-project')
  })

  test('fills the devfile attributes textarea', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: /Devfile attributes/ }).click()
    const attributes = page.locator('textarea[name="devfile-attributes"]')
    await attributes.focus()
    await page.keyboard.press('Tab')

    await expect(attributes).toHaveValue(/controller\.devfile\.io\/storage-type: ephemeral/)

    await page.fill('input[name="name"]', 'tab-fill')
    const devfile = await readYaml(page)
    expect(devfile.attributes['controller.devfile.io/storage-type']).toBe('ephemeral')
    expect(devfile.attributes['pod-overrides']).toEqual({ spec: { runtimeClassName: 'kata' } })
  })

  test('leaves a filled field and a descriptive placeholder alone', async ({ page }) => {
    await page.goto('/')

    // A field that already has a value keeps Tab as plain navigation.
    const generateName = page.locator('input[name="generateName"]')
    await generateName.fill('kept')
    await generateName.focus()
    await page.keyboard.press('Tab')
    await expect(generateName).toHaveValue('kept')

    // The description placeholder is a hint, not a value, so Tab skips it.
    const description = page.locator('textarea[name="description"]')
    await description.focus()
    await page.keyboard.press('Tab')
    await expect(description).toHaveValue('')
    await expect(description).not.toBeFocused()
  })

  test('does not fill an identifier its counterpart already rules out', async ({ page }) => {
    await page.goto('/')

    // `name` and `generateName` are mutually exclusive, so filling the empty one
    // would make the devfile invalid and block the download.
    const name = page.locator('input[name="name"]')
    const generateName = page.locator('input[name="generateName"]')

    await name.fill('tab-fill')
    await generateName.focus()
    await expect(page.getByText('Tab', { exact: true })).toBeHidden()
    await page.keyboard.press('Tab')
    await expect(generateName).toHaveValue('')
    await expect(generateName).not.toBeFocused()

    // The other way around too.
    await name.fill('')
    await generateName.fill('tab-fill-')
    await name.focus()
    await page.keyboard.press('Tab')
    await expect(name).toHaveValue('')
    await expect(name).not.toBeFocused()
  })

  test('is available in the nested editors', async ({ page }) => {
    await page.goto('/')
    await page.fill('input[name="name"]', 'tab-fill')
    await goToStep(page, 'Components')

    await page.getByRole('button', { name: 'Add Component' }).click()
    const image = page.locator('input[name="component-image-0"]')
    await image.focus()
    await page.keyboard.press('Tab')

    await expect(image).toHaveValue('quay.io/devfile/base-developer-image:ubi10-latest')
  })
})
