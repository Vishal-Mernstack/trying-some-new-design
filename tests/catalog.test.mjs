import assert from 'node:assert/strict'
import test from 'node:test'
import {programs, resources, events, faqs} from '../src/data/catalog.ts'
import {resolvePath, aliases} from '../src/utils/route.ts'
test('programs have unique slugs and complete curriculum',()=>{
 assert.equal(programs.length,3)
 assert.equal(new Set(programs.map(p=>p.slug)).size,programs.length)
 for(const p of programs){assert.ok(p.title&&p.description&&p.modules.length&&p.outcomes.length&&p.project)}
})
test('resources and events have unique slugs',()=>{
 for(const entries of [resources,events]) assert.equal(new Set(entries.map(p=>p.slug)).size,entries.length)
 assert.ok(faqs.length>0)
})
test('legacy paths resolve to implemented routes',()=>{
 const valid=new Set(['/','/events','/about','/contact','/community','/business','/privacy','/terms','/refunds','/resources',...programs.map(p=>'/programs/'+p.slug),...resources.map(r=>'/resources/'+r.slug)])
 for(const [from,to] of Object.entries(aliases)){assert.equal(resolvePath(from),to);assert.ok(valid.has(to))}
 assert.equal(resolvePath('/resources/'),'/resources')
 assert.equal(resolvePath('/unknown'),'/unknown')
})
