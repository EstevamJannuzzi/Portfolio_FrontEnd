import React, { useId, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const defaultColors = [
    'var(--color-light-blue)',
    'var(--color-purple)',
    'var(--color-dark-red)',
    'var(--color-green)',
    'var(--color-yellow)',
]

const Charts = ({ title = 'Gráfico de rosca', data = [], size = 108 }) => {
    const chartId = useId()
    const chartRef = useRef(null)
    const isInView = useInView(chartRef, { once: true })
    const chartData = data.map((item, index) => ({
        ...item,
        value: Number.isFinite(item.value) ? Math.min(Math.max(item.value, 0), 100) : 0,
        color: item.color || defaultColors[index % defaultColors.length],
    }))
    const groups = chartData.reduce((result, item) => {
        const category = item.category || 'Conhecimentos'
        result[category] ??= []
        result[category].push(item)
        return result
    }, {})

    return (
        <div
            ref={chartRef}
            className="flex w-90 flex-col gap-6 rounded-lg border-l-12 border-light-blue bg-blue/35 px-6 py-8 text-left text-light-gray sm:w-164 lg:w-180 xl:w-190"
        >
            <header className="flex flex-col items-center gap-3 text-center">
                <h2 className="text-[24px] font-bold font-family leading-tight text-white sm:text-[28px] lg:text-[32px] xl:text-[36px]">
                    {title}
                </h2>
                <div
                    aria-hidden="true"
                    className="h-1 w-40 sm:w-46 lg:w-50 xl:w-58 rounded-full bg-linear-to-r from-purple via-light-blue to-green"
                />
            </header>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(groups).map(([category, items]) => (
                    <section key={`${chartId}-${category}`} className="flex min-w-0 flex-col gap-3">
                        <h4 className="font-family text-base font-semibold">{category}</h4>
                        <div className="grid grid-cols-1 gap-3">
                            {items.map((item, index) => {
                                return (
                                    <div
                                        key={`${category}-${item.label}-${index}`}
                                        className="flex flex-col items-start gap-2"
                                    >
                                        <div
                                            className="grid w-full items-center gap-2"
                                            style={{
                                                gridTemplateColumns: '6.4rem minmax(0, 1fr) 2.5rem',
                                            }}
                                        >
                                            <span className="w-28 shrink-0 text-left font-text text-sm">
                                                {item.label}
                                            </span>
                                            <div
                                                className="h-1 w-full min-w-0 overflow-hidden rounded-full bg-current/15"
                                                role="img"
                                                aria-label={`${item.label}: ${item.value}%`}
                                            >
                                                <motion.div
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: isInView ? `${item.value}%` : 0 }}
                                                    transition={{
                                                        duration: 1.2,
                                                        delay: index * 0.06,
                                                        ease: 'easeOut',
                                                    }}
                                                />
                                            </div>
                                            <span
                                                aria-hidden="true"
                                                className="min-w-10 text-left font-text text-[10px] font-bold"
                                            >
                                                {item.value}%
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}

export default Charts
