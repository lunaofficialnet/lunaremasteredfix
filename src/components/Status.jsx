import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { siteConfig } from '../config/siteConfig.js'
import './status.css'

const ease = [0.22, 1, 0.36, 1]

const OVERALL_COPY = {
  operational: 'All systems operational',
  degraded: 'Some systems degraded',
  outage: 'Major outage',
  maintenance: 'Scheduled maintenance',
}

const STATE_COPY = {
  investigating: 'Investigating',
  identified: 'Identified',
  monitoring: 'Monitoring',
  resolved: 'Resolved',
}

function formatUpdated(value) {
  if (!value) return null
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function Status() {
  const { sections, status: cfg } = siteConfig
  if (!cfg) return null

  const services = cfg.services || []
  const issues = (cfg.issues || []).filter((i) => i.state !== 'resolved')
  const overall = cfg.overall || 'operational'
  const updated = formatUpdated(cfg.lastUpdated)

  return (
    <section className="status-section" id="status">
      <div className="container">
        <SectionHead {...sections.status} center />

        <motion.div
          className={`status-banner glass status-banner--${overall}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          <span className="status-banner-dot" aria-hidden />
          <div>
            <strong>{cfg.overallLabel || OVERALL_COPY[overall] || overall}</strong>
            {cfg.overallMessage && <p>{cfg.overallMessage}</p>}
          </div>
          {updated && <span className="status-updated mono-ish">Updated {updated}</span>}
        </motion.div>

        {services.length > 0 && (
          <div className="status-services">
            {services.map((svc, i) => (
              <motion.div
                key={svc.id}
                className={`status-service glass status-service--${svc.status || 'operational'}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: i * 0.05 }}
              >
                <span className="status-service-dot" aria-hidden />
                <div className="status-service-text">
                  <span className="status-service-name">{svc.name}</span>
                  {svc.message && <span className="status-service-note">{svc.message}</span>}
                </div>
                <span className="status-service-label">{svc.status || 'operational'}</span>
              </motion.div>
            ))}
          </div>
        )}

        {issues.length > 0 ? (
          <div className="status-issues">
            <h3 className="status-issues-title">Active issues</h3>
            <ul className="status-issue-list">
              {issues.map((issue, i) => (
                <motion.li
                  key={issue.id}
                  className={`status-issue glass status-issue--${issue.severity || 'minor'}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, ease, delay: 0.08 * i }}
                >
                  <div className="status-issue-head">
                    <span className={`status-issue-state status-issue-state--${issue.state || 'investigating'}`}>
                      {STATE_COPY[issue.state] || issue.state}
                    </span>
                    {issue.severity && (
                      <span className="status-issue-severity">{issue.severity}</span>
                    )}
                    {issue.updatedAt && (
                      <time className="status-issue-time mono-ish" dateTime={issue.updatedAt}>
                        {formatUpdated(issue.updatedAt)}
                      </time>
                    )}
                  </div>
                  <h4>{issue.title}</h4>
                  <p>{issue.message}</p>
                  {issue.affectedServices?.length > 0 && (
                    <p className="status-issue-affected mono-ish">
                      Affects:{' '}
                      {issue.affectedServices
                        .map((id) => services.find((s) => s.id === id)?.name || id)
                        .join(', ')}
                    </p>
                  )}
                </motion.li>
              ))}
            </ul>
          </div>
        ) : (
          cfg.showClearState !== false && (
            <motion.p
              className="status-clear"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.15 }}
            >
              No active incidents. We&apos;ll post updates here if anything changes.
            </motion.p>
          )
        )}
      </div>
    </section>
  )
}
