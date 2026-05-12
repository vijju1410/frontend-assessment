import ReportHeader from '../components/ReportHeader'
import ReportSection from '../components/ReportSection'
import ReportTable from '../components/ReportTable'
import Footer from '../components/Footer'

import {
  contactDetails,
  designParameters,
  thermalMovement,
  dimensions,
  material,
  resultSummary
} from '../data/reportData'

function ReportPage() {
  return (
    <>

      {/* PAGE 1 */}

      <div className="page">

        <ReportHeader />

        <ReportSection title="Contact Details">
          <ReportTable rows={contactDetails} />
        </ReportSection>

        <ReportSection title="Design Parameters">
          <ReportTable rows={designParameters} />
        </ReportSection>

        <ReportSection title="Thermal Movement">
          <ReportTable rows={thermalMovement} />
        </ReportSection>

        <ReportSection title="Dimensions">
          <ReportTable rows={dimensions} />
        </ReportSection>

        <ReportSection title="Material">
          <ReportTable rows={material} />
        </ReportSection>

        <Footer page={1} />

      </div>

      {/* PAGE 2 */}

      <div className="page">

        <ReportHeader />

        <ReportSection title="Result / Summary">
          <ReportTable rows={resultSummary} />
        </ReportSection>

        <ReportSection title="Evaluation">
          <p>
            Bellows element is equal or stronger than weld ends/pipe ends against vacuum.
          </p>
        </ReportSection>

        <Footer page={2} />

      </div>

    </>
  )
}

export default ReportPage