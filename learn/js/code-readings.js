// SPDX-License-Identifier: MPL-2.0
// Article references and illustrations shared by the static reader and its controls.
export const versions = ['dinero191', 'dinero200', 'dintero1119']
export const readings = {
  dinero191: {
    tag: 'S1', project: 'Dinero.js', version: '1.9.1', kind: 'JavaScript · v1', art: 1,
    rule: 'First in order', method: 'Dinero.allocate',
    note: 'Hand the remaining cent to the first recipient with a positive weight.',
    url: 'https://www.npmjs.com/package/dinero.js/v/1.9.1'
  },
  moneyphpDocs: {
    tag: 'S2', project: 'MoneyPHP', version: 'Docs', kind: 'PHP · Allocation', art: 2,
    rule: 'Largest fraction', method: 'Money::allocate',
    note: 'Give the remaining cent to the seller who lost the largest fraction when rounding down.',
    url: 'https://www.moneyphp.org/en/stable/features/allocation.html'
  },
  dinero200: {
    tag: 'S3', project: 'Dinero.js', version: '2.0.0', kind: 'JavaScript · v2', art: 3,
    rule: 'Largest weight', method: 'allocate',
    note: 'Give the remaining cent to the seller with the larger weight in these unequal pairs.',
    url: 'https://www.npmjs.com/package/dinero.js/v/2.0.0'
  },
  dintero1119: {
    tag: 'S4', project: 'Dintero', version: '1.1.19', kind: '@dintero/money · JavaScript', art: 7,
    rule: 'Round each share', method: 'Money.distributeBy',
    note: 'Round each share to the nearest cent, then reconcile any difference in order.',
    url: 'https://www.npmjs.com/package/@dintero/money/v/1.1.19'
  }
}
export const ids = Object.keys(readings)
export const name = id => readings[id].project + ' ' + readings[id].version
export const basis = id => id === 'moneyphpDocs' ? 'Documentation model' : 'Package check'
export const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`

export const figures = [
  ['conformance/sellers', 'Two sellers, one payout', 'Two sellers at a market stall'],
  ['article-index/envelopes', 'First in order', 'A hand dropping a coin into the first envelope'],
  ['specifications/coin', 'Largest fraction', 'A coin under a magnifying glass'],
  ['about/balance', 'Largest weight', 'A balance weighing two shares'],
  ['articles/cent', 'One cent to place', 'A hand placing a coin on a stack'],
  ['conformance/receipt', 'Read the line items', 'A reader checking a long receipt'],
  ['article-index/investigate', 'Two readings, one project', 'A magnifying glass over two records'],
  ['agentic/calculator', 'Round and reconcile', 'A calculator and stacks of coins'],
  ['architecture/sellers', 'Three equal claims', 'Three hands pointing to different piles of coins'],
  ['search/compare', 'Look beyond the total', 'Two hands comparing ledger entries'],
  ['network/purses', 'What if we add one cent?', 'Three purses of different sizes'],
  ['agentic/exchange', 'What if B comes first?', 'Two hands exchanging a payment']
]

export function image(index, eager = false, large = false) {
  const [path, , alt] = figures[index]
  const src = 'img/' + path
  const variants = [4,9].includes(index) ? '' :
    ` srcset="${src}-384.webp 384w, ${src}.webp 768w" sizes="${large ? '90vw' : index === 0 || index === 5 ? '(max-width: 780px) 90vw, 600px' : '360px'}"`
  return `<img src="${src}.webp"${variants} width="${index === 9 ? 660 : 768}" height="${index === 9 ? 440 : index === 2 ? 474 : 512}" alt="${alt}" decoding="async"${eager ? '' : ' loading="lazy"'} />`
}

export function plate(index, eager = false) {
  return `<button class="plate" data-art="${index}" aria-label="Illustrated note · ${figures[index][1]}">${image(index,eager)}
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M16 16l6 6"/></svg></button>`
}
