// Fine engraved lines for the backdrop. One rasterized background, no frame loop.
export function engraving() {
  const lines = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    return `<path d="M-40 ${30 + 300 * t} C190 ${-70 + 510 * t} 315 ${370 - 140 * t} 612 ${295 + 55 * t} S975 ${-190 + 660 * t} 1490 ${120 - 170 * t}"/>`
  }).join('')
  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="450" viewBox="0 0 1440 450" preserveAspectRatio="none"><g fill="none" stroke="#ecc895" stroke-width=".65">${lines}</g></svg>`
  return 'url("data:image/svg+xml,' + encodeURIComponent(image) + '")'
}
