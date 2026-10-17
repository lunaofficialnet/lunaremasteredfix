import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig.js'
import { Bolt, CloseX } from './Icons.jsx'

const ease = [0.22, 1, 0.36, 1]
const easeOut = [0.4, 0, 0.2, 1]

const shellVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.55, ease },
      opacity: { duration: 0.35, ease },
    },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: {
      height: { delay: 0.14, duration: 0.72, ease: easeOut },
      opacity: { duration: 0.55, ease },
    },
  },
}

const barVariants = {
  hidden: { opacity: 0, scaleY: 0.92, y: -12, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    scaleY: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease,
      staggerChildren: 0.05,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    scaleY: 0.55,
    y: -10,
    filter: 'blur(14px)',
    boxShadow: '0 0 0 rgba(139, 92, 246, 0)',
    transition: {
      duration: 0.48,
      ease,
      staggerChildren: 0.035,
      staggerDirection: -1,
      when: 'afterChildren',
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.9,
    filter: 'blur(4px)',
    transition: { duration: 0.28, ease },
  },
}

export default function Announcement() {
  const { announcement } = siteConfig
  const [open, setOpen] = useState(true)
  if (!announcement?.enabled) return null

  return (
    <AnimatePresence initial={false} mode="popLayout">
      {open && (
        <motion.div
          key="announcement"
          className="announcement-shell"
          variants={shellVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <motion.div
            className="announcement"
            variants={barVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ transformOrigin: 'top center' }}
          >
            <motion.a href={announcement.href} className="announcement-inner" variants={itemVariants}>
              <span className="announcement-icon" aria-hidden>
                <Bolt size={16} />
              </span>
              <span className="announcement-text">{announcement.message}</span>
            </motion.a>

            <motion.div className="announcement-close-wrap" variants={itemVariants}>
              <motion.button
                className="announcement-close"
                type="button"
                aria-label="Dismiss announcement"
                onClick={() => setOpen(false)}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              >
                <span className="announcement-close-icon">
                  <CloseX size={14} />
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
