import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import './purchase-ack.css'

const ease = [0.22, 1, 0.36, 1]

export default function PurchaseAckModal({
  open,
  title,
  message,
  termsLabel,
  termsHref = '/terms',
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
}) {
  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="purchase-ack-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            className="purchase-ack glass"
            role="dialog"
            aria-modal="true"
            aria-labelledby="purchase-ack-title"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="purchase-ack-title">{title}</h3>
            <p>{message}</p>
            {termsHref && (
              <p className="purchase-ack-terms">
                <Link to={termsHref} onClick={onClose}>
                  {termsLabel}
                </Link>
              </p>
            )}
            <div className="purchase-ack-actions">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                {cancelLabel}
              </button>
              <button type="button" className="btn btn-primary" onClick={onConfirm}>
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
