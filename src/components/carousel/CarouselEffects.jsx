import AnimatedParticles from '../ui/AnimatedParticles'
import BackgroundOrbs from '../ui/BackgroundOrbs'

function CarouselEffects({ activeColor, meshRotate, meshX, particleShift }) {
  return (
    <>
      <div className="garden-depth-field" aria-hidden="true">
        <div className="sunset-horizon" />
        <div className="cinematic-panel panel-left" />
        <div className="cinematic-panel panel-right" />
        <div className="polygon-veil veil-one" />
        <div className="polygon-veil veil-two" />
        <div className="garden-silhouette silhouette-left" />
        <div className="garden-silhouette silhouette-right" />
      </div>
      <div className="cinematic-rays" aria-hidden="true" />
      <div className="ambient-fog" aria-hidden="true" />
      <div className="mist-layer mist-back" aria-hidden="true" />
      <div className="mist-layer mist-front" aria-hidden="true" />
      <BackgroundOrbs
        activeColor={activeColor}
        meshRotate={meshRotate}
        meshX={meshX}
      />
      <AnimatedParticles particleShift={particleShift} />
    </>
  )
}

export default CarouselEffects
