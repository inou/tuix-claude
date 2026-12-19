// CI includes these wall-clock checks on the pinned release engines. Time only
// the production path, excluding the synthetic PNG writer and the test decoder.
import { expect, test } from 'claude-code/testing'
import { makeThumbnail, TIME_LIMIT_MS } from '../hooks/thumbnail'
import { desktop, largest } from './thumbnail-inputs'

for (const [image, limit] of [[desktop, TIME_LIMIT_MS], [largest, TIME_LIMIT_MS + 1000]] as const) {
  test(`makes the ${image.name} thumbnail in under ${limit} ms`, { timeoutMs: 60_000 }, () => {
    const input = image()
    const started = Date.now()
    const result = makeThumbnail(input)
    const elapsed = Date.now() - started

    expect('error' in result).toBe(false)
    expect(elapsed).toBeLessThan(limit)
  })
}
