import React, { useMemo } from 'react'
import { JarWrapper, JarContainer, JarBody, JarCork, Marble } from './GlassJar.styled'

const COLORS = [
  { color: '#ffb3ba', glow: 'rgba(255, 179, 186, 0.8)' },
  { color: '#bae1ff', glow: 'rgba(186, 225, 255, 0.8)' },
  { color: '#baffc9', glow: 'rgba(186, 255, 201, 0.8)' },
  { color: '#ffffba', glow: 'rgba(255, 255, 186, 0.8)' },
  { color: '#ffdfba', glow: 'rgba(255, 223, 186, 0.8)' },
]

const GlassJar = ({ count, year, month }) => {
  const marbles = useMemo(() => {
    const max = Math.min(count, 40)
    const result = []

    for (let i = 0; i < max; i++) {
      const row = Math.floor(i / 8)
      const col = i % 8
      const baseBottom = 10 + row * 15
      const baseLeft = 10 + col * 10
      const color = COLORS[i % COLORS.length]

      result.push({
        id: i,
        size: 18 + (i % 3) * 4,
        bottom: baseBottom + (Math.random() * 6 - 3),
        left: baseLeft + (Math.random() * 6 - 3),
        color: color.color,
        glow: color.glow,
        delay: Math.random() * 2,
      })
    }

    return result
  }, [count])

  return (
    <JarWrapper>
      <JarContainer>
        <JarCork />
        <JarBody>
          {marbles.map((m) => (
            <Marble key={m.id} {...m} />
          ))}
        </JarBody>
      </JarContainer>
    </JarWrapper>
  )
}

export default GlassJar