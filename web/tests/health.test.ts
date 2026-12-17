import { readFileSync } from 'fs'
import { describe, expect, it } from 'vitest'
import { GET } from '@/app/api/health/route'

describe('GET /api/health', () => {
  it('returns 200 with the version from the root VERSION file', async () => {
    const res = GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    const rootVersion = readFileSync('../VERSION', 'utf8').trim()
    expect(body).toEqual({ status: 'ok', version: rootVersion })
  })
})
