'use client'
import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

export interface BarDatum {
  label: string
  value: number
  maxValue: number
  color: string
  valueLabel?: string
}

interface Props {
  data: BarDatum[]
  height?: number
  labelWidth?: number
}

export default function BarChartD3({ data, height = 220, labelWidth = 160 }: Props) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const container = ref.current.parentElement
    const width = container?.clientWidth ?? 500
    const rowH = height / data.length
    const barH = 8
    const trackW = width - labelWidth - 60 // 60 for value label
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()
    svg.attr('width', width).attr('height', height)

    const g = svg.append('g')

    data.forEach((d, i) => {
      const y = i * rowH + rowH / 2
      const pct = d.value / d.maxValue

      // label
      g.append('text')
        .attr('x', labelWidth - 8)
        .attr('y', y + 4)
        .attr('text-anchor', 'end')
        .style('font-size', '12px')
        .style('font-weight', '600')
        .style('fill', 'var(--dk)')
        .style('font-family', 'PP, sans-serif')
        .text(d.label)

      // track
      g.append('rect')
        .attr('x', labelWidth)
        .attr('y', y - barH / 2)
        .attr('width', trackW)
        .attr('height', barH)
        .attr('rx', 4)
        .attr('fill', 'var(--bd)')

      // fill with animation
      g.append('rect')
        .attr('x', labelWidth)
        .attr('y', y - barH / 2)
        .attr('width', 0)
        .attr('height', barH)
        .attr('rx', 4)
        .attr('fill', d.color)
        .transition()
        .duration(900)
        .ease(d3.easeCubicOut)
        .attr('width', trackW * pct)

      // value label
      g.append('text')
        .attr('x', labelWidth + trackW + 8)
        .attr('y', y + 4)
        .style('font-size', '12px')
        .style('font-weight', '700')
        .style('fill', d.color)
        .style('font-family', 'PP, sans-serif')
        .text(d.valueLabel ?? d.value.toLocaleString())
    })
  }, [data, height, labelWidth])

  return (
    <div style={{ width: '100%' }}>
      <svg ref={ref} style={{ display: 'block', overflow: 'visible' }} />
    </div>
  )
}
