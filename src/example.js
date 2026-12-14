// A tiny attention head and output projection, independent of any service.
// The last query gives the middle token twice the unnormalized weight.
export const rows=[[4,0],[0,2],[0,4]]
export const attention=[.25,.5,.25]
export const weighted=rows.map((row,i)=>row.map(n=>n*attention[i]))
export const context=rows[0].map((_,j)=>weighted.reduce((sum,row)=>sum+row[j],0))
export const weights=[[0,0],[0,0],[0,0],[Math.log(5)-.8,.4]]
export const scores=weights.map(row=>row.reduce((sum,w,i)=>sum+w*context[i],0))
const counts=scores.map(Math.exp)
const total=counts.reduce((a,b)=>a+b)
export const probabilities=counts.map(n=>n/total)
export const tickets=counts.flatMap((n,i)=>Array(Math.round(n)).fill(i))
export const draw=Math.floor(.625*tickets.length)
