function ReportTable({ rows }) {
  return (
    <table className="report-table">

      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>

            <td className="label-cell">
              {row.label}
            </td>

            <td className="value-cell">
              {row.value}
            </td>

          </tr>
        ))}
      </tbody>

    </table>
  )
}

export default ReportTable