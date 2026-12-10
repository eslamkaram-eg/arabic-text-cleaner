const fs=require('fs');
const html=fs.readFileSync('/downloads/dev-portfolio/gh-arabic-text/index.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
// minimal DOM stub
const mk=()=>({checked:true,value:"",innerHTML:"",addEventListener(){},classList:{toggle(){}},closest(){return {classList:{toggle(){}}}}});
const els={}; const doc={getElementById:(id)=>els[id]||(els[id]=mk())};
const win={};
new Function('document','window','console', js)(doc,win,console);
const clean=win.__clean, stats=win.__stats;
const all={diacritics:true,tatweel:true,alef:false,yaa:false,taa:false,digits:true,spaces:true,lines:false};
const tests=[
 ["كَتَبَ مُحَمَّدٌ الدَّرْسَ", "كتب محمد الدرس"],
 ["كــــتاب", "كتاب"],
 ["عدد ٣ أشياء و ١٢ قلمًا", "عدد 3 أشياء و 12 قلما"],
 ["مرحبا  ،  كيف حالك ؟", "مرحبا، كيف حالك؟"],
 ["  سطر فيه مسافات  ", "سطر فيه مسافات"],
];
let bad=0;
for(const [inp,exp] of tests){
  const got=clean(inp,all).trim();
  const ok=got===exp;
  if(!ok){bad++;console.log('FAIL',JSON.stringify(inp),'->',JSON.stringify(got),'expected',JSON.stringify(exp));}
  else console.log('ok  ',JSON.stringify(inp),'->',JSON.stringify(got));
}
const s=stats("كلمة كلمة\nسطر تاني");
console.log('stats:',JSON.stringify(s));
if(s.words!==4||s.lines!==2)bad++;
console.log('failures:',bad);
process.exit(bad?1:0);
