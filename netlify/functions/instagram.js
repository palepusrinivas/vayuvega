/**
 * Netlify Function: Instagram feed via Instagram Graph API.
 *
 * Required env vars (set in Netlify dashboard):
 * - IG_USER_ID: Instagram Business/Creator IG User ID
 * - IG_ACCESS_TOKEN: long-lived access token with permission to read media
 *
 * Optional:
 * - IG_FIELDS: fields to request (default below)
 * - IG_DEFAULT_LIMIT: default number of items (default 6)
 */

const DEFAULT_FIELDS =
  'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp'

function toInt(value, fallback) {
  const n = Number.parseInt(String(value ?? ''), 10)
  return Number.isFinite(n) ? n : fallback
}

exports.handler = async (event) => {
  try {
    const igUserId = process.env.IG_USER_ID
    const accessToken = process.env.IG_ACCESS_TOKEN
    const fields = process.env.IG_FIELDS || DEFAULT_FIELDS
    const defaultLimit = toInt(process.env.IG_DEFAULT_LIMIT, 6)

    const limit = Math.max(
      1,
      Math.min(12, toInt(event.queryStringParameters?.limit, defaultLimit))
    )

    if (!igUserId || !accessToken) {
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Missing IG_USER_ID or IG_ACCESS_TOKEN environment variables.',
        }),
      }
    }

    const url = new URL(`https://graph.facebook.com/v20.0/${igUserId}/media`)
    url.searchParams.set('fields', fields)
    url.searchParams.set('access_token', accessToken)
    url.searchParams.set('limit', String(limit))

    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
    })
    const json = await res.json()

    if (!res.ok) {
      return {
        statusCode: res.status,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Instagram Graph API error',
          details: json,
        }),
      }
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        // Edge-cache to keep the site fast + reduce API calls
        'Cache-Control':
          'public, max-age=0, s-maxage=600, stale-while-revalidate=600',
      },
      body: JSON.stringify({ data: Array.isArray(json?.data) ? json.data : [] }),
    }
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: 'Unexpected server error',
        message: err?.message || String(err),
      }),
    }
  }
}

