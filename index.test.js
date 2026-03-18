import { expect, test, beforeAll } from 'bun:test'

beforeAll(async () => {
  await import('./index.js')
})

test('Express Hello Whirled', async () => {
  const res = await fetch('http://localhost:3000')
  const text = await res.text()
  expect(text).toBe('Hello whirled.')
})
