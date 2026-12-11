import React from 'react'
import MaskReveal from './MaskReveal.jsx'

const Title = ({
    text,
    size,
    color='text-white',
    font='font-family',
    fontWeight='font-bold'
}) => {
    return (
        <MaskReveal direction="bottom">
            <h1 className={`text-4xl ${fontWeight} ${color} ${size} ${font}`}>
                {text}
            </h1>
        </MaskReveal>
    )
}

export default Title
