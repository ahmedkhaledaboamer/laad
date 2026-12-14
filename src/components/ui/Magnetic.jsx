/**
 * Formerly pulled its child toward the cursor. The mouse effect was removed
 * for performance; it is now a plain wrapper so existing layouts stay the same.
 */
export default function Magnetic({ children, className = 'inline-block' }) {
  return <div className={className}>{children}</div>
}
