'use client'
import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

interface Props {
  percentage: number
  color: string
  label: string
  sublabel: string
  size?: number
  strokeWidth?: number
}

export default function DonutChartD3({ percentage, color, label, sublabel, size = 180, strokeWidth = 12 }: Props) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    const r = (size / 2) - strokeWidth
    const circ = 2 * Math.PI * r
    const filled = (percentage / 100) * circ

    const g = svg.append('g').attr('transform', `translate(${size / 2},${size / 2})`)

    // background ring
    g.append('circle')
      .attr('r', r)
      .attr('fill', 'none')
      .attr('stroke', 'var(--bd)')
      .attr('stroke-width', strokeWidth)

    // foreground arc with animation
    const arc = g.append('circle')
      .attr('r', r)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', strokeWidth)
      .attr('stroke-linecap', 'round')
      .attr('transform', 'rotate(-90)')
      .attr('stroke-dasharray', `0 ${circ}`)

    arc.transition().duration(900).ease(d3.easeCubicOut)
      .attr('stroke-dasharray', `${filled} ${circ}`)

    // center label
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.15em')
      .style('font-family', 'PP, sans-serif')
      .style('font-weight', '900')
      .style('font-size', `${size * 0.18}px`)
      .style('fill', color)
      .text(label)

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.4em')
      .style('font-size', `${size * 0.07}px`)
      .style('font-weight', '600')
      .style('letter-spacing', '1px')
      .style('text-transform', 'uppercase')
      .style('fill', 'var(--gr)')
      .text(sublabel)
  }, [percentage, color, label, sublabel, size, strokeWidth])

  return <svg ref={ref} width={size} height={size} />
}
