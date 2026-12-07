import React from 'react'
import MaskReveal from './MaskReveal.jsx'

const Title = ({ text, size, color='text-light-blue' }) => {
    return (
        <MaskReveal direction="bottom">
            <h1 className={`text-4xl font-bold ${color} ${size}`}>
                {text}
            </h1>
        </MaskReveal>
    )
}

export default Title
