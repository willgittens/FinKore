// SPDX-License-Identifier: MPL-2.0
// Local illustrations for the Code Evidence reader only. No Core behavior or live package execution.
import {basis, readings, versions} from './code-readings.js'
import {observed} from './code-samples.js'

export const ratios = observed.counts.map(({x,y})=>[x,y])
export const sellers = ['A','B','C']
export const initial = () => ({cents:1000, weights:ratios[0], first:'A'})
export const originalPair = () => ['dinero191','dintero1119']
export const releases = versions.slice(0,2)
export const trials = [5,7,8,1000,1001]
export const parseAmount = text => /^\d+$/.test(text) && +text >= 1 && +text <= 10000 ? +text : null
export const euro = n => `€${Math.floor(n/100)}.${String(n%100).padStart(2,'0')}`
export const order = first => first === 'A' ? 'A → B' : 'B → A'
export const parameters = input => input.cents === null ? 'Enter a total from 1 to 10,000 cents.' :
  `${euro(input.cents)} · Weights A : B = ${input.weights.join(' : ')} · ${order(input.first)}`

export function split({cents,weights,first}) {
  if (cents === null) return null
  const divisor = weights[0]+weights[1]
  const parts = weights.map(weight=>cents*weight)
  const base = parts.map(n=>Math.floor(n/divisor))
  const lost = parts.map(n=>n%divisor)
  const remaining = cents-base[0]-base[1]
  const start = first === 'A' ? 0 : 1
  const assign = index => base.map((value,i)=>value+(i === index ? remaining : 0))
  const rounded = base.map((value,i)=>value+Number(2*lost[i] >= divisor))
  rounded[start] += cents-rounded[0]-rounded[1]
  const values = {
    dinero191: assign(start),
    dinero200: assign(weights[0]>weights[1] ? 0 : 1),
    dintero1119: rounded,
    moneyphpDocs: assign(lost[0]>lost[1] ? 0 : 1)
  }
  return {divisor,base,lost,remaining,values}
}

export function trialRecord(cents) {
  const {values} = observed.diff3.find(row=>row.amount === cents)
  return Object.fromEntries(versions.map((id,i)=>[id,values[i]]))
}

export const recipient = (result,id) => result.values[id].findIndex((value,i)=>value>result.base[i])
export const differs = ({values},[left,right]) => values[left][0] !== values[right][0]

export function findNext(input,pair) {
  const current = differs(split(input),pair)
  for (let offset=1; offset<10000; offset++) {
    const cents = (input.cents+offset-1)%10000+1
    if (differs(split({...input,cents}),pair) !== current) return cents
  }
  return null
}

export function csv(input,rows) {
  const result = split(input)
  if (!result) return null
  return ['source,version,basis,EUR_cents,weight_A,weight_B,first_seller,A_cents,B_cents',
    ...rows.map(id=>[readings[id].project,readings[id].version,basis(id),input.cents,
      ...input.weights,input.first,...result.values[id]].join(','))].join('\r\n')
}

export function download(filename,text,type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}))
  a.download = filename
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
