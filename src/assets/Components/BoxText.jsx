import React from 'react'
import MaskReveal from './MaskReveal.jsx'

const BoxText = ({ text, width, distance, margin, size, position = 'left' }) => {
  // Define se a borda fica à esquerda ou à direita
  const borderSide = position === 'right' 
    ? 'border-r-12' 
    : 'border-l-12'

  return (
    <div className="flex w-full justify-center lg:block lg:w-fit">
      <MaskReveal className={`w-full lg:w-fit ${width}`}>
        <div
          className={`font-text ${size} text-light-gray
          bg-primary/35 rounded-lg p-4 ${width} ${distance} ${margin} 
          ${borderSide} border-light-blue`}
        >
          {text}
        </div>
      </MaskReveal>
    </div>
  )
}

export default BoxText
