// Synthetic snapshots only. The dates, deadlines and evidence rules belong to this example.
export function snapshot(retest=false){
  return {
    date:retest?'2026-12-08':'2026-12-01',
    expected:['B01','B02','B03','B04','B05','B06','B07'],
    receipts:['B01','B02','B03','B04','B05','B06','B06',...(retest?['B07']:[])],
    departures:['E14','E27','E32'],
    accounts:['E14','E27','E32','E43'].flatMap(id=>['Directory','Support'].map(app=>({
      id,app,active:id==='E43'||(!retest&&id==='E27'&&app==='Support')
    }))),
    vendors:[{id:'V01',scope:true,review:'2027-03-01'},{id:'V02',scope:false,review:'2027-02-01'},{id:'V03',scope:true,review:'2026-11-28',...(retest?{review:'2027-05-01'}:{})}],
    requests:[{id:'R11',due:'2026-11-30',verified:true,delivered:true},{id:'R12',due:'2026-12-09',verified:true,delivered:retest},{id:'R13',due:'2026-12-10',verified:false,delivered:false}],
    exceptions:[{id:'X9',due:'2026-11-29',ticket:'Closed',proof:retest?'RESTORE-9':null,reviewed:retest}],
    policy:{id:'POL-07',approved:true,until:'2027-01-01'}
  }
}
export function assess(s){
  const tasks=[]
  function issue(area,ref,owner,reason){tasks.push({area,ref,owner,reason})}
  const ids=new Set(s.receipts)
  for(const job of s.expected)if(!ids.has(job))issue('Evidence',job,'Platform','No matching receipt')
  for(const a of s.accounts)if(s.departures.includes(a.id)&&a.active)issue('Access',a.id,'IT operations',a.app+' account still active')
  for(const v of s.vendors)if(!v.scope||v.review<s.date)issue('Supplier',v.id,'Procurement',!v.scope?'Product outside assurance scope':'Review overdue')
  for(const q of s.requests)if(!q.delivered||!q.verified){
    const days=(Date.parse(q.due)-Date.parse(s.date))/86400000
    issue('Privacy',q.id,'DPO',(!q.verified?'Verify identity before release':'Delivery outstanding')+' / '+(days<0?'overdue':days+' days left'))
  }
  for(const x of s.exceptions)if(x.ticket!=='Closed'||!x.proof||!x.reviewed)issue('Oversight',x.id,'Continuity lead','Closure lacks reviewed restore evidence')
  const hold=!s.policy.approved||s.policy.until<s.date||tasks.some(t=>t.area==='Access')
  const answer=hold?'Hold. Verify policy approval and resolve any active leaver accounts before drafting.':'POL-07 requires access removal at departure. At retest, none of the three sampled leavers retained access in the two reviewed systems. One support account required correction. Timing compliance across all systems remains unverified.'
  if(hold)issue('Questionnaire',s.policy.id,'GRC lead','Policy or access evidence needs review')
  return {date:s.date,tasks,answer,hold,duplicates:s.receipts.length-ids.size,matched:s.expected.filter(x=>ids.has(x)).length}
}
