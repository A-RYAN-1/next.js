const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

/**
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
module.exports = (phase) => ({
  async headers() {
    // Development needs inline scripts and eval.
    if (phase === PHASE_DEVELOPMENT_SERVER) {
      return []
    }

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "script-src 'self'" },
        ],
      },
    ]
  },
})
