function ReportSection({ title, children }) {
  return (
    <div className="report-section">

      <div className="section-title">
        {title}
      </div>

      <div className="section-content">
        {children}
      </div>

    </div>
  )
}

export default ReportSection