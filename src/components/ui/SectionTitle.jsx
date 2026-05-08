import { SYMBOLS } from '../../utils/constants'

function SectionTitle({ eyebrow, subtitle, title }) {
  return (
    <header className="section-title fade-up">
      <div className="section-kicker">
        {SYMBOLS.sparkle} {eyebrow} {SYMBOLS.sparkle}
      </div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  )
}

export default SectionTitle
