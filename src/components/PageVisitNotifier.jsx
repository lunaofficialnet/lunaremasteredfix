import usePageVisitNotify from '../hooks/usePageVisitNotify.js'

/** Fires once per browser session — no UI. */
export default function PageVisitNotifier() {
  usePageVisitNotify()
  return null
}
