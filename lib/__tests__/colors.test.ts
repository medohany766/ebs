import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from '../colors'

describe('Color constants', () => {
  it('should export PRIMARY_DARK_BLUE', () => {
    expect(PRIMARY_DARK_BLUE).toBe('#202b60')
  })

  it('should export BEIGE_BACKGROUND', () => {
    expect(BEIGE_BACKGROUND).toBe('#f4f2dc')
  })

  it('should export GREEN_ACCENT', () => {
    expect(GREEN_ACCENT).toBe('#4d7134')
  })

  it('should have valid hex color format', () => {
    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
    expect(PRIMARY_DARK_BLUE).toMatch(hexColorRegex)
    expect(BEIGE_BACKGROUND).toMatch(hexColorRegex)
    expect(GREEN_ACCENT).toMatch(hexColorRegex)
  })
})

