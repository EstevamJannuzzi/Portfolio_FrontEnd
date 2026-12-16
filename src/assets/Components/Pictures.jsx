import React from "react"

const Pictures = ({
  src,
  alt = 'Imagem',
  width = 'w-[320px] sm:w-[640px] lg:w-[750px] xl:w-[390px]',
  height,
  margin,
  distance,
  special,
  effect = false
}) => {
  if (effect) {
    return (
      <div className={`relative isolate ${width} ${height} ${margin} ${distance}`}>
        <img
          src={src}
          alt={alt}
          className={`relative z-10 block h-auto w-full drop-shadow-[0_14px_12px_rgba(0,0,0,0.75)] ${special}`}
        />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-[12px] ${width} ${height} ${margin} ${distance} ${special}`}
    />
  )
}

export default Pictures
