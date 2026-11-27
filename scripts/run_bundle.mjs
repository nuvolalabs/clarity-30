// Executes the DEPLOYED bundle in a jsdom page to catch entry-point runtime errors
// that the component tests (which render <App/> directly) cannot see.
import { JSDOM } from 'jsdom'
import fs from 'node:fs'

const html = fs.readFileSync('/tmp/c4.html', 'utf8')
const dom = new JSDOM(html, { url: 'https://clarity-30.vercel.app/', pretendToBeVisual: true })
const { window } = dom

window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }))

const names = ['window', 'document', 'HTMLElement', 'Element', 'Node', 'Event', 'EventTarget',
  'MessageChannel', 'MessagePort', 'getComputedStyle', 'requestAnimationFrame',
  'cancelAnimationFrame', 'performance', 'CSSStyleSheet', 'DOMParser', 'XMLHttpRequest',
  'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Blob', 'File',
  'FileReader', 'FormData', 'URL', 'URLSearchParams', 'Storage', 'CustomEvent',
  'AbortController', 'TextEncoder', 'TextDecoder', 'location', 'history', 'screen']
for (const n of names) {
  if (window[n] !== undefined) { try { globalThis[n] = window[n] } catch {} }
}
for (const n of ['navigator', 'localStorage', 'indexedDB', 'crypto']) {
  try { Object.defineProperty(globalThis, n, { value: window[n], configurable: true, writable: true }) }
  catch { console.log('[define skipped]', n) }
}

let threw = null
try {
  await import('/tmp/clarity_bundle.mjs')
  console.log('entry module imported OK')
} catch (e) {
  threw = e
  console.error('!! IMPORT THREW:', e && (e.stack || e.message || e))
}

await new Promise((r) => setTimeout(r, 1000))
const root = window.document.getElementById('root')
console.log('root present:', !!root)
console.log('root children:', root ? root.children.length : 'n/a')
console.log('root htmlLen:', root ? root.innerHTML.length : -1)
console.log('root text:', root ? JSON.stringify(root.innerText.slice(0, 220)) : 'n/a')
console.log('window.__clarity set:', !!(window.__clarity || globalThis.__clarity))
console.log('RESULT:', threw ? 'RUNTIME ERROR' : root && root.children.length ? 'RENDERED OK' : 'BLANK PAGE')
