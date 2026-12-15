import {snapshot,assess} from './trustops.mjs'
import assert from 'node:assert/strict'
const first=assess(snapshot()), last=assess(snapshot(true))
assert.deepEqual(first.tasks.map(x=>x.ref),['B07','E27','V02','V03','R12','R13','X9','POL-07'])
assert.deepEqual(last.tasks.map(x=>x.ref),['V02','R13'])
assert.equal(first.matched,6)
assert.equal(first.duplicates,1)
assert.equal(last.matched,7)
assert.equal(first.hold,true)
assert.equal(last.hold,false)
assert.match(last.tasks[1].reason,/2 days left/)
let s=snapshot(true)
s.policy.approved=false
assert.equal(assess(s).hold,true)
s=snapshot(true)
s.exceptions[0].reviewed=false
assert.ok(assess(s).tasks.some(x=>x.ref==='X9'))
s=snapshot(true)
s.receipts.push('B07')
assert.equal(assess(s).matched,7)
s=snapshot(true)
s.requests[2].delivered=true
assert.ok(assess(s).tasks.some(x=>x.ref==='R13'))
console.log('12 assertions passed',first.tasks.length,last.tasks.length)
