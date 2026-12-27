(function(root,factory){
  const api=factory(typeof module==='object' && module.exports ? require('./core.js') : root.LedgerCore);
  if(typeof module==='object' && module.exports) module.exports=api;
  else {root.LedgerActions=api;api.mount(document,localStorage);}
})(typeof globalThis!=='undefined'?globalThis:this,function(C){
  const keys=['create','eyebrow','title','intro','new','name','reason','owner','due','state','planned','done','measurement','measureHint','baseKg','baseMeals','testKg','testMeals','save','cancel','list','export','open','measured','local','empty','edit','remove','confirmRemove','saved','removed','invalid','storage','editing','overdue','baseline','test','lower','higher','same','zero','Over-prep','Spoilage','Plate waste','Trim','Other'];
  const words={
    en:['Create an action','IMPROVEMENT TRACKER','Kitchen actions','Plan a change, assign a role and record comparable results. Actions are saved on this device.','New action','Change to try','Waste category','Responsible role','Due date','Status','Planned','Completed','Results, optional','Enter all four values for comparable periods to calculate waste per 100 meals.','Baseline waste (kg)','Baseline meals','Test waste (kg)','Test meals','Save action','Cancel edit','Action register','Export CSV','Planned','With results','This register stays in this browser. Export a copy for your records.','No actions yet.','Edit','Remove','Remove this action?','Action saved.','Action removed.','Check the required fields and enter all four result values or leave them blank.','Could not save to browser storage.','Edit action','Overdue','Baseline kg per 100 meals','Test kg per 100 meals','lower','higher','no change','Baseline is zero, so a percentage cannot be calculated.','Over-prep','Spoilage','Plate waste','Trim','Other'],
    bn:['কাজ তৈরি করুন','উন্নয়ন অনুসরণ','রান্নাঘরের কাজ','পরিবর্তন পরিকল্পনা করুন, দায়িত্ব দিন এবং তুলনাযোগ্য ফল লিখুন। কাজ এই ডিভাইসে থাকে।','নতুন কাজ','যে পরিবর্তন পরীক্ষা করবেন','অপচয়ের ধরন','দায়িত্বপ্রাপ্ত ভূমিকা','শেষ তারিখ','অবস্থা','পরিকল্পিত','সম্পন্ন','ফল, ঐচ্ছিক','প্রতি ১০০ পরিবেশনে অপচয় হিসাব করতে দুই সময়ের চারটি মান দিন।','আগের অপচয় (কেজি)','আগের পরিবেশন','পরের অপচয় (কেজি)','পরের পরিবেশন','কাজ রাখুন','সম্পাদনা বাতিল','কাজের তালিকা','CSV নামান','পরিকল্পিত','ফলসহ','তালিকা এই ব্রাউজারে থাকে। একটি কপি নামিয়ে রাখুন।','এখনও কোনো কাজ নেই।','সম্পাদনা','সরান','এই কাজ সরাবেন?','কাজ রাখা হয়েছে।','কাজ সরানো হয়েছে।','প্রয়োজনীয় ঘর পূরণ করুন। ফলের চারটি মান দিন অথবা খালি রাখুন।','ব্রাউজারে সংরক্ষণ করা যায়নি।','কাজ সম্পাদনা','সময় পেরিয়েছে','আগে প্রতি ১০০ পরিবেশনে কেজি','পরে প্রতি ১০০ পরিবেশনে কেজি','কম','বেশি','পরিবর্তন নেই','আগের মান শূন্য হওয়ায় শতাংশ হিসাব করা যায় না।','বেশি প্রস্তুত করা','নষ্ট হওয়া','প্লেটের অপচয়','কাটার অংশ','অন্যান্য'],
    ko:['작업 만들기','개선 추적','주방 작업','변경 사항과 담당 역할을 정하고 비교 가능한 결과를 기록하세요. 이 기기에 저장됩니다.','새 작업','시험할 변경 사항','폐기 유형','담당 역할','기한','상태','계획됨','완료','결과, 선택 사항','두 기간의 값 네 개를 입력하면 100식당 폐기량을 계산합니다.','기준 폐기량 (kg)','기준 식수','시험 폐기량 (kg)','시험 식수','작업 저장','편집 취소','작업 목록','CSV 내보내기','계획됨','결과 있음','이 목록은 브라우저에 저장됩니다. 사본을 내보내세요.','아직 작업이 없습니다.','편집','삭제','이 작업을 삭제할까요?','작업을 저장했습니다.','작업을 삭제했습니다.','필수 항목을 확인하고 결과 값 네 개를 모두 입력하거나 비워 두세요.','브라우저에 저장하지 못했습니다.','작업 편집','기한 지남','기준 100식당 kg','시험 100식당 kg','감소','증가','변화 없음','기준이 0이므로 백분율을 계산할 수 없습니다.','과다 준비','변질','접시 폐기','손질 부산물','기타'],
    ja:['作業を作成','改善の記録','厨房の作業','変更を計画し、担当を決め、比較できる結果を記録します。作業はこの端末に保存されます。','新しい作業','試す変更','廃棄区分','担当する役割','期限','状態','予定','完了','結果、任意','100食当たりの廃棄量を計算するには両期間の4つの値を入力してください。','基準廃棄量 (kg)','基準食数','試験廃棄量 (kg)','試験食数','作業を保存','編集を取消','作業一覧','CSV出力','予定','結果あり','一覧はブラウザーに保存されます。コピーを出力してください。','作業はまだありません。','編集','削除','この作業を削除しますか？','保存しました。','削除しました。','必須項目を確認し、結果の4つの値を入力するか空欄にしてください。','ブラウザーに保存できませんでした。','作業を編集','期限超過','基準100食当たりkg','試験100食当たりkg','減少','増加','変化なし','基準がゼロのため割合を計算できません。','作りすぎ','腐敗','食べ残し','下処理くず','その他'],
    ar:['إنشاء إجراء','متابعة التحسين','إجراءات المطبخ','خطط لتغيير وحدد الدور المسؤول وسجل النتائج القابلة للمقارنة. تحفظ الإجراءات على هذا الجهاز.','إجراء جديد','التغيير المقترح','فئة الهدر','الدور المسؤول','تاريخ الاستحقاق','الحالة','مخطط','مكتمل','النتائج، اختيارية','أدخل القيم الأربع للفترتين لحساب الهدر لكل 100 وجبة.','هدر الأساس (كغ)','وجبات الأساس','هدر التجربة (كغ)','وجبات التجربة','حفظ الإجراء','إلغاء التعديل','سجل الإجراءات','تصدير CSV','مخطط','مع نتائج','يبقى السجل في المتصفح. صدّر نسخة للاحتفاظ بها.','لا توجد إجراءات بعد.','تعديل','إزالة','هل تريد إزالة هذا الإجراء؟','تم الحفظ.','تمت الإزالة.','تحقق من الحقول وأدخل القيم الأربع أو اتركها فارغة.','تعذر الحفظ في المتصفح.','تعديل الإجراء','متأخر','كغ لكل 100 وجبة في الأساس','كغ لكل 100 وجبة في التجربة','أقل','أعلى','دون تغيير','قيمة الأساس صفر، لذا لا يمكن حساب النسبة.','تحضير زائد','فساد','بقايا الأطباق','قصاصات','أخرى'],
    fr:['Créer une action','SUIVI DES AMÉLIORATIONS','Actions en cuisine','Planifiez un changement, attribuez un rôle et notez des résultats comparables. Les actions restent sur cet appareil.','Nouvelle action','Changement à tester','Catégorie de déchets','Rôle responsable','Échéance','État','Prévu','Terminé','Résultats, facultatifs','Saisissez les quatre valeurs pour calculer les déchets par 100 repas.','Déchets de référence (kg)','Repas de référence','Déchets du test (kg)','Repas du test','Enregistrer','Annuler la modification','Registre des actions','Exporter CSV','Prévu','Avec résultats','Le registre reste dans ce navigateur. Exportez une copie.','Aucune action pour le moment.','Modifier','Supprimer','Supprimer cette action ?','Action enregistrée.','Action supprimée.','Vérifiez les champs et saisissez les quatre résultats ou laissez-les vides.','Enregistrement local impossible.','Modifier l’action','En retard','Kg de référence par 100 repas','Kg du test par 100 repas','en moins','en plus','aucun changement','La référence est nulle, le pourcentage est indisponible.','Surpréparation','Altération','Restes d’assiette','Épluchures','Autre']
  };
  function validDate(s){
    if(typeof s!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d=new Date(s+'T12:00:00Z');
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10)===s;
  }
  function validate(a){
    if(!a || typeof a.id!=='string' || !a.id || typeof a.title!=='string' || !a.title.trim() || a.title.length>160 || typeof a.owner!=='string' || !a.owner.trim() || a.owner.length>80 || !C.reasons.includes(a.reason) || !validDate(a.due) || !['planned','done'].includes(a.state)) return false;
    if(a.result===null) return true;
    return Array.isArray(a.result) && a.result.length===4 && !!C.compare(...a.result);
  }
  function outcome(a){return a.result ? C.compare(...a.result) : null;}
  function csv(actions){
    const cell=v=>{let s=String(v??'');if(typeof v!=='number' && /^[=+@\-\t\r']/.test(s)) s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    const rows=[['Change','Category','Responsible role','Due','Status','Baseline kg','Baseline meals','Test kg','Test meals','Baseline kg per 100 meals','Test kg per 100 meals','Reduction percent']];
    for(const a of actions){const r=outcome(a);rows.push([a.title,a.reason,a.owner,a.due,a.state,...(a.result||['','','','']),r?Number(r.baseline.toFixed(3)):'',r?Number(r.test.toFixed(3)):'',r && r.change!==null?Number(r.change.toFixed(2)):'']);}
    return rows.map(row=>row.map(cell).join(',')).join('\r\n');
  }
  function mount(doc,storage){
    const $=id=>doc.getElementById(id), key='stovewell-actions-v1', fields=['action-base-kg','action-base-meals','action-test-kg','action-test-meals'];
    let actions=[], editing=null, lang='en', counter=0;
    try{const saved=JSON.parse(storage.getItem(key)||'[]');if(Array.isArray(saved)) actions=saved.filter(validate).slice(0,200);}catch(_){}
    const t=k=>words[lang]?.[keys.indexOf(k)] || words.en[keys.indexOf(k)] || k;
    const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
    const status=k=>{$('action-status').textContent=t(k);};
    const save=next=>{try{storage.setItem(key,JSON.stringify(next));actions=next;return true;}catch(_){status('storage');return false;}};
    function reset(){
      editing=null;$('action-form').reset();$('action-due').value=C.dateKey();$('action-state').value='planned';
      $('action-cancel').hidden=true;$('action-form-title').textContent=t('new');
    }
    function render(){
      for(const n of doc.querySelectorAll('[data-a]')) n.textContent=t(n.dataset.a);
      $('action-form-title').textContent=t(editing===null?'new':'editing');
      const selected=$('action-reason').value;
      $('action-reason').replaceChildren();
      for(const reason of C.reasons){const opt=el('option',t(reason));opt.value=reason;$('action-reason').append(opt);}
      if(C.reasons.includes(selected)) $('action-reason').value=selected;
      const number=n=>n.toLocaleString(lang,{maximumFractionDigits:2});
      $('action-open').textContent=number(actions.filter(a=>a.state==='planned').length);
      $('action-done').textContent=number(actions.filter(a=>a.state==='done').length);
      $('action-measured').textContent=number(actions.filter(a=>a.result).length);
      $('action-export').disabled=!actions.length;
      const list=$('action-list');list.replaceChildren();
      if(!actions.length) list.append(el('p',t('empty')));
      for(const a of actions.slice().sort((x,y)=>x.due.localeCompare(y.due))){
        const card=el('article');card.className='action-card';card.append(el('h4',a.title));
        const late=a.state==='planned' && a.due<C.dateKey();
        card.append(el('p',[t(a.reason),a.owner,a.due,t(late?'overdue':a.state)].join(' · ')));
        const r=outcome(a);
        if(r){
          card.append(el('p',t('baseline')+' '+number(r.baseline)+' · '+t('test')+' '+number(r.test)));
          card.append(el('p',r.change===null?t('zero'):r.change===0?t('same'):number(Math.abs(r.change))+'% '+t(r.change>0?'lower':'higher')));
        }
        const buttons=el('div');buttons.className='csv-actions';
        const edit=el('button',t('edit'));edit.type='button';edit.className='small-button';edit.addEventListener('click',()=>{
          editing=a.id;$('action-title').value=a.title;$('action-reason').value=a.reason;$('action-owner').value=a.owner;$('action-due').value=a.due;$('action-state').value=a.state;
          fields.forEach((id,i)=>$(id).value=a.result?a.result[i]:'');
          $('action-cancel').hidden=false;$('action-status').textContent='';render();$('action-title').focus();
        });
        const remove=el('button',t('remove'));remove.type='button';remove.className='remove';remove.addEventListener('click',()=>{
          if(!window.confirm(t('confirmRemove'))) return;
          if(save(actions.filter(x=>x.id!==a.id))){if(editing===a.id) reset();status('removed');render();}
        });
        buttons.append(edit,remove);card.append(buttons);list.append(card);
      }
    }
    const changeLanguage=()=>{lang=$('language').value;render();};
    $('language').addEventListener('change',changeLanguage);
    $('focus-action').addEventListener('click',()=>{if(editing===null && C.reasons.includes($('focus-card').dataset.reason)) $('action-reason').value=$('focus-card').dataset.reason;});
    $('action-cancel').addEventListener('click',()=>{reset();$('action-status').textContent='';render();});
    $('action-form').addEventListener('submit',ev=>{
      ev.preventDefault();
      const raw=fields.map(id=>$(id).value), has=raw.some(v=>v!=='');
      const a={id:editing===null?String(Date.now())+'-'+(++counter):editing,title:$('action-title').value.trim(),reason:$('action-reason').value,owner:$('action-owner').value.trim(),due:$('action-due').value,state:$('action-state').value,result:has?raw.map(v=>v===''?NaN:Number(v)):null};
      if(!validate(a) || (editing===null && actions.length>=200)){status('invalid');return;}
      const next=editing===null?[...actions,a]:actions.map(x=>x.id===editing?a:x);
      if(save(next)){reset();status('saved');render();}
    });
    $('action-export').addEventListener('click',()=>{
      if(!actions.length) return;
      const url=URL.createObjectURL(new Blob(['\uFEFF'+csv(actions)],{type:'text/csv;charset=utf-8'}));
      const a=el('a');a.href=url;a.download='stovewell-actions.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
    reset();changeLanguage();
  }
  return {validDate,validate,outcome,csv,mount};
});
