import { load } from 'cheerio'
import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

describe('pages-router-turbopack-csp', () => {
  const { next, isNextDev } = nextTestSetup({
    files: __dirname,
  })

  if (!isNextDev) {
    it('emits no inline scripts', async () => {
      const response = await next.fetch('/')
      const $ = load(await response.text())

      expect(response.headers.get('content-security-policy')).toBe(
        "script-src 'self'"
      )
      expect(
        $('script:not([src]):not([type="application/json"])')
      ).toHaveLength(0)
    })
  }

  it('hydrates', async () => {
    const browser = await next.browser('/')

    await retry(async () => {
      await browser.elementByCss('button').click()
      expect(await browser.elementByCss('button').text()).not.toBe('Count: 0')
    })
  })
})
