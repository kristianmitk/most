// Run with node practice.test.cjs. No browser or packages required.
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const context = vm.createContext({
  assert, console, state: {}, shuffled: items => [...items].reverse(),
  save() {}, icon: () => '', audio: () => ''
})
for (const name of ['data', 'extra', 'practice', 'challenges']) {
  vm.runInContext(fs.readFileSync(__dirname + '/' + name + '.js','utf8'),context,{filename:name})
}
vm.runInContext(`
for(let mode=3;mode<modes.length;mode++){
 const pool=challengePool(mode)
 const visited=new Set()
 while(visited.size<pool.length){
  begin(mode)
  assert(round.queue.length>0)
  for(const row of round.queue){
   const id=practiceId(mode,row)
   assert(!visited.has(id),id)
   visited.add(id)
   assert.equal(round.row,row)
   assert.equal(new Set(round.options).size,round.options.length)
   assert(round.options.length>=2)
   assert(!solution(mode,row).includes('___'))
   assert(!practice().includes('undefined'))
   drill({option:0})
   assert.equal(round.ok,false)
   assert(!practice().includes('undefined'))
   drill({drill:'next'})
  }
  drill({drill:'retry'})
  for(const row of round.queue){
   drill({option:round.options.indexOf(row[1])})
   assert.equal(round.ok,true)
   assert(!practice().includes('undefined'))
   drill({drill:'next'})
  }
  assert.equal(round.errors.length,0)
 }
 begin(mode)
 assert.equal(round.queue.length,10)
 console.log(modes[mode][0],visited.size)
}
`,context)
