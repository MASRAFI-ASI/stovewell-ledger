(function(root,factory){
  const api=factory(typeof module==='object' && module.exports ? require('./core.js') : root.LedgerCore);
  if(typeof module==='object' && module.exports) module.exports=api;
  else {root.LedgerPortfolio=api; api.mount(document,localStorage);}
})(typeof globalThis!=='undefined'?globalThis:this,function(C){
  const siteKey=(name,currency)=>JSON.stringify([name.trim().toLowerCase(),currency]);
  function makeSite(name,csv,now=new Date()){
    name=name.trim();
    if(!name || name.length>80) throw Error('name');
    const match=csv.split(/[\r\n]/,1)[0].match(/Cost per kg \(([A-Z]{3})\)/);
    if(!match || !C.currencies.includes(match[1])) throw Error('csv');
    const currency=match[1], entries=C.importCsv(csv,now,currency);
    return {name,currency,entries};
  }
  function upsert(sites,site){
    const key=siteKey(site.name,site.currency), index=sites.findIndex(s=>siteKey(s.name,s.currency)===key);
    if(index<0 && sites.length>=50) throw Error('limit');
    const result=sites.slice();
    if(index<0) result.push(site); else result[index]=site;
    return result;
  }
  function summarize(sites,currency,start,end){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end) || start>end) return null;
    const rows=sites.filter(s=>currency==='ALL' || s.currency===currency).map(s=>{
      const entries=s.entries.filter(e=>e.date>=start && e.date<=end), sum=C.summarize(entries);
      return {name:s.name,currency:s.currency,entries:sum.count,weight:sum.weight,cost:sum.cost};
    }).sort((a,b)=>b.weight-a.weight || a.name.localeCompare(b.name));
    const active=rows.filter(r=>r.entries>0);
    const costs={};
    for(const r of active) costs[r.currency]=(costs[r.currency]||0)+r.cost;
    return {rows,count:active.length,weight:active.reduce((v,r)=>v+r.weight,0),costs,cost:currency==='ALL'?null:(costs[currency]||0)};
  }
  function summaryCsv(report,currency,start,end){
    const cell=v=>{let s=String(v);if(/^[=+@\-\t\r']/.test(s)) s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    return [['Kitchen','Currency','From','To','Entries','Waste (kg)','Estimated cost'],...report.rows.map(r=>[r.name,r.currency,start,end,r.entries,r.entries?Number(r.weight.toFixed(3)):'',r.entries?Number(r.cost.toFixed(2)):''])].map(r=>r.map(cell).join(',')).join('\r\n');
  }
  const keys=['nav','eyebrow','title','intro','importTitle','name','file','importHint','add','confirm','cancel','overview','sample','start','end','currency','kitchens','weight','cost','action','saved','export','local','exampleMode','savedMode','empty','replace','newSite','badFile','badRange','saveFailed','added','removed','remove','removeConfirm','noData','exampleName'];
  const words={
    en:['Portfolio','MULTI-KITCHEN VIEW','Kitchen portfolio','Compare waste logs from multiple kitchens on this device. Import each kitchen\'s Stovewell CSV to build a portfolio.','Add or update a kitchen','Kitchen name','Stovewell waste CSV','Export a waste CSV from each kitchen above. Importing the same name and currency replaces that kitchen’s previous copy.','Preview import','Save kitchen','Cancel','Portfolio overview','View example','From','To','Currency','Kitchens with data','Waste (kg)','Estimated cost','Action','Show saved kitchens','Export summary CSV','Copies stay in this browser. There is no shared account or automatic sync. Keep original CSV backups.','Example data only','Saved kitchens','No kitchens in this currency yet.','Replace the existing copy','Add a new kitchen','Could not read this file. Choose a valid Stovewell waste CSV under 5 MB.','Choose a valid date range.','Could not save. Browser storage may be full.','Kitchen saved.','Kitchen removed.','Remove','Remove this kitchen’s local copy?','No entries in this period','Example kitchen'],
    bn:['পোর্টফোলিও','একাধিক রান্নাঘর','রান্নাঘরের পোর্টফোলিও','এই ডিভাইসে একাধিক রান্নাঘরের অপচয় তুলনা করুন। প্রতিটির Stovewell CSV আনুন।','রান্নাঘর যোগ বা হালনাগাদ','রান্নাঘরের নাম','Stovewell অপচয় CSV','ওপরের লগ থেকে প্রতিটি রান্নাঘরের CSV নামান। একই নাম ও মুদ্রা দিলে আগের কপি বদলাবে।','আমদানি দেখুন','রান্নাঘর রাখুন','বাতিল','সারসংক্ষেপ','উদাহরণ দেখুন','শুরু','শেষ','মুদ্রা','তথ্যসহ রান্নাঘর','অপচয় (কেজি)','আনুমানিক খরচ','করণীয়','সংরক্ষিত রান্নাঘর দেখুন','সারসংক্ষেপ CSV নামান','কপি এই ব্রাউজারেই থাকে। শেয়ার করা অ্যাকাউন্ট বা স্বয়ংক্রিয় সিঙ্ক নেই। মূল CSV রাখুন।','শুধু উদাহরণ তথ্য','সংরক্ষিত রান্নাঘর','এই মুদ্রায় রান্নাঘর নেই।','আগের কপি বদলাবে','নতুন রান্নাঘর যোগ হবে','ফাইল পড়া যায়নি। ৫ MB-এর কম সঠিক Stovewell CSV বাছুন।','সঠিক তারিখের সীমা বাছুন।','সংরক্ষণ হয়নি। ব্রাউজারের জায়গা পূর্ণ হতে পারে।','রান্নাঘর রাখা হয়েছে।','রান্নাঘর সরানো হয়েছে।','সরান','এই রান্নাঘরের স্থানীয় কপি সরাবেন?','এই সময়ে তথ্য নেই','উদাহরণ রান্নাঘর'],
    ko:['포트폴리오','여러 주방 보기','주방 포트폴리오','이 기기에서 여러 주방의 폐기 기록을 비교하세요. 각 주방의 Stovewell CSV를 가져오세요.','주방 추가 또는 갱신','주방 이름','Stovewell 폐기 CSV','각 주방의 CSV를 내보내세요. 같은 이름과 통화는 기존 사본을 대체합니다.','가져오기 미리보기','주방 저장','취소','포트폴리오 개요','예시 보기','시작','종료','통화','데이터가 있는 주방','폐기량 (kg)','예상 비용','작업','저장된 주방 보기','요약 CSV 내보내기','사본은 이 브라우저에만 저장됩니다. 공유 계정이나 자동 동기화는 없습니다. 원본 CSV를 보관하세요.','예시 데이터만 표시','저장된 주방','이 통화에 주방이 없습니다.','기존 사본 교체','새 주방 추가','파일을 읽을 수 없습니다. 5MB 미만의 올바른 CSV를 선택하세요.','올바른 날짜 범위를 선택하세요.','저장하지 못했습니다. 브라우저 공간이 부족할 수 있습니다.','주방을 저장했습니다.','주방을 삭제했습니다.','삭제','이 주방의 로컬 사본을 삭제할까요?','이 기간에 데이터가 없습니다','예시 주방'],
    ja:['ポートフォリオ','複数の厨房','厨房ポートフォリオ','この端末で複数の厨房の廃棄記録を比較します。各厨房のStovewell CSVを読み込んでください。','厨房の追加・更新','厨房名','Stovewell 廃棄CSV','各厨房のCSVを出力してください。同じ名前と通貨の既存のコピーは置き換わります。','読み込みを確認','厨房を保存','キャンセル','ポートフォリオ概要','例を見る','開始','終了','通貨','データのある厨房','廃棄量 (kg)','推定費用','操作','保存済み厨房を表示','概要CSVを出力','コピーはこのブラウザーに保存されます。共有アカウントや自動同期はありません。元のCSVを保管してください。','例のデータのみ','保存済み厨房','この通貨の厨房はありません。','既存のコピーを置換','新しい厨房を追加','読み込めません。5MB未満の有効なCSVを選択してください。','有効な日付範囲を選択してください。','保存できません。ブラウザーの容量不足の可能性があります。','厨房を保存しました。','厨房を削除しました。','削除','この厨房のローカルコピーを削除しますか？','この期間のデータはありません','例の厨房'],
    ar:['المحفظة','عرض عدة مطابخ','محفظة المطابخ','قارن سجلات الهدر لعدة مطابخ على هذا الجهاز. استورد ملف Stovewell CSV لكل مطبخ.','إضافة مطبخ أو تحديثه','اسم المطبخ','ملف هدر Stovewell CSV','صدّر ملف كل مطبخ من الأعلى. الاسم والعملة نفسيهما يستبدلان النسخة السابقة.','معاينة الاستيراد','حفظ المطبخ','إلغاء','نظرة عامة','عرض مثال','من','إلى','العملة','مطابخ بها بيانات','الهدر (كغ)','التكلفة المقدرة','إجراء','عرض المطابخ المحفوظة','تصدير ملخص CSV','تبقى النسخ في هذا المتصفح. لا توجد حسابات مشتركة أو مزامنة تلقائية. احتفظ بالملفات الأصلية.','بيانات مثال فقط','مطابخ محفوظة','لا توجد مطابخ بهذه العملة.','استبدال النسخة الحالية','إضافة مطبخ جديد','تعذرت قراءة الملف. اختر ملف CSV صالحاً أقل من 5 ميغابايت.','اختر نطاق تواريخ صالحاً.','تعذر الحفظ. قد تكون مساحة المتصفح ممتلئة.','تم حفظ المطبخ.','تم حذف المطبخ.','إزالة','هل تريد إزالة النسخة المحلية لهذا المطبخ؟','لا بيانات في هذه الفترة','مطبخ مثال'],
    fr:['Portefeuille','VUE MULTI-CUISINES','Portefeuille des cuisines','Comparez les registres de plusieurs cuisines sur cet appareil. Importez le CSV Stovewell de chaque cuisine.','Ajouter ou modifier une cuisine','Nom de la cuisine','CSV des déchets Stovewell','Exportez le CSV de chaque cuisine. Un même nom et une même devise remplacent la copie précédente.','Prévisualiser','Enregistrer la cuisine','Annuler','Vue d’ensemble','Voir un exemple','Du','Au','Devise','Cuisines avec données','Déchets (kg)','Coût estimé','Action','Voir les cuisines enregistrées','Exporter le résumé CSV','Les copies restent dans ce navigateur. Aucun compte partagé ni synchronisation automatique. Gardez les CSV originaux.','Données d’exemple uniquement','Cuisines enregistrées','Aucune cuisine dans cette devise.','Remplacer la copie existante','Ajouter une cuisine','Fichier illisible. Choisissez un CSV Stovewell valide de moins de 5 Mo.','Choisissez une période valide.','Enregistrement impossible. Le stockage est peut-être plein.','Cuisine enregistrée.','Cuisine supprimée.','Supprimer','Supprimer la copie locale de cette cuisine ?','Aucune donnée pour cette période','Cuisine exemple']
  };
  const extra={
    en:{allCurrencies:'All currencies',currencyNote:'Weights can be combined across countries. Costs are shown separately by currency without conversion.'},
    bn:{allCurrencies:'সব মুদ্রা',currencyNote:'দেশভেদে ওজন যোগ করা যায়। মুদ্রা রূপান্তর ছাড়া খরচ আলাদা দেখানো হয়।'},
    ko:{allCurrencies:'모든 통화',currencyNote:'국가별 무게는 합산할 수 있습니다. 비용은 환산 없이 통화별로 표시됩니다.'},
    ja:{allCurrencies:'すべての通貨',currencyNote:'国をまたいで重量を合算できます。費用は換算せず通貨別に表示します。'},
    ar:{allCurrencies:'كل العملات',currencyNote:'يمكن جمع الأوزان عبر البلدان. تظهر التكاليف منفصلة حسب العملة دون تحويل.'},
    fr:{allCurrencies:'Toutes les devises',currencyNote:'Les poids sont cumulés entre pays. Les coûts restent séparés par devise sans conversion.'}
  };
  function mount(doc,storage){
    const $=id=>doc.getElementById(id), storageKey='stovewell-portfolio-v1';
    let sites=[], example=false, pending=null, lang='en', sequence=0;
    try {
      const saved=JSON.parse(storage.getItem(storageKey)||'[]');
      if(Array.isArray(saved)) sites=saved.filter(s=>s && typeof s.name==='string' && s.name.trim() && s.name.length<=80 && C.currencies.includes(s.currency) && Array.isArray(s.entries) && s.entries.every(e=>C.valid(e))).slice(0,50);
    } catch(_){}
    const t=k=>extra[lang]?.[k] || words[lang]?.[keys.indexOf(k)] || words.en[keys.indexOf(k)] || k;
    const el=(tag,text)=>{const n=doc.createElement(tag); if(text!==undefined) n.textContent=text; return n;};
    const message=k=>{$('portfolio-status').textContent=t(k);};
    const clearPreview=()=>{pending=null; $('portfolio-preview').hidden=true;};
    const save=next=>{try{storage.setItem(storageKey,JSON.stringify(next));sites=next;return true;}catch(_){message('saveFailed');return false;}};
    const demo=()=>['A','B','C'].map((letter,i)=>{
      const selected=$('portfolio-currency').value,currency=selected==='ALL'?['USD','GBP','JPY'][i]:selected;
      return {name:t('exampleName')+' '+letter,currency,entries:C.sample(new Date(),currency).map(e=>({...e,weight:Math.round(e.weight*(i+1)*0.65*1000)/1000}))};
    });
    function render(){
      for(const n of doc.querySelectorAll('[data-p]')) n.textContent=t(n.dataset.p);
      all.textContent=t('allCurrencies');
      $('portfolio-mode').textContent=t(example?'exampleMode':'savedMode');
      $('portfolio-sample').hidden=example; $('portfolio-saved').hidden=!example;
      const currency=$('portfolio-currency').value, start=$('portfolio-start').value, end=$('portfolio-end').value;
      const report=summarize(example?demo():sites,currency,start,end), rows=$('portfolio-rows');
      rows.replaceChildren();
      const number=n=>n.toLocaleString(lang,{maximumFractionDigits:3});
      const money=(n,c)=>new Intl.NumberFormat(lang,{style:'currency',currency:c}).format(n);
      $('portfolio-count').textContent=report?number(report.count):'—';
      $('portfolio-weight').textContent=report?number(report.weight):'—';
      $('portfolio-cost').textContent=report?(Object.entries(report.costs).map(([c,n])=>money(n,c)).join(' · ') || '—'):'—';
      $('portfolio-export').disabled=!report || !report.rows.length || example;
      if(!report || !report.rows.length){
        const tr=el('tr'), td=el('td',t(report?'empty':'badRange'));td.colSpan=5;tr.append(td);rows.append(tr);
      } else for(const r of report.rows){
        const tr=el('tr'); for(const value of [r.name,r.currency,r.entries?number(r.weight):t('noData'),r.entries?money(r.cost,r.currency):'—']) tr.append(el('td',value));
        const td=el('td');
        if(!example){const button=el('button',t('remove'));button.type='button';button.className='remove';button.addEventListener('click',()=>{
          if(!window.confirm(t('removeConfirm'))) return;
          if(save(sites.filter(s=>siteKey(s.name,s.currency)!==siteKey(r.name,r.currency)))){message('removed');render();}
        });td.append(button);}
        tr.append(td);rows.append(tr);
      }
      if(pending) previewText();
    }
    function previewText(){
      const existing=sites.some(s=>siteKey(s.name,s.currency)===siteKey(pending.name,pending.currency));
      $('portfolio-preview-text').textContent=pending.name+' · '+pending.currency+' · '+pending.entries.length+' · '+t(existing?'replace':'newSite');
    }
    const all=el('option');all.value='ALL';all.dataset.all='true';$('portfolio-currency').append(all);
    for(const code of C.currencies){const opt=el('option',code);opt.value=code;$('portfolio-currency').append(opt);}
    $('portfolio-currency').value='ALL';
    $('portfolio-start').value=C.daysAgo(6); $('portfolio-end').value=C.dateKey();
    const changeLanguage=()=>{lang=$('language').value;render();};
    $('language').addEventListener('change',changeLanguage);
    for(const id of ['portfolio-start','portfolio-end','portfolio-currency']) $(id).addEventListener('change',render);
    $('portfolio-sample').addEventListener('click',()=>{example=true;render();});
    $('portfolio-saved').addEventListener('click',()=>{example=false;render();});
    for(const id of ['portfolio-name','portfolio-file']) $(id).addEventListener('input',()=>{sequence++;clearPreview();});
    $('portfolio-import').addEventListener('submit',async ev=>{
      ev.preventDefault();clearPreview();const ticket=++sequence;
      const file=$('portfolio-file').files[0], name=$('portfolio-name').value;
      try{
        if(!file || file.size>5*1024*1024) throw Error('file');
        const text=await file.text();if(ticket!==sequence) return;
        pending=makeSite(name,text);previewText();$('portfolio-preview').hidden=false;$('portfolio-status').textContent='';
      }catch(_){if(ticket===sequence) message('badFile');}
    });
    $('portfolio-confirm').addEventListener('click',()=>{
      if(!pending) return;
      try{
        const next=upsert(sites,pending);
        if(!save(next)) return;
        if($('portfolio-currency').value!=='ALL') $('portfolio-currency').value=pending.currency;
        example=false;clearPreview();$('portfolio-import').reset();message('added');render();
      }catch(_){message('saveFailed');}
    });
    $('portfolio-cancel').addEventListener('click',()=>{sequence++;clearPreview();});
    $('portfolio-export').addEventListener('click',()=>{
      const currency=$('portfolio-currency').value,start=$('portfolio-start').value,end=$('portfolio-end').value;
      const report=summarize(sites,currency,start,end);if(!report || example || !report.rows.length) return;
      const url=URL.createObjectURL(new Blob(['\uFEFF'+summaryCsv(report,currency,start,end)],{type:'text/csv;charset=utf-8'}));
      const a=el('a');a.href=url;a.download='stovewell-portfolio-'+currency+'-'+end+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
    changeLanguage();
  }
  return {siteKey,makeSite,upsert,summarize,summaryCsv,mount};
});
