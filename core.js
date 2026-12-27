(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LedgerCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const reasons = ['Over-prep', 'Spoilage', 'Plate waste', 'Trim', 'Other'];
  const preferredCurrencies = ['USD','GBP','CAD','AUD','JPY','AED','KRW','BDT'];
  const currencies = [...new Set([...preferredCurrencies,...(Intl.supportedValuesOf ? Intl.supportedValuesOf('currency') : [])])];
  const kgPerUnit = unit => unit==='lb' ? 0.45359237 : 1;
  function localeCurrency(locale) {
    const region=typeof locale==='string'?locale.match(/^[a-z]{2,3}(?:-[a-z]{4})?-([a-z]{2})(?:-|$)/i)?.[1]?.toUpperCase():'';
    return ({US:'USD',GB:'GBP',CA:'CAD',AU:'AUD',JP:'JPY',AE:'AED',KR:'KRW',BD:'BDT'})[region] || null;
  }
  function focus(entries) {
    const s=summarize(entries);
    if (!s.weight) return null;
    const reason=reasons.reduce((best,r)=>s.byReason[r]>s.byReason[best]?r:best,reasons[0]);
    return {reason,weight:s.byReason[reason],share:s.byReason[reason]/s.weight};
  }
  function dateKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }
  function daysAgo(n, now = new Date()) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - n);
    return dateKey(d);
  }
  function valid(entry, now = new Date()) {
    if (!entry || typeof entry.item !== 'string' || !entry.item.trim() || entry.item.length > 80 || !reasons.includes(entry.reason)) return false;
    if (typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || entry.date > dateKey(now)) return false;
    const d = new Date(entry.date + 'T12:00:00');
    return !Number.isNaN(d.getTime()) && dateKey(d) === entry.date && Number.isFinite(entry.weight) && entry.weight >= .001 && entry.weight <= 100000 && Number.isFinite(entry.unitCost) && entry.unitCost >= 0 && entry.unitCost <= 100000;
  }
  function inPeriod(entries, period, now = new Date()) {
    if (period === 'all') return entries.slice();
    const start = daysAgo(Number(period) - 1, now), end = dateKey(now);
    return entries.filter(e => e.date >= start && e.date <= end);
  }
  function summarize(entries) {
    const byReason = Object.fromEntries(reasons.map(r => [r, 0]));
    let weight = 0, cost = 0;
    for (const e of entries) { weight += e.weight; cost += e.weight * e.unitCost; byReason[e.reason] += e.weight; }
    return {weight, cost, count: entries.length, byReason};
  }
  function sample(now = new Date(), currency = 'USD') {
    const sampleCosts={
      USD:[2.1,3.4,2.8,1.2,3.7,4.5,2.1,3.2,3.7,2.5],
      GBP:[1.7,2.8,2.3,1,3,3.6,1.7,2.6,3,2],
      CAD:[2.9,4.6,3.8,1.6,5,6.1,2.9,4.3,5,3.4],
      AUD:[3.2,5.1,4.2,1.8,5.5,6.7,3.2,4.8,5.5,3.7],
      JPY:[310,500,410,175,540,660,310,470,540,365],
      AED:[8,12,10,4,14,17,8,12,14,9],
      KRW:[2900,4600,3800,1600,5000,6100,2900,4300,5000,3400],
      BDT:[250,410,340,145,450,540,250,385,450,300]
    };
    return [
      ['Cooked rice', 'Over-prep', 2.4, 2.1], ['Tomatoes', 'Spoilage', 1.8, 3.4],
      ['Pasta', 'Plate waste', 2.2, 2.8], ['Vegetable peel', 'Trim', 1.3, 1.2],
      ['Soup', 'Over-prep', 3.1, 3.7], ['Lettuce', 'Spoilage', 1.6, 4.5],
      ['Cooked rice', 'Over-prep', 2.0, 2.1], ['Salad', 'Plate waste', 1.4, 3.2],
      ['Soup', 'Over-prep', 1.5, 3.7], ['Bread', 'Over-prep', 1.1, 2.5]
    ].map(([item,reason,weight,unitCost], i) => ({id:'sample-'+i, date:daysAgo(Math.floor(i * 7 / 10), now), item,reason,weight,unitCost:sampleCosts[currency]?.[i] ?? unitCost}));
  }
  function csv(entries, currency = 'USD') {
    if (!currencies.includes(currency)) throw new Error('Unsupported currency.');
    const cell = v => { let s = String(v); if (/^[=+@\-\t\r']/.test(s)) s = "'" + s; return '"' + s.replace(/"/g,'""') + '"'; };
    const rows = [['Date','Item','Reason','Weight (kg)',`Cost per kg (${currency})`,`Estimated cost (${currency})`], ...entries.map(e => [e.date,e.item,e.reason,e.weight,e.unitCost,(e.weight*e.unitCost).toFixed(2)])];
    return rows.map(r => r.map(cell).join(',')).join('\r\n');
  }
  function compare(baseKg, baseMeals, testKg, testMeals) {
    if (![baseKg,baseMeals,testKg,testMeals].every(Number.isFinite) || baseKg < 0 || testKg < 0 || baseMeals < 1 || testMeals < 1 || !Number.isInteger(baseMeals) || !Number.isInteger(testMeals)) return null;
    const baseline = baseKg / baseMeals * 100, test = testKg / testMeals * 100;
    return {baseline,test,change:baseline === 0 ? null : (baseline-test)/baseline*100};
  }
  function parseCsv(text) {
    const rows = []; let row = [], field = '', quoted = false, closed = false;
    const s = text.replace(/^\uFEFF/,'');
    for (let i=0;i<s.length;i++) {
      const ch=s[i];
      if (quoted) {
        if (ch === '"' && s[i+1] === '"') { field+='"'; i++; }
        else if (ch === '"') { quoted=false; closed=true; }
        else field+=ch;
      } else if (ch === '"' && !field && !closed) quoted=true;
      else if (ch === ',') { row.push(field); field=''; closed=false; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && s[i+1] === '\n') i++;
        row.push(field); if (row.some(v=>v !== '')) rows.push(row);
        row=[]; field=''; closed=false;
      } else {
        if (closed || ch === '"') throw new Error('Malformed CSV.');
        field+=ch;
      }
    }
    if (quoted) throw new Error('Unclosed CSV field.');
    row.push(field); if (row.some(v=>v !== '')) rows.push(row);
    return rows;
  }
  function importCsv(text, now = new Date(), currency = 'USD') {
    if (!currencies.includes(currency)) throw new Error('Unsupported currency.');
    const rows = parseCsv(text), headers = ['Date','Item','Reason','Weight (kg)',`Cost per kg (${currency})`];
    if (rows.length && currencies.some(c=>'Cost per kg ('+c+')'===rows[0][4]) && rows[0][4] !== headers[4]) throw new Error('This CSV uses a different currency. Switch to the matching log first.');
    if (!rows.length || !headers.every((h,i)=>rows[0][i] === h)) throw new Error('Use a Stovewell CSV export.');
    if (rows.length < 2 || rows.length > 10001) throw new Error('The CSV must contain 1 to 10,000 entries.');
    return rows.slice(1).map((r,i) => {
      if (r.length < 5 || !r[3].trim() || !r[4].trim()) throw new Error('Invalid entry at row '+(i+2)+'.');
      const item=/^'([=+@\-\t\r'])/.test(r[1]) ? r[1].slice(1) : r[1];
      const e={date:r[0],item,reason:r[2],weight:Number(r[3]),unitCost:Number(r[4])};
      if (!valid(e,now)) throw new Error('Invalid entry at row '+(i+2)+'.');
      return e;
    });
  }
  function mergeEntries(existing, incoming) {
    const fingerprint = e => JSON.stringify([e.date,e.item,e.reason,e.weight,e.unitCost]);
    const counts = new Map(), seen = new Map(), added = [];
    for (const e of existing) { const k=fingerprint(e); counts.set(k,(counts.get(k)||0)+1); }
    for (const e of incoming) {
      const k=fingerprint(e), n=(seen.get(k)||0)+1; seen.set(k,n);
      if (n > (counts.get(k)||0)) added.push(e);
    }
    return added;
  }
  function dateNumber(s) {
    if (typeof s!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return NaN;
    const d=new Date(s+'T12:00:00Z');
    return Number.isNaN(d.getTime()) || d.toISOString().slice(0,10)!==s ? NaN : d.getTime()/86400000;
  }
  function pilotDates(config) {
    if (!config || typeof config.change!=='string' || !config.change.trim() || config.change.length>160) return null;
    const [start,change,end]=[config.start,config.changeDate,config.end].map(dateNumber);
    if (![start,change,end].every(Number.isFinite) || start>=change || change>end || end-start>61) return null;
    return Array.from({length:Math.round(end-start)+1},(_,i)=>({
      date:new Date((Math.round(start-0.5)+0.5+i)*86400000).toISOString().slice(0,10),
      phase:start+i<change?'baseline':'test'
    }));
  }
  function pilotFingerprint(entries,date) {
    return JSON.stringify(entries.filter(e=>e.date===date).map(e=>[e.item,e.reason,e.weight,e.unitCost]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))));
  }
  function pilotDay(date,meals,closed,entries,now=new Date()) {
    if (!Number.isFinite(dateNumber(date)) || date>dateKey(now) || typeof closed!=='boolean') return null;
    const hasWaste=entries.some(e=>e.date===date);
    if (closed ? hasWaste : (!Number.isInteger(meals) || meals<1 || meals>1000000)) return null;
    return {date,meals:closed?0:meals,closed,fingerprint:pilotFingerprint(entries,date)};
  }
  function pilotReport(config,days,entries,now=new Date()) {
    const dates=pilotDates(config); if (!dates) return null;
    const records=new Map((Array.isArray(days)?days:[]).filter(Boolean).map(d=>[d.date,d]));
    const today=dateKey(now), totals={baseline:{meals:0,kg:0,reviewed:0,expected:0},test:{meals:0,kg:0,reviewed:0,expected:0}};
    const rows=dates.map(({date,phase})=>{
      const r=records.get(date), t=totals[phase]; t.expected++;
      let status=date>today?'future':!r?'missing':r.fingerprint!==pilotFingerprint(entries,date)?'changed':r.closed?'closed':'reviewed';
      if (r && status!=='future' && !pilotDay(date,r.meals,r.closed,entries,now)) status='changed';
      const accepted=status==='reviewed' || status==='closed';
      const kg=accepted?entries.filter(e=>e.date===date).reduce((sum,e)=>sum+e.weight,0):null;
      const meals=accepted?r.meals:null;
      if (accepted) {t.reviewed++;t.kg+=kg;t.meals+=meals;}
      return {date,phase,status,kg,meals};
    });
    const complete=totals.baseline.reviewed===totals.baseline.expected && totals.test.reviewed===totals.test.expected;
    const comparison=complete?compare(totals.baseline.kg,totals.baseline.meals,totals.test.kg,totals.test.meals):null;
    return {rows,totals,complete,comparison,change:config.change};
  }
  function pilotCsv(report,currency) {
    if (!report || !currencies.includes(currency)) throw new Error('Invalid pilot report.');
    const rows=[['Date','Phase','Status','Meals served','Waste (kg)','Log currency','Intervention'],...report.rows.map(r=>[r.date,r.phase,r.status,r.meals??'',r.kg===null?'':Number(r.kg.toFixed(3)),currency,report.change])];
    const cell=v=>{let s=String(v);if (/^[=+@\-\t\r']/.test(s)) s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    return rows.map(r=>r.map(cell).join(',')).join('\r\n');
  }
  return {reasons,currencies,kgPerUnit,localeCurrency,focus,dateKey,daysAgo,valid,inPeriod,summarize,sample,csv,compare,importCsv,mergeEntries,pilotDates,pilotFingerprint,pilotDay,pilotReport,pilotCsv};
});
