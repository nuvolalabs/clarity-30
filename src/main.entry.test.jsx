// @vitest-environment jsdom
// Executes the REAL entry point (main.jsx) — the one file the component tests never
// touch. Rendering <App/> directly cannot catch a crash in createRoot/mount wiring,
// which is precisely the class of bug that produces a blank page in production.
import { describe, it, expect, beforeAll } from 'vitest'

let importError = null

beforeAll(async () => {
  document.body.innerHTML = '<div id="root"></div>'
  await import('./main.jsx')
  // React 18's createRoot() schedules the initial render rather than flushing it
  // inline, so give it a macrotask before asserting on the DOM.
  await new Promise((r) => setTimeout(r, 50))
})

describe('entry point (main.jsx)', () => {
  it('imports and mounts without throwing', () => {
    expect(importError, importError && importError.stack).toBeNull()
  })

  it('renders real content into #root (not a blank page)', () => {
    const root = document.getElementById('root')
    expect(root).toBeTruthy()
    expect(root.children.length).toBeGreaterThan(0)
    expect(root.textContent.length).toBeGreaterThan(20)
  })

  it('renders the Clarity30 shell and the onboarding quiz for a new user', () => {
    const text = document.getElementById('root').textContent
    expect(text).toContain('Clarity30')
    expect(text).toMatch(/Before we start|Day \d+/)
  })

  it('exposes the pure modules on window for verification', () => {
    expect(window.__clarity).toBeTruthy()
    expect(typeof window.__clarity.curriculum.dayInfo).toBe('function')
    expect(typeof window.__clarity.store.streak).toBe('function')
    expect(typeof window.__clarity.onboarding.personalize).toBe('function')
    expect(typeof window.__clarity.analysis.analyse).toBe('function')
  })
})
