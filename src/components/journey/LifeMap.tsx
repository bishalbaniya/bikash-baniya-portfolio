'use client'

import React, { useEffect, useRef, useState } from 'react'

interface LifeNode {
  id: string
  label: string
  flag: string
  year?: string
  x: number
  y: number
}

const nodes: LifeNode[] = [
  { id: 'manahari', label: 'Manahari', flag: '🇳🇵', year: '2001–', x: 80, y: 40 },
  { id: 'school', label: 'School', flag: '📚', year: '2008–2016', x: 80, y: 95 },
  { id: 'see', label: 'SEE', flag: '✏️', year: '2016', x: 80, y: 150 },
  { id: 'plus2', label: '+2', flag: '🎓', year: '2016–2018', x: 80, y: 205 },
  { id: 'korea', label: 'South Korea', flag: '🇰🇷', year: '2019–', x: 80, y: 260 },
]

// SVG path connecting all nodes vertically — runs between node centers
// Start slightly below first node center and end slightly above last to stay within circles
const firstNode = nodes[0]
const lastNode = nodes[nodes.length - 1]
const innerPathD = [
  `M ${firstNode.x} ${firstNode.y + 6}`,
  ...nodes.slice(1, -1).map((n) => `L ${n.x} ${n.y}`),
  `L ${lastNode.x} ${lastNode.y - 6}`,
].join(' ')

export function LifeMap() {
  const pathRef = useRef<SVGPathElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [animated, setAnimated] = useState(false)
  const [pathLength, setPathLength] = useState(0)
  const [activeNode, setActiveNode] = useState('manahari')

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true)
          // Sequence through nodes
          nodes.forEach((node, i) => {
            setTimeout(() => setActiveNode(node.id), i * 400)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      aria-label="Life path map from Manahari to South Korea"
      className="relative w-full max-w-xs mx-auto select-none"
    >
      <svg
        viewBox="0 0 160 300"
        width="160"
        height="300"
        aria-hidden="true"
        className="block mx-auto"
      >
        {/* Background track */}
        <path
          d={innerPathD}
          fill="none"
          stroke="rgba(139,115,85,0.15)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated fill path */}
        {pathLength > 0 && (
          <path
            d={innerPathD}
            fill="none"
            stroke="rgba(139,115,85,0.65)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={pathLength}
            strokeDashoffset={animated ? 0 : pathLength}
            style={{
              transition: animated
                ? `stroke-dashoffset ${nodes.length * 0.4 + 0.2}s cubic-bezier(0.4,0,0.2,1)`
                : 'none',
            }}
          />
        )}

        {/* Invisible path for length measurement */}
        {!pathLength && (
          <path
            ref={pathRef}
            d={innerPathD}
            fill="none"
            stroke="transparent"
            strokeWidth="1.5"
          />
        )}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isActive = activeNode === node.id
          const delay = i * 0.35

          return (
            <g key={node.id}>
              {/* Outer glow ring on active */}
              {isActive && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={10}
                  fill="rgba(139,115,85,0.12)"
                  style={{
                    transition: `all 0.4s ease-out ${delay}s`,
                    opacity: animated ? 1 : 0,
                  }}
                />
              )}

              {/* Dot */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 5 : 3.5}
                fill={isActive ? 'rgb(139,115,85)' : 'rgba(139,115,85,0.4)'}
                style={{
                  transition: `all 0.4s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`,
                  opacity: animated ? 1 : 0,
                  transform: animated ? 'scale(1)' : 'scale(0)',
                  transformOrigin: `${node.x}px ${node.y}px`,
                }}
              />

              {/* Label */}
              <text
                x={node.x + 15}
                y={node.y + 1}
                dominantBaseline="middle"
                fill="rgba(50,42,34,0.75)"
                fontSize="10"
                fontFamily="var(--font-display, Georgia, serif)"
                style={{
                  transition: `opacity 0.5s ease ${delay + 0.1}s`,
                  opacity: animated ? 1 : 0,
                }}
              >
                {node.flag} {node.label}
              </text>

              {/* Year */}
              {node.year && (
                <text
                  x={node.x + 15}
                  y={node.y + 12}
                  dominantBaseline="middle"
                  fill="rgba(100,107,115,0.6)"
                  fontSize="7.5"
                  fontFamily="system-ui, sans-serif"
                  style={{
                    transition: `opacity 0.5s ease ${delay + 0.2}s`,
                    opacity: animated ? 1 : 0,
                  }}
                >
                  {node.year}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
