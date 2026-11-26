// SPDX-License-Identifier: MPL-2.0
/**
 * Renders local, dimension-labelled image slots for Learn presentation templates.
 * This developer tool reads fixed presentation metadata without changing it,
 * writes nothing and does not define or execute financial behavior.
 */
const slots = {
  hero: { width: 600, height: 480 },
  card: { width: 480, height: 360 },
  wide: { width: 640, height: 360 }
}

export function renderLearnPlaceholder(shape = 'hero') {
  const slot = slots[shape]
  if (!slot) throw new Error('Unknown Learn image placeholder shape')
  return `<img class="image-placeholder image-placeholder-${shape}" src="img/placeholders/${slot.width}x${slot.height}.svg" width="${slot.width}" height="${slot.height}" alt="" aria-hidden="true" decoding="async"${shape === 'hero' ? '' : ' loading="lazy"'} />`
}
