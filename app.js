const CONTENT={"ar":{"hist":"قبل أن يضع أوّل لاعب ليبي قدمه في WarEra، كانت ليبيا خاضعة لاحتلال خارجي داخل اللعبة. ثم دخلت أول مجموعة من اللاعبين الليبيين، وعلى رأسهم <a href=\"https://app.warera.io/user/69d44ab5a3f63f0bf1d03940\" target=\"_blank\" rel=\"noopener\">ALHWIJE_LY</a>، الذي فتح باب التفاوض مع <a href=\"https://app.warera.io/country/6813b6d546e731854c7ac83c\" target=\"_blank\" rel=\"noopener\">Chile</a> — الدولة المسيطرة وقتها. وانتهى الحوار باتفاق غير مشروط لتحريرها، فعادت ليبيا لأبنائها.<br><br>بدأت حملات تجنيد واسعة، وانضم نحو 2000 لاعب ليبي جديد في فترة قصيرة، لتتصدر ليبيا قائمة الدول الأكثر استقطابًا للاعبين.<br><br>اليوم ليبيا من أكبر الدول في WarEra، لكن نمو اللاعبين تباطأ، ونحتاج دعمكم لنستعيد الصدارة.","ov":[["الشركات","أهم عامل اقتصادي للاعب؛ تُنتج الموارد ليستخدمها أو يبيعها في السوق."],["المعارك","الحل الوحيد للخلافات السياسية بين الدول. لا يُنصح لمن دون المستوى 25 بالمشاركة."],["المهارات","تحدد قوتك الاقتصادية والحربية. دون المستوى 25 طوّر المهارات الاقتصادية فقط."],["التحالفات","اتفاق دول على الدعم المتبادل في الحرب والتجارة."],["الكونغرس","السلطة التشريعية؛ يصوّت الأعضاء بالموافقة أو الرفض أو الامتناع."],["الانتخابات","رئاسية وكونغرس؛ يشارك المواطن عند المستوى 15."],["الوحدات العسكرية","كتائب يتبادل أعضاؤها المساعدة ويزيدون الضرر عند الأمر على معركة."],["الحكومة","السلطة التنفيذية: الرئيس ونائبه ووزراء الدفاع والاقتصاد والخارجية."]]},"en":{"hist":"Before the first Libyan player stepped into WarEra, Libya was under foreign occupation in the game. Then the first group of Libyan players arrived, led by <a href=\"https://app.warera.io/user/69d44ab5a3f63f0bf1d03940\" target=\"_blank\" rel=\"noopener\">ALHWIJE_LY</a>, who opened negotiations with <a href=\"https://app.warera.io/country/6813b6d546e731854c7ac83c\" target=\"_blank\" rel=\"noopener\">Chile</a>, the controlling country at the time. The talks ended in an unconditional agreement to liberate Libya, and it returned to its people.<br><br>Massive recruitment followed: around 2,000 new Libyan players joined in a short time, making Libya the top country for attracting players.<br><br>Today Libya is one of the largest countries in WarEra, but player growth has slowed, and we need your support to regain the lead.","ov":[["Companies","The key economic factor: they produce resources to use or sell on the market."],["Battles","The only solution to political disputes between countries. Players under level 25 are advised not to join wars."],["Skills","Determine your economic and military power. Under level 25, develop economic skills only."],["Alliances","Agreements for mutual support in war and trade."],["Congress","The legislature; members vote yes, no or abstain."],["Elections","Presidential and congressional; citizens vote from level 15."],["Military Units","Battalions whose members help each other and boost damage on battle orders."],["Government","The executive: President, Vice President and Defense, Economy and Foreign ministers."]]}};
const LY='6813b6d546e731854c7ac852', DISCORD='https://discord.gg/u4MQQhCyq';
const I18N={
ar:{site:"WarEra Hub",switch:"English",nav_home:"الرئيسية",nav_battles:"المعارك",nav_countries:"الدول",nav_players:"اللاعبون",nav_mus:"الوحدات",nav_market:"السوق",nav_libya:"قسم ليبيا",
live:"مباشر",updated:"آخر تحديث",stale:"البيانات قديمة",error:"تعذر تحميل البيانات",loading:"جارٍ التحميل...",none:"لا يوجد",
hero_t:"كل ما تحتاجه في WarEra",hero_d:"معارك مباشرة، ترتيب الدول، اللاعبون والوحدات العسكرية، وأسعار السوق — في مكان واحد.",join:"ابدأ اللعب",discord:"انضم إلى الديسكورد",made_by:"صُنع بواسطة",
sec_battles:"أحدث المعارك",sec_explore:"استكشف",sec_libya:"قسم ليبيا",libya_d:"لوحة المواطنين، معارك ليبيا وأرشيفها، تاريخ ليبيا ودليل اللعبة.",
st_countries:"دولة",st_battles:"معركة نشطة",st_libya:"مواطن ليبي",
battles_t:"المعارك النشطة",no_battles:"لا توجد معارك مطابقة.",only_inv:"معارك دولتي وحلفائها فقط",all_countries:"كل الدول",my_country:"دولتي",set_mine:"اجعلها دولتي",attacker:"المهاجم",defender:"المدافع",round:"الجولة",rounds:"الجولات",points:"النقاط",started:"بدأت منذ",ally:"حليف",involved:"طرف",open_game:"فتح في اللعبة",top_hits:"أقوى الضربات",
countries_t:"الدول",search:"بحث...",c_rank:"#",c_country:"الدولة",c_active:"النشطون",c_pop:"السكان",c_dev:"التطوير",r_dev:"ترتيب التطوير",r_weekly:"ترتيب ضرر الأسبوع",r_wealth:"ترتيب الثروة",r_damage:"ترتيب الضرر الكلي",
c_inc:"الدخل اليومي",c_gov:"نظام الحكم",c_unrest:"الاضطرابات",c_tax:"الضرائب",tax_income:"ضريبة الدخل",tax_market:"ضريبة السوق",tax_manager:"ضريبة المدراء",c_ranks:"الترتيب العالمي",c_alliance:"التحالف",c_allies:"الحلفاء",c_wars:"في حرب مع",c_gov_t:"الحكومة",president:"الرئيس",vice:"نائب الرئيس",congress:"أعضاء الكونغرس",
minOfEconomy:"وزير الاقتصاد",minOfForeignAffairs:"وزير الخارجية",minOfDefense:"وزير الدفاع",minOfInterior:"وزير الداخلية",advisor:"مستشار",federation:"فيدرالي",republic:"جمهوري",monarchy:"ملكي",dictatorship:"استبدادي",country_battles:"معارك هذه الدولة",
players_t:"اللاعبون",players_d:"ابحث عن لاعب بين المواطنين الليبيين وقوائم الترتيب العالمية.",no_results:"لا نتائج.",rank_unavail:"هذه القائمة غير متوفرة حالياً.",
r_weeklyUserDamages:"ضرر اللاعبين الأسبوعي",r_userDamages:"ضرر اللاعبين الكلي",r_userLevel:"أعلى المستويات",r_userWealth:"أغنى اللاعبين",r_userBounty:"أعلى المكافآت",r_weeklyMuDamages:"ضرر الوحدات الأسبوعي",r_muDamages:"ضرر الوحدات الكلي",r_weeklyCountryDamages:"ضرر الدول الأسبوعي",r_countryDamages:"ضرر الدول الكلي",
c_player:"اللاعب",c_value:"القيمة",c_level:"المستوى",c_build:"الخطة",c_source:"المصدر",src_libya:"مواطن ليبي",src_rank:"الترتيب العالمي",
mus_t:"الوحدات العسكرية",mus_libya:"وحدات المواطنين الليبيين",c_mu:"الوحدة",c_members:"الأعضاء",c_dmg_today:"الضرر اليوم",
market_t:"السوق: ماذا نشتري وماذا نبيع",market_d:"التوصيات مبنية على انحراف السعر الحالي عن متوسطه. ليست نصيحة مالية.",buy:"يُنصح بالشراء (أقل من المتوسط)",sell:"يُنصح بالبيع (أعلى من المتوسط)",c_item:"السلعة",c_price:"السعر",c_avg:"المتوسط",c_devn:"الانحراف",warming:"ما زلنا نجمع تاريخ الأسعار. التوصيات تظهر بعد ساعات قليلة.",all_prices:"كل الأسعار",
libya_t:"قسم ليبيا",tab_dmg:"ضرر اللاعبين اليومي",tab_don:"التبرعات اليومية",tab_mu:"ضرر الوحدات اليومي",tab_lb:"معارك ليبيا",tab_ar:"الأرشيف",board_d:"الأضرار والتبرعات تُحسب منذ بداية اليوم (UTC). الخطة تُستنتج من المهارات.",citizens:"مواطن",c_dmg:"الضرر اليوم",c_don:"التبرعات اليوم",war:"حرب",eco:"اقتصاد",hybrid:"هجين",don_na:"بيانات التبرعات غير متاحة",empty_board:"لم تُبنَ البيانات بعد.",
won_l:"فوز",lost_l:"خسارة",att_role:"هجوم",def_role:"دفاع",load_more:"عرض المزيد",open_battle:"فتح المعركة",gallery:"معرض الصور",nav_history:"تاريخ ليبيا",nav_learn:"تعلم اللعبة",watch:"شاهد الشرح على يوتيوب",
hist_t:"تاريخ ليبيا في WarEra",learn_t:"تعلم اللعبة",hist:CONTENT.ar.hist,ov:CONTENT.ar.ov},
en:{site:"WarEra Hub",switch:"العربية",nav_home:"Home",nav_battles:"Battles",nav_countries:"Countries",nav_players:"Players",nav_mus:"Units",nav_market:"Market",nav_libya:"Libya",
live:"Live",updated:"Updated",stale:"Data is old",error:"Could not load data",loading:"Loading...",none:"None",
hero_t:"Everything you need in WarEra",hero_d:"Live battles, country rankings, players and military units, and market prices — in one place.",join:"Start playing",discord:"Join Discord",made_by:"Made by",
sec_battles:"Latest battles",sec_explore:"Explore",sec_libya:"Libya section",libya_d:"Citizens board, Libya's battles and archive, Libya's history and a game guide.",
st_countries:"countries",st_battles:"active battles",st_libya:"Libyan citizens",
battles_t:"Active Battles",no_battles:"No matching battles.",only_inv:"Only my country and its allies",all_countries:"All countries",my_country:"My country",set_mine:"Make this my country",attacker:"Attacker",defender:"Defender",round:"Round",rounds:"Rounds",points:"Points",started:"Started",ally:"ALLY",involved:"INVOLVED",open_game:"Open in game",top_hits:"Top hitters",
countries_t:"Countries",search:"Search...",c_rank:"#",c_country:"Country",c_active:"Active",c_pop:"Population",c_dev:"Development",r_dev:"Development rank",r_weekly:"Weekly damage rank",r_wealth:"Wealth rank",r_damage:"Total damage rank",
c_inc:"Daily income",c_gov:"Government",c_unrest:"Unrest",c_tax:"Taxes",tax_income:"Income tax",tax_market:"Market tax",tax_manager:"Manager tax",c_ranks:"World ranks",c_alliance:"Alliance",c_allies:"Allies",c_wars:"At war with",c_gov_t:"Government",president:"President",vice:"Vice President",congress:"Congress members",
minOfEconomy:"Minister of Economy",minOfForeignAffairs:"Minister of Foreign Affairs",minOfDefense:"Minister of Defense",minOfInterior:"Minister of Interior",advisor:"Advisor",federation:"Federation",republic:"Republic",monarchy:"Monarchy",dictatorship:"Dictatorship",country_battles:"This country's battles",
players_t:"Players",players_d:"Search Libyan citizens and the world ranking lists.",no_results:"No results.",rank_unavail:"This list is not available right now.",
r_weeklyUserDamages:"Weekly player damage",r_userDamages:"Total player damage",r_userLevel:"Top levels",r_userWealth:"Richest players",r_userBounty:"Top bounties",r_weeklyMuDamages:"Weekly unit damage",r_muDamages:"Total unit damage",r_weeklyCountryDamages:"Weekly country damage",r_countryDamages:"Total country damage",
c_player:"Player",c_value:"Value",c_level:"Level",c_build:"Build",c_source:"Source",src_libya:"Libyan citizen",src_rank:"World ranking",
mus_t:"Military Units",mus_libya:"Units of Libyan citizens",c_mu:"Unit",c_members:"Members",c_dmg_today:"Damage today",
market_t:"Market: what to buy and sell",market_d:"Recommendations compare the current price with its recent average. Not financial advice.",buy:"Recommended to buy (below average)",sell:"Recommended to sell (above average)",c_item:"Item",c_price:"Price",c_avg:"Average",c_devn:"Deviation",warming:"Still collecting price history. Recommendations appear after a few hours.",all_prices:"All prices",
libya_t:"Libya Section",tab_dmg:"Daily player damage",tab_don:"Daily donations",tab_mu:"Daily unit damage",tab_lb:"Libya battles",tab_ar:"Archive",board_d:"Damage and donations count from the start of the day (UTC). Build is inferred from skills.",citizens:"citizens",c_dmg:"Damage today",c_don:"Donations today",war:"War",eco:"Eco",hybrid:"Hybrid",don_na:"Donation data unavailable",empty_board:"Data not built yet.",
won_l:"Won",lost_l:"Lost",att_role:"Attacking",def_role:"Defending",load_more:"Load more",open_battle:"Open battle",gallery:"Gallery",nav_history:"Libya's history",nav_learn:"Learn the game",watch:"Watch the explainer on YouTube",
hist_t:"Libya's History in WarEra",learn_t:"Learn the Game",hist:CONTENT.en.hist,ov:CONTENT.en.ov}};
let lang='ar';try{lang=localStorage.getItem('wh_lang')||'ar'}catch(e){}
const t=k=>I18N[lang][k]??k;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>typeof n==='number'&&isFinite(n)?n.toLocaleString('en-US',{maximumFractionDigits:2}):'—';
const $=s=>document.querySelector(s);
const HEX=/^[a-f0-9]{24}$/;
const flag=c=>/^[a-z]{2,3}$/.test(c||'')?`<img class="flag" src="https://flagcdn.com/w40/${c}.png" alt="" loading="lazy" referrerpolicy="no-referrer">`:'';
const uLink=(id,n)=>HEX.test(id||'')?`<a href="https://app.warera.io/user/${id}" target="_blank" rel="noopener">${esc(n||id.slice(-6))}</a>`:esc(n||'—');
const mine=()=>{try{return localStorage.getItem('wh_country')||'all'}catch(e){return'all'}};
const setMine=v=>{try{localStorage.setItem('wh_country',v)}catch(e){}};

let D={},CT={};
const cn=id=>(CT[id]&&CT[id].name)||'?', cc=id=>(CT[id]&&CT[id].code)||'';
const cLink=id=>CT[id]?`<a href="country.html?c=${id}">${flag(cc(id))}${esc(cn(id))}</a>`:'?';
async function load(n){const r=await fetch('data/'+n+'.json?_='+Math.floor(Date.now()/30000));if(!r.ok)throw new Error(n+' '+r.status);return r.json()}
let lastStatus=null;
function setStatus(ok,ts){lastStatus=[ok,ts];const s=$('#status');if(!s)return;
 const old=ts&&Date.now()-ts>45*60000;
 s.innerHTML=`<span class="dot ${ok&&!old?'':'err'}"></span><span>${!ok?t('error'):(old?t('stale')+' · ':t('live')+' · ')+t('updated')+': '+new Date(ts||Date.now()).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</span>`}
async function fetchAll(files){
 const res=await Promise.allSettled(files.map(load));let ts=0,ok=false;
 res.forEach((r,i)=>{if(r.status==='fulfilled'){D[files[i]]=r.value;ok=true;if(r.value.updated&&r.value.updated>ts)ts=r.value.updated}});
 if(D.countries)CT=D.countries.countries||{};
 return{ok,ts}}
function poll(page){const run=async()=>{try{const r=await fetchAll(page.files);page.render();setStatus(r.ok,r.ts)}catch(e){console.error(e);setStatus(false)}};
 run();setInterval(()=>{if(!document.hidden)run()},60000)}

function ago(ts){const m=Math.floor((Date.now()-new Date(ts))/60000);if(!(m>=0))return'—';const d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60,A=lang==='ar';
 return(d?d+(A?'ي ':'d '):'')+(h?h+(A?'س ':'h '):'')+mm+(A?'د':'m')}
const dateOnly=ts=>ts?new Date(ts).toLocaleDateString('en-GB'):'—';
const gameLink=id=>HEX.test(String(id))?`https://app.warera.io/battle/${id}`:'#';
const alliesOf=id=>new Set((CT[id]&&CT[id].allies)||[]);

function hitters(list){return list&&list.length?list.map(h=>uLink(h.id,h.name)+' '+fmt(h.dmg)).join(' · '):'—'}
function battleCard(b,sel){
 let tag='',cls='';
 if(sel&&sel!=='all'){if(b.att===sel||b.def===sel){tag=`<span class="tag">${t('involved')}</span>`;cls='mine'}else{const al=alliesOf(sel);if(al.has(b.att)||al.has(b.def)){tag=`<span class="tag">${t('ally')}</span>`;cls='mine'}}}
 return `<div class="battle ${cls}"><div class="bh"><span>#${esc(String(b.id).slice(-4).toUpperCase())}${b.round?` · ${t('round')} ${esc(b.round)}`:''} ${tag}</span><a href="${gameLink(b.id)}" target="_blank" rel="noopener">${t('open_game')}</a></div>
 <div class="bb"><div class="side att"><div class="n">${flag(cc(b.att))}<span>${esc(cn(b.att))}</span></div><div class="role">${t('attacker')}</div><div class="s">${fmt(b.attDmg)}</div><div class="note">${t('points')}: ${fmt(b.attPts)}</div></div>
 <div class="vs"><div class="score"><span class="att">${fmt(b.attWon)}</span><i>-</i><span class="def">${fmt(b.defWon)}</span></div><div class="note">${t('rounds')}</div></div>
 <div class="side def"><div class="n">${flag(cc(b.def))}<span>${esc(cn(b.def))}</span></div><div class="role">${t('defender')}</div><div class="s">${fmt(b.defDmg)}</div><div class="note">${t('points')}: ${fmt(b.defPts)}</div></div></div>
 ${b.startedAt?`<div class="clock">⏱ ${t('started')} ${ago(b.startedAt)}</div>`:''}
 ${b.hitters&&(b.hitters.att.length||b.hitters.def.length)?`<div class="hit">${t('top_hits')}: <span style="color:var(--att)">${hitters(b.hitters.att)}</span> | <span style="color:var(--def)">${hitters(b.hitters.def)}</span></div>`:''}</div>`}
function filterBattles(list,sel){
 const al=sel&&sel!=='all'?alliesOf(sel):null;
 let r=list.slice();
 const inv=b=>al&&(b.att===sel||b.def===sel||al.has(b.att)||al.has(b.def));
 if(al&&!lastShowAll)r=r.filter(inv);
 return r.sort((a,b)=>(inv(b)-inv(a))||((b.attDmg+b.defDmg)-(a.attDmg+a.defDmg)))}
let lastShowAll=false;
const loader=()=>`<div class="loader">${t('loading')}</div>`;
const badge=m=>m?`<span class="tag ${m}">${t(m)}</span>`:'—';
function countrySelect(el,val,fn){el.innerHTML=`<option value="all">${t('all_countries')}</option>`+Object.values(CT).filter(c=>c.name).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');el.value=val;el.onchange=()=>fn(el.value)}
function table(heads,rows){return `<div class="tw"><table><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.join('')}</table></div>`}

const PAGES={
home:{files:['battles','countries','libya'],render(){
 const el=$('#battles');const b=D.battles;
 $('#stats').innerHTML=[['st_countries',Object.keys(CT).length],['st_battles',b&&b.battles.length],['st_libya',D.libya&&D.libya.citizens]].map(([k,v])=>`<div class="stat"><b>${fmt(v)}</b><span>${t(k)}</span></div>`).join('');
 if(!b){el.innerHTML=loader();return}
 const l=b.battles.slice().sort((x,y)=>(y.attDmg+y.defDmg)-(x.attDmg+x.defDmg)).slice(0,4);
 el.innerHTML=l.length?l.map(x=>battleCard(x,mine())).join(''):`<div class="empty">${t('no_battles')}</div>`}},
battles:{files:['battles','countries'],sel:null,render(){
 const el=$('#battles'),sl=$('#sel');if(!D.battles){el.innerHTML=loader();return}
 if(this.sel===null)this.sel=mine();
 if(!sl.dataset.init||sl.dataset.lang!==lang){countrySelect(sl,this.sel,v=>{this.sel=v;this.render()});sl.dataset.init=1;sl.dataset.lang=lang}
 const only=$('#only');only.checked=this.only!==false;only.onchange=()=>{this.only=only.checked;this.render()};
 lastShowAll=!(this.only!==false);
 const l=filterBattles(D.battles.battles,this.sel);
 const ms=$('#mineb');ms.hidden=this.sel==='all'||this.sel===mine();ms.onclick=()=>{setMine(this.sel);this.render()};
 el.innerHTML=l.length?l.map(x=>battleCard(x,this.sel)).join(''):`<div class="empty">${t('no_battles')}</div>`}},
countries:{files:['countries'],key:'active',q:'',render(){
 const el=$('#ctable');if(!D.countries){el.innerHTML=loader();return}
 const q=$('#q');if(!q.dataset.init){q.oninput=()=>{this.q=q.value.toLowerCase();this.render()};q.dataset.init=1}
 const K={active:c=>c.active,pop:c=>c.pop,dev:c=>c.dev,name:c=>c.name};
 let l=Object.values(CT).filter(c=>c.name&&c.name.toLowerCase().includes(this.q));
 l.sort((a,b)=>this.key==='name'?a.name.localeCompare(b.name):(K[this.key](b)??-1)-(K[this.key](a)??-1));
 const th=(k,l)=>`<span class="s" data-k="${k}" style="cursor:pointer">${l}${this.key===k?' ▾':''}</span>`;
 el.innerHTML=table(['#',th('name',t('c_country')),th('active',t('c_active')),th('pop',t('c_pop')),th('dev',t('c_dev')),t('r_dev'),t('r_weekly'),t('r_wealth')],
  l.map((c,i)=>`<tr><td class="rank">${i+1}</td><td>${cLink(c.id)}</td><td class="num">${fmt(c.active)}</td><td class="num">${fmt(c.pop)}</td><td class="num">${fmt(c.dev)}</td><td class="num">${c.ranks&&c.ranks.dev?'#'+fmt(c.ranks.dev.r):'—'}</td><td class="num">${c.ranks&&c.ranks.weekly?'#'+fmt(c.ranks.weekly.r):'—'}</td><td class="num">${c.ranks&&c.ranks.wealth?'#'+fmt(c.ranks.wealth.r):'—'}</td></tr>`));
 el.querySelectorAll('[data-k]').forEach(s=>s.onclick=()=>{this.key=s.dataset.k;this.render()})}},
country:{files:['countries','battles'],render(){
 const el=$('#cdata');if(!D.countries){el.innerHTML=loader();return}
 const id=new URLSearchParams(location.search).get('c')||LY,c=CT[id];
 if(!c){el.innerHTML=`<div class="empty">${t('no_results')}</div>`;return}
 const st=(v,l)=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`;
 const chips=a=>a&&a.length?a.map(i=>`<a class="chip" href="country.html?c=${i}">${flag(cc(i))}${esc(cn(i))}</a>`).join(''):`<span class="note">${t('none')}</span>`;
 const rkv=(r,l)=>r?st('#'+fmt(r.r),l):'';
 const tx=c.taxes||{};const who=p=>p&&p.name?uLink(p.id,p.name):t('none');
 $('#ctitle').innerHTML=flag(c.code)+esc(c.name);
 const bl=D.battles?D.battles.battles.filter(b=>b.att===id||b.def===id):[];
 el.innerHTML=`<div class="bar"><button id="setm">${t('set_mine')}</button></div><div class="grid g3">${st(fmt(c.active),t('c_active'))}${st(fmt(c.pop),t('c_pop'))}${st(fmt(c.dev),t('c_dev'))}${st(fmt(c.income),t('c_inc'))}${st(esc(I18N[lang][c.gov]||c.gov||'—'),t('c_gov'))}${st(c.unrest?fmt(c.unrest.bar)+' / '+fmt(c.unrest.max):'—',t('c_unrest'))}</div>
 <div class="box" style="margin-top:18px"><h2>${t('c_tax')}</h2><div class="grid g3">${st(fmt(tx.income)+'%',t('tax_income'))}${st(fmt(tx.market)+'%',t('tax_market'))}${st(fmt(tx.manager)+'%',t('tax_manager'))}</div></div>
 <div class="box"><h2>${t('c_ranks')}</h2><div class="grid g3">${rkv(c.ranks.dev,t('r_dev'))}${rkv(c.ranks.weekly,t('r_weekly'))}${rkv(c.ranks.wealth,t('r_wealth'))}${rkv(c.ranks.damage,t('r_damage'))}</div></div>
 <div class="box"><h2>${t('c_alliance')}</h2><div class="chips">${c.alliance&&c.alliance.name?`<span class="chip">${esc(c.alliance.name)}</span>`:`<span class="note">${t('none')}</span>`}</div>
 <h2 style="margin-top:14px">${t('c_allies')}</h2><div class="chips">${chips(c.allies)}</div><h2 style="margin-top:14px">${t('c_wars')}</h2><div class="chips">${chips(c.wars)}</div></div>
 <div class="box"><h2>${t('c_gov_t')}</h2><table><tr><td>${t('president')}</td><td>${who(c.president)}</td></tr><tr><td>${t('vice')}</td><td>${who(c.vice)}</td></tr>
 ${(c.ministers||[]).map(m=>`<tr><td>${esc(m.customTitle||I18N[lang][m.title]||m.title||'')}</td><td>${who(m)}</td></tr>`).join('')}<tr><td>${t('congress')}</td><td class="num">${fmt(c.congress)}</td></tr></table></div>
 <div class="box"><h2>${t('country_battles')}</h2>${bl.length?bl.map(b=>battleCard(b,id)).join(''):`<div class="empty">${t('no_battles')}</div>`}</div>`;
 $('#setm').onclick=()=>setMine(id)}},
players:{files:['libya','rankings','countries'],tab:null,q:'',render(){
 const el=$('#ptable'),R=D.rankings;if(!D.libya&&!R){el.innerHTML=loader();return}
 const q=$('#q');if(!q.dataset.init){q.oninput=()=>{this.q=q.value.toLowerCase();this.render()};q.dataset.init=1}
 const lists=R?Object.keys(R.lists).filter(k=>k.startsWith('user')):[];
 if(!this.tab)this.tab=lists[0]||'libya';
 $('#ptabs').innerHTML=lists.concat('libya').map(k=>`<button class="tab ${this.tab===k?'on':''}" data-t="${k}">${k==='libya'?t('src_libya'):t('r_'+k)}</button>`).join('');
 document.querySelectorAll('#ptabs .tab').forEach(b=>b.onclick=()=>{this.tab=b.dataset.t;this.render()});
 if(this.q){ // search across Libyan citizens + every loaded ranking
  const seen=new Map();
  (D.libya?D.libya.players:[]).forEach(p=>seen.set(p.id,{id:p.id,name:p.name,src:'src_libya',level:p.level,mode:p.mode}));
  lists.forEach(k=>R.lists[k].forEach(x=>{if(x.id&&!seen.has(x.id))seen.set(x.id,{id:x.id,name:x.name,src:'src_rank'})}));
  const r=[...seen.values()].filter(p=>p.name&&p.name.toLowerCase().includes(this.q)).slice(0,60);
  el.innerHTML=r.length?table([t('c_player'),t('c_level'),t('c_build'),t('c_source')],r.map(p=>`<tr><td>${uLink(p.id,p.name)}</td><td class="num">${fmt(p.level)}</td><td>${badge(p.mode)}</td><td>${t(p.src)}</td></tr>`)):`<div class="empty">${t('no_results')}</div>`;return}
 if(this.tab==='libya'){const l=(D.libya?D.libya.players:[]).slice().sort((a,b)=>b.totalDamage-a.totalDamage).slice(0,100);
  el.innerHTML=l.length?table([t('c_rank'),t('c_player'),t('c_level'),t('c_build'),t('c_value')],l.map((p,i)=>`<tr><td class="rank">${i+1}</td><td>${uLink(p.id,p.name)}</td><td class="num">${fmt(p.level)}</td><td>${badge(p.mode)}</td><td class="num">${fmt(p.totalDamage)}</td></tr>`)):`<div class="empty">${t('empty_board')}</div>`;return}
 const l=R.lists[this.tab]||[];
 el.innerHTML=l.length?table([t('c_rank'),t('c_player'),t('c_value')],l.map((x,i)=>`<tr><td class="rank">${x.rank??i+1}</td><td>${uLink(x.id,x.name)}</td><td class="num">${fmt(x.value)}</td></tr>`)):`<div class="empty">${t('rank_unavail')}</div>`}},
mus:{files:['libya','rankings'],render(){
 const el=$('#mtable');if(!D.libya&&!D.rankings){el.innerHTML=loader();return}
 const R=D.rankings,ml=R?Object.keys(R.lists).filter(k=>/Mu/.test(k)):[];
 const mu=id=>HEX.test(id||'')?`https://app.warera.io/mu/${id}`:'#';
 let h='';
 ml.forEach(k=>{const l=R.lists[k];h+=`<div class="box"><h2>${t('r_'+k)}</h2>${l.length?table([t('c_rank'),t('c_mu'),t('c_value')],l.map((x,i)=>`<tr><td class="rank">${x.rank??i+1}</td><td><a href="${mu(x.id)}" target="_blank" rel="noopener">${esc(x.name||x.id)}</a></td><td class="num">${fmt(x.value)}</td></tr>`)):`<div class="empty">${t('rank_unavail')}</div>`}</div>`});
 if(!ml.length)h+=`<div class="box"><div class="empty">${t('rank_unavail')}</div></div>`;
 const L=D.libya?D.libya.mu.slice().sort((a,b)=>b.dailyDamage-a.dailyDamage).slice(0,50):[];
 h+=`<div class="box"><h2>${t('mus_libya')}</h2>${table([t('c_rank'),t('c_mu'),t('c_members'),t('c_dmg_today')],L.map((x,i)=>`<tr><td class="rank">${i+1}</td><td><a href="${mu(x.id)}" target="_blank" rel="noopener">${esc(x.name)}</a></td><td class="num">${fmt(x.members)}</td><td class="num">${fmt(x.dailyDamage)}</td></tr>`))}</div>`;
 el.innerHTML=h}},
market:{files:['market'],render(){const d=D.market,el=$('#reco');if(!d){el.innerHTML=loader();return}
 const tb=r=>r.length?table([t('c_item'),t('c_price'),t('c_avg'),t('c_devn')],r.map(x=>`<tr><td>${esc(x.item)}</td><td class="num">${fmt(x.price)}</td><td class="num">${fmt(x.avg)}</td><td class="num">${(x.dev*100).toFixed(1)}%</td></tr>`)):`<div class="empty">—</div>`;
 el.innerHTML=(d.warming?`<p class="note">⏳ ${t('warming')}</p>`:'')+`<div class="grid g2"><div class="box"><h2>🟢 ${t('buy')}</h2>${tb(d.buy)}</div><div class="box"><h2>🔴 ${t('sell')}</h2>${tb(d.sell)}</div></div>`;
 $('#allp').innerHTML=table([t('c_item'),t('c_price')],Object.entries(d.prices||{}).sort().map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${fmt(v)}</td></tr>`))}},
libya:{files:['libya','battles','archive_ly','countries'],tab:'dmg',shown:20,render(){
 const el=$('#lbody');document.querySelectorAll('#ltabs .tab').forEach(b=>{b.classList.toggle('on',b.dataset.t===this.tab);b.onclick=()=>{this.tab=b.dataset.t;this.render()}});
 const L=D.libya;
 if(this.tab==='lb'){if(!D.battles){el.innerHTML=loader();return}lastShowAll=false;
  const l=filterBattles(D.battles.battles,LY).filter(b=>b.att===LY||b.def===LY||alliesOf(LY).has(b.att)||alliesOf(LY).has(b.def));
  el.innerHTML=l.length?l.map(b=>battleCard(b,LY)).join(''):`<div class="empty">${t('no_battles')}</div>`;return}
 if(this.tab==='ar'){const A=D.archive_ly;if(!A){el.innerHTML=loader();return}
  const rows=A.battles.slice(0,this.shown).map(b=>{const me=b.att===LY?'att':'def',opp=me==='att'?b.def:b.att;const won=b.wonBy?b.wonBy===(me==='att'?'attacker':'defender'):null;
   const lr=me==='att'?b.attWon:b.defWon,or=me==='att'?b.defWon:b.attWon,ld=me==='att'?b.attDmg:b.defDmg,od=me==='att'?b.defDmg:b.attDmg;
   return `<div class="battle"><div class="bh"><span>${won===null?'':`<span class="tag ${won?'win':'lose'}">${t(won?'won_l':'lost_l')}</span> `}${t(me==='att'?'att_role':'def_role')} · ${dateOnly(b.endedAt)}</span><a href="${gameLink(b.id)}" target="_blank" rel="noopener">${t('open_battle')} #${esc(String(b.id).slice(-4).toUpperCase())}</a></div>
   <div class="bb"><div class="side ${me}"><div class="n">${flag('ly')}Libya</div><div class="s">${fmt(ld)}</div></div><div class="vs"><div class="score"><span>${fmt(lr)}</span><i>-</i><span>${fmt(or)}</span></div><div class="note">${t('rounds')}</div></div><div class="side ${me==='att'?'def':'att'}"><div class="n">${flag(cc(opp))}${esc(cn(opp))}</div><div class="s">${fmt(od)}</div></div></div></div>`}).join('');
  el.innerHTML=rows+(A.battles.length>this.shown?`<button id="more" class="btn">${t('load_more')}</button>`:'')+`<h2 style="margin-top:28px">${t('gallery')}</h2><div class="arch">${GAL.map(u=>`<img src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer">`).join('')}</div>`;
  const m=$('#more');if(m)m.onclick=()=>{this.shown+=20;this.render()};return}
 if(!L||!L.players){el.innerHTML=loader();return}
 $('#meta').textContent=`${fmt(L.citizens)} ${t('citizens')}`;
 if(this.tab==='mu'){const r=L.mu.slice().sort((a,b)=>b.dailyDamage-a.dailyDamage).slice(0,50);
  el.innerHTML=table([t('c_rank'),t('c_mu'),t('c_members'),t('c_dmg')],r.map((x,i)=>`<tr><td class="rank">${i+1}</td><td><a href="https://app.warera.io/mu/${esc(x.id)}" target="_blank" rel="noopener">${esc(x.name)}</a></td><td class="num">${fmt(x.members)}</td><td class="num">${fmt(x.dailyDamage)}</td></tr>`));return}
 const key=this.tab==='dmg'?'dailyDamage':'dailyDonations';
 const r=L.players.slice().sort((a,b)=>(b[key]||0)-(a[key]||0)).slice(0,100);
 el.innerHTML=(this.tab==='don'&&!L.donOk?`<p class="note">${t('don_na')}</p>`:'')+table([t('c_rank'),t('c_player'),t('c_level'),t('c_build'),this.tab==='dmg'?t('c_dmg'):t('c_don')],r.map((p,i)=>`<tr><td class="rank">${i+1}</td><td>${uLink(p.id,p.name)}</td><td class="num">${fmt(p.level)}</td><td>${badge(p.mode)}</td><td class="num">${fmt(p[key])}</td></tr>`))}},
history:{files:[],render(){}},learn:{files:[],render(){}}};
const GAL=['N3tiusR','VrCbXV4','VxVsXyk','qPyup0S','6N6nfT6','jVi31J2','z7nXSIp','htlCsC1'].map(x=>`https://i.imgur.com/${x}.jpg`);

function staticText(){
 const o=$('#overview');if(o)o.innerHTML=t('ov').map(([a,b])=>`<article class="card"><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join('')}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});
 document.querySelectorAll('[data-h]').forEach(e=>{e.innerHTML=t(e.dataset.h)});
 document.querySelectorAll('[data-ph]').forEach(e=>{e.placeholder=t(e.dataset.ph)});
 const b=$('#lang');if(b)b.textContent=t('switch');
 const n=document.body.dataset.page;document.title=t('site')+' — '+t('nav_'+(n==='country'?'countries':n))
 staticText();if(window.PAGE)PAGE.render();if(lastStatus)setStatus(...lastStatus)}
document.addEventListener('DOMContentLoaded',()=>{
 const name=document.body.dataset.page;window.PAGE=PAGES[name]||{files:[],render(){}};
 $('#lang')?.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('wh_lang',lang)}catch(e){}applyLang()});
 applyLang();if(PAGE.files.length)poll(PAGE)});
