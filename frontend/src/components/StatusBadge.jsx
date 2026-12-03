function classeDoStatus(status) {
  if (status >= 200 && status < 300) return 'ok'
  if (status >= 300 && status < 400) return 'info'
  if (status >= 400) return 'err'
  return 'muted'
}

export default function StatusBadge({ status }) {
  if (status === null || status === undefined) {
    return <span className="badge muted">sem status</span>
  }
  return (
    <span className={`badge ${classeDoStatus(status)}`} data-testid="status-badge">
      {status}
    </span>
  )
}
