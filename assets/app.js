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
sort_all:"كل المعارك",sort_latest:"أحدث المعارك",sort_oldest:"أقدم المعارك",sort_top:"أكبر المعارك",top_damage:"أعلى ضرر",unknown:"غير معروفة",
c_pop2:"السكان النشطون",c_weekly:"ضرر الأسبوع",c_total:"الضرر الكلي",ord_top:"الأعلى",ord_low:"الأدنى",sugg:"اقتراحات",c_country2:"الدولة",players_n:"لاعب في الفهرس",
tl_t:"الجدول الزمني",tl_d:"أحداث تجري الآن في أنحاء الخريطة",tl_alliances:"التحالفات",tl_wars:"الحروب",tl_battles:"المعارك",tl_gov:"الحكومات",events:"حدث",today:"اليوم",yesterday:"أمس",no_events:"لا أحداث بعد. تظهر الأحداث بعد التحديث التالي.",
ev_alliance_join:"انضمت {c} إلى {n}",ev_alliance_join0:"انضمت {c} إلى تحالف",ev_alliance_leave:"غادرت {c} {n}",ev_alliance_leave0:"غادرت {c} التحالف",ev_ally_new:"{c} و{o} أصبحتا حليفتين",ev_ally_end:"انتهى التحالف بين {c} و{o}",ev_war_start:"{c} في حرب مع {o}",ev_war_end:"انتهت الحرب بين {c} و{o}",ev_gov_type:"{c} غيّرت نظام الحكم إلى {to}",ev_president:"{u} أصبح رئيس {c}",ev_president0:"رئيس جديد لـ {c}",ev_battle_start:"{c} تهاجم {o}",ev_battle_end:"انتهت معركة {c} ضد {o}",ev_battle_end_w:"{w} فازت في معركة {c} ضد {o}",
mk_up:"أكثر ارتفاعاً في السعر",mk_down:"أكثر انخفاضاً في السعر",mk_traded:"الأكثر تداولاً مؤخراً",mk_change:"التغيّر",mk_hours:"مقارنة بقبل {h} ساعة",mk_need:"نجمع تاريخ الأسعار. يظهر التغيّر بعد 6 ساعات.",c_qty:"الكمية",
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
sort_all:"All battles",sort_latest:"Latest battles",sort_oldest:"Oldest battles",sort_top:"Top battles",top_damage:"Top damage",unknown:"Unknown",
c_pop2:"Active population",c_weekly:"Weekly damage",c_total:"Total damage",ord_top:"Top",ord_low:"Lower",sugg:"Suggestions",c_country2:"Country",players_n:"players indexed",
tl_t:"Timeline",tl_d:"Live feed of what's happening across the map",tl_alliances:"Alliances",tl_wars:"Wars",tl_battles:"Battles",tl_gov:"Governments",events:"events",today:"Today",yesterday:"Yesterday",no_events:"No events yet. They appear after the next update.",
ev_alliance_join:"{c} joined {n}",ev_alliance_join0:"{c} joined an alliance",ev_alliance_leave:"{c} left {n}",ev_alliance_leave0:"{c} left its alliance",ev_ally_new:"{c} and {o} became allies",ev_ally_end:"{c} and {o} are no longer allies",ev_war_start:"{c} is at war with {o}",ev_war_end:"The war between {c} and {o} ended",ev_gov_type:"{c} changed its government to {to}",ev_president:"{u} became president of {c}",ev_president0:"{c} has a new president",ev_battle_start:"{c} attacked {o}",ev_battle_end:"The battle of {c} vs {o} ended",ev_battle_end_w:"{w} won the battle of {c} vs {o}",
mk_up:"Biggest price rises",mk_down:"Biggest price drops",mk_traded:"Most traded recently",mk_change:"Change",mk_hours:"vs {h} hours ago",mk_need:"Collecting price history. Changes appear after 6 hours.",c_qty:"Quantity",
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
const cn=id=>(CT[id]&&CT[id].name)||(t('unknown')+(id?' #'+String(id).slice(-4):'')), cc=id=>(CT[id]&&CT[id].code)||'';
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

const topLine=x=>x?`${uLink(x.id,x.name)} <b>${fmt(x.dmg)}</b>`:'—';
function battleCard(b){
 const tp=b.top||{};
 return `<div class="battle"><div class="bh"><span>#${esc(String(b.id).slice(-4).toUpperCase())}${b.round?` · ${t('round')} ${esc(b.round)}`:''}</span><a href="${gameLink(b.id)}" target="_blank" rel="noopener">${t('open_game')}</a></div>
 <div class="bb"><div class="side att"><div class="n">${flag(cc(b.att))}<span>${esc(cn(b.att))}</span></div><div class="note">${t('points')}: ${fmt(b.attPts)}</div><div class="role">${t('attacker')}</div><div class="s">${fmt(b.attDmg)}</div><div class="td">${t('top_damage')}: ${topLine(tp.att)}</div></div>
 <div class="vs"><div class="score"><span class="att">${fmt(b.attWon)}</span><i>-</i><span class="def">${fmt(b.defWon)}</span></div><div class="note">${t('rounds')}</div>${b.startedAt?`<div class="clock">⏱ ${t('started')} ${ago(b.startedAt)}</div>`:''}</div>
 <div class="side def"><div class="n">${flag(cc(b.def))}<span>${esc(cn(b.def))}</span></div><div class="note">${t('points')}: ${fmt(b.defPts)}</div><div class="role">${t('defender')}</div><div class="s">${fmt(b.defDmg)}</div><div class="td">${t('top_damage')}: ${topLine(tp.def)}</div></div></div></div>`}
const total=b=>(b.attDmg||0)+(b.defDmg||0), started=b=>Date.parse(b.startedAt)||0;
function sortBattles(list,mode){const l=list.slice();
 if(mode==='latest')l.sort((a,b)=>started(b)-started(a));else if(mode==='oldest')l.sort((a,b)=>started(a)-started(b));else if(mode==='top')l.sort((a,b)=>total(b)-total(a));
 return l}
const loader=()=>`<div class="loader">${t('loading')}</div>`;
const badge=m=>m?`<span class="tag ${m}">${t(m)}</span>`:'—';
function countrySelect(el,val,fn){el.innerHTML=`<option value="all">${t('all_countries')}</option>`+Object.values(CT).filter(c=>c.name).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');el.value=val;el.onchange=()=>fn(el.value)}
function table(heads,rows){return `<div class="tw"><table><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.join('')}</table></div>`}

const evCat=k=>/^alliance|^ally/.test(k)?'alliance':/^war/.test(k)?'war':/^battle/.test(k)?'battle':'gov';
const TLC={alliance:['tl_alliances','#8b8bff'],war:['tl_wars','#ff5a5f'],battle:['tl_battles','#f5b942'],gov:['tl_gov','#3ecf8e']};
function evText(e){const c=id=>`<b>${flag(cc(id))}${esc(cn(id))}</b>`;
 const f=(k,o)=>t(k).replace(/\{(\w+)\}/g,(m,x)=>o[x]??'');
 switch(e.k){
  case 'alliance_join':case 'alliance_leave':return f(e.n?'ev_'+e.k:'ev_'+e.k+'0',{c:c(e.c),n:'<b>'+esc(e.n)+'</b>'});
  case 'ally_new':case 'ally_end':case 'war_start':case 'war_end':return f('ev_'+e.k,{c:c(e.c),o:c(e.o)});
  case 'gov_type':return f('ev_gov_type',{c:c(e.c),to:'<b>'+esc(I18N[lang][e.to]||e.to)+'</b>'});
  case 'president':return f(e.u?'ev_president':'ev_president0',{c:c(e.c),u:'<b>'+esc(e.u)+'</b>'});
  case 'battle_start':return `<a href="${gameLink(e.id)}" target="_blank" rel="noopener" style="color:inherit">${f('ev_battle_start',{c:c(e.a),o:c(e.d)})}</a>`;
  case 'battle_end':return `<a href="${gameLink(e.id)}" target="_blank" rel="noopener" style="color:inherit">${f(e.w?'ev_battle_end_w':'ev_battle_end',{c:c(e.a),o:c(e.d),w:e.w?c(e.w):''})}</a>`;
 }return ''}
const dayKey=ts=>new Date(ts).toLocaleDateString('en-CA');
function timeline(el,day,setDay){
 const ev=(D.events&&D.events.events||[]).slice().sort((a,b)=>b.t-a.t);
 if(!ev.length){el.innerHTML=`<div class="empty">${t('no_events')}</div>`;return}
 const days=[...new Set(ev.map(e=>dayKey(e.t)))].slice(0,8);
 if(!day||!days.includes(day))day=days[0];
 const lab=(k,i)=>i===0&&k===dayKey(Date.now())?t('today'):k===dayKey(Date.now()-864e5)?t('yesterday'):new Date(k+'T12:00:00').toLocaleDateString(lang==='ar'?'ar':'en-GB',{weekday:'short',day:'numeric'});
 let h=`<div class="tabs tl">${days.map((k,i)=>`<button class="tab ${k===day?'on':''}" data-d="${k}">${lab(k,i)}<br><small>${ev.filter(e=>dayKey(e.t)===k).length} ${t('events')}</small></button>`).join('')}</div>`;
 const de=ev.filter(e=>dayKey(e.t)===day);
 for(const [cat,[key,col]] of Object.entries(TLC)){const l=de.filter(e=>evCat(e.k)===cat);if(!l.length)continue;
  h+=`<div class="tlh" style="--c:${col}"><i></i>${t(key)} <span>${l.length}</span></div>`+l.slice(0,15).map(e=>`<div class="tle"><span>${evText(e)}</span><time>${new Date(e.t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</time></div>`).join('')+(l.length>15?`<div class="note">+${l.length-15}</div>`:'')}
 el.innerHTML=h;el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>setDay(b.dataset.d))}
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function fuzzy(list,q,max){q=q.toLowerCase().trim();if(!q)return[];const out=[];
 for(const p of list){const n=p[1].toLowerCase();let s;const i=n.indexOf(q);
  if(i===0)s=0;else if(i>0)s=1+i/100;else{let k=0;for(const ch of n){if(ch===q[k])k++;if(k===q.length)break}s=k===q.length?3:99}
  if(s<99)out.push([s+n.length/1000,p])}
 out.sort((a,b)=>a[0]-b[0]);
 if(out.length<max&&q.length>=3){const seen=new Set(out.map(x=>x[1][0])),extra=[];
  for(const p of list){if(seen.has(p[0]))continue;const n=p[1].toLowerCase(),d=lev(n.slice(0,q.length+1),q);if(d<=2)extra.push([10+d+n.length/1000,p]);if(extra.length>300)break}
  extra.sort((a,b)=>a[0]-b[0]);out.push(...extra)}
 return out.slice(0,max).map(x=>x[1])}

const PAGES={
home:{files:['battles','countries','libya','events'],day:null,render(){
 const el=$('#battles'),b=D.battles;
 $('#stats').innerHTML=[['st_countries',Object.keys(CT).length],['st_battles',b&&b.battles.length],['st_libya',D.libya&&D.libya.citizens]].map(([k,v])=>`<div class="stat"><b>${fmt(v)}</b><span>${t(k)}</span></div>`).join('');
 if(!b){el.innerHTML=loader()}else{const l=sortBattles(b.battles,'top').slice(0,4);el.innerHTML=l.length?l.map(battleCard).join(''):`<div class="empty">${t('no_battles')}</div>`}
 timeline($('#timeline'),this.day,d=>{this.day=d;this.render()})}},
battles:{files:['battles','countries'],sort:'all',sel:'all',render(){
 const el=$('#battles'),sl=$('#sel'),so=$('#sort');if(!D.battles){el.innerHTML=loader();return}
 if(so.dataset.lang!==lang){so.innerHTML=['all','latest','oldest','top'].map(k=>`<option value="${k}">${t('sort_'+k)}</option>`).join('');so.value=this.sort;so.dataset.lang=lang;so.onchange=()=>{this.sort=so.value;this.render()}}
 if(sl.dataset.lang!==lang||sl.options.length<2){countrySelect(sl,this.sel,v=>{this.sel=v;this.render()});sl.dataset.lang=lang}
 let l=D.battles.battles;if(this.sel!=='all')l=l.filter(b=>b.att===this.sel||b.def===this.sel);
 l=sortBattles(l,this.sort);
 el.innerHTML=l.length?l.map(battleCard).join(''):`<div class="empty">${t('no_battles')}</div>`}},
countries:{files:['countries'],key:'pop',q:'',render(){
 const el=$('#ctable');if(!D.countries){el.innerHTML=loader();return}
 const q=$('#q');if(!q.dataset.init){q.oninput=()=>{this.q=q.value.toLowerCase();this.render()};q.dataset.init=1}
 const rv=(c,k)=>c.ranks&&c.ranks[k]?c.ranks[k].v:null;
 const K={pop:c=>c.active??c.pop,dev:c=>rv(c,'dev')??c.dev,weekly:c=>rv(c,'weekly'),total:c=>rv(c,'damage'),wealth:c=>rv(c,'wealth')};
 let l=Object.values(CT).filter(c=>c.name&&c.name.toLowerCase().includes(this.q));
 l.sort((a,b)=>this.key==='name'?a.name.localeCompare(b.name):(K[this.key](b)??-1)-(K[this.key](a)??-1));
 const th=(k,x)=>`<span data-k="${k}" style="cursor:pointer">${x}${this.key===k?' ▾':''}</span>`;
 el.innerHTML=table(['#',th('name',t('c_country')),th('pop',t('c_pop2')),th('dev',t('c_dev')),th('weekly',t('c_weekly')),th('total',t('c_total')),th('wealth',t('r_wealth'))],
  l.map((c,i)=>`<tr><td class="rank">${i+1}</td><td>${cLink(c.id)}</td><td class="num">${fmt(K.pop(c))}</td><td class="num">${fmt(K.dev(c))}</td><td class="num">${fmt(K.weekly(c))}</td><td class="num">${fmt(K.total(c))}</td><td class="num">${fmt(K.wealth(c))}</td></tr>`));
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
 el.innerHTML=`<div class="grid g3">${st(fmt(c.active),t('c_active'))}${st(fmt(c.pop),t('c_pop'))}${st(fmt(c.dev),t('c_dev'))}${st(fmt(c.income),t('c_inc'))}${st(esc(I18N[lang][c.gov]||c.gov||'—'),t('c_gov'))}${st(c.unrest?fmt(c.unrest.bar)+' / '+fmt(c.unrest.max):'—',t('c_unrest'))}</div>
 <div class="box" style="margin-top:18px"><h2>${t('c_tax')}</h2><div class="grid g3">${st(fmt(tx.income)+'%',t('tax_income'))}${st(fmt(tx.market)+'%',t('tax_market'))}${st(fmt(tx.manager)+'%',t('tax_manager'))}</div></div>
 <div class="box"><h2>${t('c_ranks')}</h2><div class="grid g3">${rkv(c.ranks.dev,t('r_dev'))}${rkv(c.ranks.weekly,t('r_weekly'))}${rkv(c.ranks.wealth,t('r_wealth'))}${rkv(c.ranks.damage,t('r_damage'))}</div></div>
 <div class="box"><h2>${t('c_alliance')}</h2><div class="chips">${c.alliance&&c.alliance.name?`<span class="chip">${esc(c.alliance.name)}</span>`:`<span class="note">${t('none')}</span>`}</div>
 <h2 style="margin-top:14px">${t('c_allies')}</h2><div class="chips">${chips(c.allies)}</div><h2 style="margin-top:14px">${t('c_wars')}</h2><div class="chips">${chips(c.wars)}</div></div>
 <div class="box"><h2>${t('c_gov_t')}</h2><table><tr><td>${t('president')}</td><td>${who(c.president)}</td></tr><tr><td>${t('vice')}</td><td>${who(c.vice)}</td></tr>
 ${(c.ministers||[]).map(m=>`<tr><td>${esc(m.customTitle||I18N[lang][m.title]||m.title||'')}</td><td>${who(m)}</td></tr>`).join('')}<tr><td>${t('congress')}</td><td class="num">${fmt(c.congress)}</td></tr></table></div>
 <div class="box"><h2>${t('country_battles')}</h2>${bl.length?sortBattles(bl,'top').map(battleCard).join(''):`<div class="empty">${t('no_battles')}</div>`}</div>`}},
players:{files:['rankings','countries','libya'],tab:null,ord:'top',q:'',idx:null,loading:false,render(){
 const el=$('#ptable'),R=D.rankings;if(!R){el.innerHTML=loader();return}
 const q=$('#q');if(!q.dataset.init){q.oninput=()=>{this.q=q.value;this.render()};q.dataset.init=1}
 const lists=Object.keys(R.lists).filter(k=>k.startsWith('user')&&R.lists[k].length);
 if(!this.tab||!lists.includes(this.tab))this.tab=lists[0];
 $('#ptabs').innerHTML=lists.map(k=>`<button class="tab ${this.tab===k?'on':''}" data-t="${k}">${t('r_'+k)}</button>`).join('')+`<span class="sp"></span><button class="tab ${this.ord==='top'?'on':''}" data-o="top">${t('ord_top')}</button><button class="tab ${this.ord==='low'?'on':''}" data-o="low">${t('ord_low')}</button>`;
 document.querySelectorAll('#ptabs [data-t]').forEach(b=>b.onclick=()=>{this.tab=b.dataset.t;this.render()});
 document.querySelectorAll('#ptabs [data-o]').forEach(b=>b.onclick=()=>{this.ord=b.dataset.o;this.render()});
 if(this.q.trim()){
  if(!this.idx){if(!this.loading){this.loading=true;fetch('data/players.json').then(r=>r.json()).then(j=>{this.idx=j.players||[];this.n=j.total;this.render()}).catch(()=>{this.idx=[];this.render()})}el.innerHTML=loader();return}
  const lb=new Map((D.libya&&D.libya.players||[]).map(p=>[p.id,p]));
  const r=fuzzy(this.idx,this.q,30);
  el.innerHTML=(r.length?table([t('c_player'),t('c_country2'),t('c_level'),t('c_build')],r.map(([id,n,cid])=>{const p=lb.get(id);return `<tr><td>${uLink(id,n)}</td><td>${cLink(cid)}</td><td class="num">${p?fmt(p.level):'—'}</td><td>${p?badge(p.mode):'—'}</td></tr>`})):`<div class="empty">${t('no_results')}</div>`)+`<p class="note">${fmt(this.idx.length)} ${t('players_n')}</p>`;return}
 let l=(R.lists[this.tab]||[]).slice().sort((a,b)=>this.ord==='top'?(b.value??-1)-(a.value??-1):(a.value??1e18)-(b.value??1e18));
 el.innerHTML=l.length?table([t('c_rank'),t('c_player'),t('c_value')],l.map((x,i)=>`<tr><td class="rank">${i+1}</td><td>${uLink(x.id,x.name)}</td><td class="num">${fmt(x.value)}</td></tr>`)):`<div class="empty">${t('rank_unavail')}</div>`}},
market:{files:['market'],render(){const d=D.market,el=$('#reco');if(!d){el.innerHTML=loader();return}
 const mv=r=>r&&r.length?table([t('c_item'),t('c_price'),t('mk_change')],r.map(x=>`<tr><td>${esc(x.item)}</td><td class="num">${fmt(x.price)}</td><td class="num">${(x.change*100).toFixed(1)}%</td></tr>`)):`<div class="empty">—</div>`;
 el.innerHTML=(d.hoursBack?`<p class="note">${t('mk_hours').replace('{h}',d.hoursBack)}</p>`:`<p class="note">⏳ ${t('mk_need')}</p>`)+
  `<div class="grid g2"><div class="box"><h2>🟢 ${t('mk_up')}</h2>${mv(d.up)}</div><div class="box"><h2>🔴 ${t('mk_down')}</h2>${mv(d.down)}</div></div>`+
  (d.traded&&d.traded.length?`<div class="box"><h2>${t('mk_traded')}</h2>${table([t('c_item'),t('c_qty')],d.traded.map(x=>`<tr><td>${esc(x.item)}</td><td class="num">${fmt(x.qty)}</td></tr>`))}</div>`:'');
 $('#allp').innerHTML=table([t('c_item'),t('c_price')],Object.entries(d.prices||{}).sort().map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${fmt(v)}</td></tr>`))}},
libya:{files:['libya','battles','archive_ly','countries'],tab:'dmg',shown:20,render(){
 const el=$('#lbody');document.querySelectorAll('#ltabs .tab').forEach(b=>{b.classList.toggle('on',b.dataset.t===this.tab);b.onclick=()=>{const y=scrollY;this.tab=b.dataset.t;this.render();scrollTo(0,y)}});
 const L=D.libya;
 if(this.tab==='lb'){if(!D.battles){el.innerHTML=loader();return}
  const l=sortBattles(D.battles.battles.filter(b=>b.att===LY||b.def===LY),'top');
  el.innerHTML=l.length?l.map(battleCard).join(''):`<div class="empty">${t('no_battles')}</div>`;return}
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
function fitBar(){const tb=$('.topbar');if(tb)document.documentElement.style.setProperty('--tb',tb.offsetHeight+'px')}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});
 document.querySelectorAll('[data-h]').forEach(e=>{e.innerHTML=t(e.dataset.h)});
 document.querySelectorAll('[data-ph]').forEach(e=>{e.placeholder=t(e.dataset.ph)});
 const b=$('#lang');if(b)b.textContent=t('switch');
 const n=document.body.dataset.page;document.title=t('site')+' — '+t('nav_'+(n==='country'?'countries':n))
 staticText();fitBar();if(window.PAGE)PAGE.render();if(lastStatus)setStatus(...lastStatus)}
document.addEventListener('DOMContentLoaded',()=>{
 const name=document.body.dataset.page;window.PAGE=PAGES[name]||{files:[],render(){}};
 $('#lang')?.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('wh_lang',lang)}catch(e){}applyLang()});
 addEventListener('resize',fitBar);applyLang();if(PAGE.files.length)poll(PAGE)});
