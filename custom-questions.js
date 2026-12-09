/* Approved question gulo quiz shuru howar AGEI load kore (sync), tai question-er songkha thik bare.
   Net na thakle ager cache (localStorage) theke ney. */
(function(){
 var BASE='https://ftkpmxgmlcqngvacvghh.supabase.co/rest/v1/custom_questions?status=eq.approved&order=id&select=',
     KEY='sb_publishable_SYP9MBqlQKOnh6ha6RksSQ_17vdEMgv', rows=[];
 function get(sel){var x=new XMLHttpRequest();x.open('GET',BASE+sel,false);x.setRequestHeader('apikey',KEY);x.send();if(x.status!==200)throw 0;return x.responseText}
 try{var t;try{t=get('id,subject,unit,topic,question,options,answer,year')}catch(e0){t=get('id,subject,unit,topic,question,options,answer')}
  rows=JSON.parse(t);localStorage.setItem('customQ',t)}
 catch(e){try{rows=JSON.parse(localStorage.getItem('customQ')||'[]')}catch(e2){rows=[]}}
 var clean=function(s){return String(s).replace(/</g,'＜').replace(/>/g,'＞')};
 /* year dile: shudhu oi saler question-paper-er question. year na dile: sadharon quiz (year chhara) */
 window.addCustomQuestions=function(kind,target,year){rows.forEach(function(r){
  if(!r||!Array.isArray(r.options)||r.options.length!==4)return;
  if(year?(+r.year!==+year):(r.year!=null))return;
  var o=r.options.map(clean),q=clean(r.question);
  if(kind){if(r.subject===kind)target.push({unit:r.unit,topic:r.topic,question:q,options:o,answer:r.answer,time:30})}
  else if(target[r.subject])target[r.subject].qs.push({q:q,o:o,a:r.answer})})};
})();
