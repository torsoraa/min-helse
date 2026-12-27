'use strict';
(()=>{
const key='min-helse-advanced-consent', terms='2026-12-20-v3';
const items=[['stats','Utvidet helsestatistikk',true],['hba','Estimert HbA1c',true],['compare','Sammenligning av behandlingsperioder',true],['ai','Ekstern AI-analyse',true],['glucose','Medisinske blodsukkervarsler',true],['bp','Medisinske blodtrykksvarsler',true],['help','Målebasert veiledning om helsehjelp',true]];
let state=readLocal(key,{});if(!state||state.terms!==terms||!Array.isArray(state.enabled)||!Array.isArray(state.events))state={terms,accepted:null,enabled:[],events:[]};
const active=k=>!!state.accepted&&items.some(x=>x[0]===k&&x[2])&&state.enabled.includes(k);
const section=node('section',null,document.querySelector('main'));section.id='advanced';section.hidden=true;const a=node('article',null,section);node('h2','Avanserte helsefunksjoner',a);
node('p','Frivillig bruk. Appen erstatter ikke medisinsk rådgivning, diagnostisering eller behandling. Beregninger kan være feil eller ufullstendige. Fravær av varsel betyr ikke at helsetilstanden er trygg. Ikke endre behandling basert på appen alene. Appen overvåker ikke kontinuerlig. Ved akutt fare ring 113, ved behov for rask hjelp ring 116 117.',a);
node('p','Utviklerens ansvar begrenses bare i den grad loven tillater. Ufravikelige rettigheter påvirkes ikke. Aksept lagres lokalt med tidspunkt og versjon. Vilkår '+terms+'.',a);
const accept=node('input',null,node('label','Jeg har lest og forstått informasjonen og velger frivillig å bruke tilgjengelige avanserte funksjoner. ',a));accept.type='checkbox';accept.checked=!!state.accepted;
node('p','Intern utviklingsversjon v0.8.11 – kun testing med fiktive data. Ikke klinisk validert eller godkjent for medisinsk bruk.',a);
const controls=[];const msg=node('p',null,a);msg.setAttribute('role','status');
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));state=next;msg.textContent='Valg lagret lokalt.';return true}catch{msg.textContent='Kunne ikke lagre valg.';return false}}
function change(enabled,accepted,event){persist({...state,terms,accepted,enabled,events:[...state.events,{event,at:new Date().toISOString(),app:VERSION,terms,enabled} ]});sync();render()}
accept.onchange=()=>change(accept.checked?state.enabled:[],accept.checked?new Date().toISOString():null,accept.checked?'aksept':'trukket tilbake');
for(const [k,t,available] of items){const l=node('label',t+' ',a),c=node('input',null,l);c.type='checkbox';controls.push([k,c,available]);if(!available)node('small','Ikke tilgjengelig – avventer faglig og regulatorisk avklaring.',a);c.onchange=()=>change(c.checked?[...new Set([...state.enabled,k])]:state.enabled.filter(x=>x!==k),state.accepted,'endring')}
btn(a,'Deaktiver alle og trekk tilbake aksept',()=>change([],null,'trukket tilbake'));btn(a,'Tilbake',()=>show('more'));btn(more,'Avanserte helsefunksjoner',()=>show('advanced'));
const feedback=node('article',null,section);node('h3','Tilbakemelding i testfasen',feedback);node('p','Meld feil, mangler eller ønsker. Ikke send helseopplysninger eller andre sensitive personopplysninger.',feedback);const link=node('a','Send e-post til Sotomaxai@gmail.com',feedback);link.href='mailto:Sotomaxai@gmail.com?subject='+encodeURIComponent('Min Helse v'+VERSION+' – Tilbakemelding');btn(more,'Tilbakemelding',()=>{show('advanced');feedback.scrollIntoView()});
const oldShow=show;show=function(p){if(p==='ai'&&!active('ai')){oldShow('advanced');msg.textContent='Aktiver ekstern AI-analyse først.';return}oldShow(p)};
const oldAi=aiFile;aiFile=function(){if(!active('ai'))throw Error('AI-analyse er ikke tilgjengelig');return oldAi()};
const originalPdf=makePdf;makePdf=function(rows,b){if(!active('stats')){alert('Aktiver utvidet helsestatistikk for statistikk-PDF.');throw Error('Statistikk-PDF deaktivert')}return originalPdf(rows,b)};
window.minHelseAdvancedActive=active;
const hba=node('article',null,$('summary').parentElement);hba.hidden=true;
function drawHba(){hba.hidden=!active('hba');hba.replaceChildren();if(hba.hidden)return;node('h3','Estimert HbA1c – testberegning',hba);const end=new Date(),start=new Date(end);start.setDate(start.getDate()-89);const rows=data.filter(r=>dayKey(r.timestamp)>=dayKey(start)&&dayKey(r.timestamp)<=dayKey(end)&&Number.isFinite(r.blodsukker_mmol_L));const days=new Set(rows.map(r=>dayKey(r.timestamp))).size;node('p',rows.length?'Datagrunnlag: '+rows.length+' målinger på '+days+' av 90 dager.':'Ingen målinger siste 90 dager.',hba);if(rows.length){const mean=rows.reduce((a,r)=>a+r.blodsukker_mmol_L,0)/rows.length;const pct=(mean*18+46.7)/28.7;node('p','Omregnet gjennomsnitt: '+pct.toFixed(1)+' % / '+Math.round((pct-2.15)*10.929)+' mmol/mol.',hba)}node('p','ADAG-omregning. Sporadiske målinger kan gi svært misvisende estimat. Ikke laboratoriemålt HbA1c, ikke grunnlag for behandling.',hba)}
const originalRender=render;render=function(){if(!active('compare'))mc.checked=false;originalRender();sync();drawHba()};
function sync(){accept.checked=!!state.accepted;for(const [k,c,available] of controls){c.disabled=!state.accepted||!available;c.checked=active(k)}compare.hidden=!active('compare');marker.hidden=!active('compare');for(const el of [$('summary'),$('lowGoal').closest('.grid'),$('lowGoal').closest('.grid').nextElementSibling,$('statChart'),$('analysis'),$('statsPdf'),$('pdfDetails').parentElement,coverage,weekly])el.hidden=!active('stats');$('reportPdf').disabled=!active('stats');$('statsPdf').disabled=!active('stats');}
ac.checked=true;sync();render();
})();
