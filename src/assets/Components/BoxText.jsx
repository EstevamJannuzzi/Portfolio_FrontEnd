import React from 'react'
import MaskReveal from './MaskReveal.jsx'

const BoxText = ({ text, width, distance, margin, size, position = 'left' }) => {
  const isRight = position === 'right'
  const borderSide = isRight
    ? ''
    : 'border-l-12 border-light-blue'
  const background = isRight
    ? ''
    : 'bg-blue/35 rounded-lg p-4'

  return (
    <div className="flex w-full justify-center lg:block lg:w-fit">
      <div
        className={`font-text ${size} text-light-gray
          ${background} ${width} ${distance} ${margin}
          ${borderSide}`}
      >
        <MaskReveal>
          {text}
        </MaskReveal>
      </div>
    </div>
  )
}

export default BoxText
