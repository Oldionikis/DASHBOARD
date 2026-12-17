
// SEM DOPLŇ SVÉ ODKAZY
// [název, odkaz, ikonka (soubor v assets/social)]
const SOCIAL=[['Instagram','https://www.instagram.com/oldionikis','assets/social/instagram.png'],['YouTube','https://www.youtube.com/@OLDIONIKIS','assets/social/youtube.png'],['Discord','https://discord.gg/dfqGTJYRS6','assets/social/discord.png'],['Kick','https://kick.com/0ida','assets/social/kick.png']];
const CAMS={'Webkamery Rhodos':'https://www.google.com/search?q=rhodes+live+webcam'/*,'Moje kamera':'https://...'*/};

const $=id=>document.getElementById(id);
const T=[
['Počasí a moře','Čas a svátky','Letiště RHO','Zprávy','Kalkulačka € / Kč','Webové rádio','Doprava','Živé kamery','Pláže podle větru','Výlety a památky','SOS a lékárny','Řecké fráze','Rhodos teď','Teplota moře','Vítr','UV index'],
['Καιρός και θάλασσα','Ώρα και γιορτές','Αεροδρόμιο','Ειδήσεις','Μετατροπή € / CZK','Ραδιόφωνο','Μεταφορές','Ζωντανές κάμερες','Παραλίες και άνεμος','Αξιοθέατα','Έκτακτη ανάγκη','Φράσεις','Ρόδος τώρα','Θερμ. θάλασσας','Άνεμος','Δείκτης UV'],
['Weather and sea','Time and holidays','Airport RHO','News','€ / CZK converter','Web radio','Transport','Live webcams','Beaches by wind','Sights and trips','Emergency and pharmacies','Greek phrases','Rhodes now','Sea temperature','Wind','UV index']];
let L=0,cur;
const map=q=>'https://www.google.com/maps/search/'+encodeURIComponent(q);
function links(id,o){$(id).innerHTML='';for(const[n,u]of Object.entries(o)){const a=document.createElement(u?'a':'span');a.textContent=n;if(u){a.href=u;a.target='_blank';a.rel='noopener'}else a.className='m';$(id).append(a)}}
for(const[n,u,i]of SOCIAL){const a=document.createElement(u?'a':'span'),g=document.createElement('img');g.src=i;g.alt=g.title=u?n:n+' – brzy';a.className='ico';if(u){a.href=u;a.target='_blank';a.rel='noopener'}else g.style.opacity=.4;a.append(g);$('social').append(a)}links('cam',CAMS);
links('air',{'Přílety / Arrivals · Departures':'https://www.rho-airport.gr'});
links('news',{Rodiaki:'https://www.rodiaki.gr',Dimokratiki:'https://www.dimokratiki.gr',Kathimerini:'https://www.kathimerini.gr','ERT News':'https://www.ertnews.gr'});
links('bus',{KTEL:'https://ktelrodou.gr',RODA:'https://www.rodospublictransport.gr','Taxi (web)':'https://www.rhodes-taxi.gr','Taxi 22410 69800':'tel:+302241069800','Trajekty / Ferries':'https://www.ferryhopper.com'});
links('trip',Object.fromEntries(['Lindos Acropolis','Palace of the Grand Master','Valley of the Butterflies','Kallithea Springs'].map(x=>[x,map(x+' Rhodes')])));
links('sos',{'112':'tel:112','Policie 100':'tel:100','Hasiči 199':'tel:199','Záchranka 166':'tel:166','Lékárny':map('pharmacy Rhodes'),'Nemocnice':map('General Hospital of Rhodes')});
$('phr').innerHTML=[["Γεια σου", "ja su"], ["Χαίρετε", "chérete"], ["Καλημέρα", "kaliméra"], ["Καληνύχτα", "kaliníchta"], ["Ευχαριστώ", "efcharistó"], ["Παρακαλώ", "parakaló"], ["Θα πάρω μια μπύρα", "tha páro mja bíra"], ["Θα πάρω ένα κρασί", "tha páro éna krasí"], ["Ο κατάλογος", "o katálogos"], ["Πού είναι…;", "pu íne"], ["Πόσο κάνει;", "póso káni"], ["Βοήθεια!", "voíthia"]].map((p,i)=>`<div class="r"><b>${p[0]} <span class="m">${p[1]}</span></b><span class="p" data-p="${i}"></span></div>`).join('');
const PH=[["ahoj", "dobrý den", "dobré ráno", "dobrou noc", "děkuji", "prosím", "dám si pivo", "dám si víno", "jídelní lístek", "kde je…?", "kolik to stojí?", "pomoc!"], ["", "", "", "", "", "", "", "", "", "", "", ""], ["hi", "hello", "good morning", "good night", "thank you", "please", "I’ll have a beer", "I’ll have a wine", "the menu", "where is…?", "how much?", "help!"]];
function lang(){document.querySelectorAll('[data-i]').forEach(e=>e.textContent=T[L][e.dataset.i]);document.querySelectorAll('.p').forEach(e=>e.textContent=PH[L][e.dataset.p]);document.documentElement.lang=['cs','el','en'][L];calc();weather()}
$('lang').onchange=e=>{L=+e.target.value;lang()};
function syncNative(){const dk=document.documentElement.dataset.t==='d',mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=dk?'#0a1020':'#e9f0f9';try{window.AndroidApp&&AndroidApp.theme(document.documentElement.dataset.t==='d')}catch{}}
$('theme').onclick=()=>{const d=document.documentElement,t=d.dataset.t==='l'?'d':'l';d.dataset.t=t;try{localStorage.t=t}catch{}syncNative()};

function clock(){for(const[id,z]of[['tcz','Europe/Prague'],['tgr','Europe/Athens']])$(id).textContent=new Date().toLocaleTimeString('cs',{timeZone:z,hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,5000);
const CZ=`-,Karina,Radmila,Diana,Dalimil,Kašpar Melichar Baltazar,Vilma,Čestmír,Vladan,Břetislav,Bohdana,Pravoslav,Edita,Radovan,Alice,Ctirad,Drahoslav,Vladislav,Doubravka,Ilona,Běla,Slavomír,Zdeněk,Milena,Miloš,Zora,Ingrid,Otýlie,Zdislava,Robin,Marika
Hynek,Nela,Blažej,Jarmila,Dobromila,Vanda,Veronika,Milada,Apolena,Mojmír,Božena,Slavěna,Věnceslav,Valentýn,Jiřina,Ljuba,Miloslava,Gizela,Patrik,Oldřich,Lenka,Petr,Svatopluk,Matěj,Liliana,Dorota,Alexandr,Lumír,Horymír
Bedřich,Anežka,Kamil,Stela,Kazimír,Miroslav,Tomáš,Gabriela,Františka,Viktorie,Anděla,Řehoř,Růžena,Rút a Matylda,Ida,Elena a Herbert,Vlastimil,Eduard,Josef,Světlana,Radek,Leona,Ivona,Gabriel,Marián,Emanuel,Dita,Soňa,Taťána,Arnošt,Kvido
Hugo,Erika,Richard,Ivana,Miroslava,Vendula,Heřman a Hermína,Ema,Dušan,Darja,Izabela,Julius,Aleš,Vincenc,Anastázie,Irena,Rudolf,Valérie,Rostislav,Marcela,Alexandra,Evženie,Vojtěch,Jiří,Marek,Oto,Jaroslav,Vlastislav,Robert,Blahoslav
-,Zikmund,Alexej,Květoslav,Klaudie,Radoslav,Stanislav,-,Ctibor,Blažena,Svatava,Pankrác,Servác,Bonifác,Žofie,Přemysl,Aneta,Nataša,Ivo,Zbyšek,Monika,Emil,Vladimír,Jana,Viola,Filip,Valdemar,Vilém,Maxmilián,Ferdinand,Kamila
Laura,Jarmil,Tamara,Dalibor,Dobroslav,Norbert,Iveta a Slavoj,Medard,Stanislava,Gita,Bruno,Antonie,Antonín,Roland,Vít,Zbyněk,Adolf,Milan,Leoš,Květa,Alois,Pavla,Zdeňka,Jan,Ivan,Adriana,Ladislav,Lubomír,Petr a Pavel,Šárka
Jaroslava,Patricie,Radomír,Prokop,Cyril a Metoděj,-,Bohuslava,Nora,Drahoslava,Libuše a Amálie,Olga,Bořek,Markéta,Karolína,Jindřich,Luboš,Martina,Drahomíra,Čeněk,Ilja,Vítězslav,Magdaléna,Libor,Kristýna,Jakub,Anna,Věroslav,Viktor,Marta,Bořivoj,Ignác
Oskar,Gustav,Miluše,Dominik,Kristián,Oldřiška,Lada,Soběslav,Roman,Vavřinec,Zuzana,Klára,Alena,Alan,Hana,Jáchym,Petra,Helena,Ludvík,Bernard,Johana,Bohuslav,Sandra,Bartoloměj,Radim,Luděk,Otakar,Augustýn,Evelína,Vladěna,Pavlína
Linda a Samuel,Adéla,Bronislav,Jindřiška,Boris,Boleslav,Regína,Mariana,Daniela,Irma,Denisa,Marie,Lubor,Radka,Jolana,Ludmila,Naděžda,Kryštof,Zita,Oleg,Matouš,Darina,Berta,Jaromír,Zlata,Andrea,Jonáš,Václav,Michal,Jeroným
Igor,Olívie a Oliver,Bohumil,František,Eliška,Hanuš,Justýna,Věra,Štefan a Sára,Marina,Andrej,Marcel,Renáta,Agáta,Tereza,Havel,Hedvika,Lukáš,Michaela,Vendelín,Brigita,Sabina,Teodor,Nina,Beáta,Erik,Šarlota a Zoe,-,Silvie,Tadeáš,Štěpánka
Felix,-,Hubert,Karel,Miriam,Liběna,Saskie,Bohumír,Bohdan,Evžen,Martin,Benedikt,Tibor,Sáva,Leopold,Otmar,Mahulena,Romana,Alžběta,Nikola,Albert,Cecílie,Klement,Emílie,Kateřina,Artur,Xenie,René,Zina,Ondřej
Iva,Blanka,Svatoslav,Barbora,Jitka,Mikuláš,Ambrož,Květoslava,Vratislav,Julie,Dana,Simona,Lucie,Lýdie,Radana,Albína,Daniel,Miloslav,Ester,Dagmar,Natálie,Šimon,Vlasta,Adam a Eva,-,Štěpán,Žaneta,Bohumila,Judita,David,Silvestr`.split('\n').map(m=>m.split(','));
const GR={'1.1':'Βασίλης, Βασιλική','6.1':'Φώτης, Φωτεινή, Θεοφάνης','7.1':'Ιωάννης, Ιωάννα','17.1':'Αντώνης, Αντωνία','18.1':'Αθανάσιος, Κύριλλος','20.1':'Ευθύμιος','25.1':'Γρηγόρης','30.1':'Τρεις Ιεράρχες','1.2':'Τρύφωνας','10.2':'Χαράλαμπος','14.2':'Βαλεντίνος','9.3':'Σαράντης','25.3':'Ευαγγελία, Βαγγέλης','5.5':'Ειρήνη','21.5':'Κωνσταντίνος, Ελένη','29.6':'Πέτρος, Παύλος','30.6':'Απόστολος','1.7':'Κοσμάς, Δαμιανός','7.7':'Κυριακή','17.7':'Μαρίνα','20.7':'Ηλίας','22.7':'Μαγδαληνή','25.7':'Άννα','26.7':'Παρασκευή','27.7':'Παντελής, Παντελεήμων','6.8':'Σωτήρης, Σωτηρία','15.8':'Μαρία, Παναγιώτης, Δέσποινα','30.8':'Αλέξανδρος','14.9':'Σταύρος, Σταυρούλα','17.9':'Σοφία, Πίστη, Αγάπη, Ελπίδα','20.9':'Ευστάθιος','23.9':'Πολυξένη','18.10':'Λουκάς','20.10':'Γεράσιμος','26.10':'Δημήτρης, Δήμητρα','1.11':'Αργύρης','8.11':'Μιχάλης, Γαβριήλ, Άγγελος','9.11':'Νεκτάριος','11.11':'Μηνάς, Βίκτωρ','14.11':'Φίλιππος','16.11':'Ματθαίος','21.11':'Μαρία, Δέσποινα','25.11':'Κατερίνα','30.11':'Ανδρέας','4.12':'Βαρβάρα','5.12':'Σάββας','6.12':'Νίκος, Νικολέτα','9.12':'Άννα','12.12':'Σπύρος','13.12':'Στράτος, Λουκία','15.12':'Ελευθέριος','17.12':'Διονύσης, Δανιήλ','25.12':'Χρήστος, Χριστίνα','26.12':'Εμμανουήλ','27.12':'Στέφανος'};
const HCZ={'1.1':'Nový rok','1.5':'Svátek práce','8.5':'Den vítězství','5.7':'Den Cyrila a Metoděje','6.7':'Den upálení Jana Husa','28.9':'Den české státnosti','28.10':'Vznik Československa','17.11':'Den boje za svobodu','24.12':'Štědrý den','25.12':'1. svátek vánoční','26.12':'2. svátek vánoční'};
const HGR={'1.1':'Πρωτοχρονιά','6.1':'Θεοφάνεια','25.3':'25η Μαρτίου','1.5':'Πρωτομαγιά','15.8':'Δεκαπενταύγουστος','28.10':'Επέτειος του Όχι','25.12':'Χριστούγεννα','26.12':'Σύναξη της Θεοτόκου'};
function easter(y,orth){let d;if(orth){const x=(19*(y%19)+15)%30,e=(2*(y%4)+4*(y%7)-x+34)%7;d=Date.UTC(y,3,4+x+e)}else{const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;d=Date.UTC(y,(n/31|0)-1,n%31+1)}return d}
function days(date){const get=z=>date.toLocaleDateString('en-CA',{timeZone:z}).split('-').map(Number);
const[y,m,d]=get('Europe/Prague'),k=d+'.'+m,w=Math.round((Date.UTC(y,m-1,d)-easter(y))/864e5);
const cz=[HCZ[k],{'-2':'Velký pátek','0':'Velikonoční neděle','1':'Velikonoční pondělí'}[w],CZ[m-1][d-1]].filter(x=>x&&x!=='-').join(' · ');
const[Y,M,D]=get('Europe/Athens'),K=D+'.'+M,t=Date.UTC(Y,M-1,D),E=easter(Y,true),o=Math.round((t-E)/864e5);
const george=E<Date.UTC(Y,3,23)?K==='23.4':o===1;
const gr=[HGR[K],{'-48':'Καθαρά Δευτέρα','-2':'Μεγάλη Παρασκευή','0':'Πάσχα','50':'Αγίου Πνεύματος'}[o],GR[K],{'-8':'Λάζαρος','-7':'Βάιος, Δάφνη','0':'Αναστάσιος, Λάμπρος','7':'Θωμάς'}[o],george&&'Γιώργος, Γεωργία'].filter(Boolean).join(' · ');
return[cz||'—',gr||'—']}
function names(){const[c,g]=days(new Date());$('ncz').textContent='Svátek: '+c;$('ngr').textContent='Γιορτή: '+g}
names();setInterval(names,60000);

const P=[['Rhodos',36.44,28.22],['Ialyssos',36.42,28.16],['Faliraki',36.34,28.20],['Archangelos',36.21,28.12],['Lindos',36.09,28.09],['Lardos',36.09,28.02],['Gennadi',36.02,27.92],['Prasonisi',35.89,27.77],['Kamiros',36.33,27.92],['Kolymbia',36.25,28.16]];
const q=`latitude=${P.map(p=>p[1])}&longitude=${P.map(p=>p[2])}`;
let lastLoad=0;
async function load(){const get=u=>fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()});
const F=`https://api.open-meteo.com/v1/forecast?${q}&current=weather_code,temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m,wind_direction_10m&daily=weather_code,precipitation_probability_max,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=Europe%2FAthens`;
const[a,b,h]=await Promise.allSettled([get(F),get(`https://marine-api.open-meteo.com/v1/marine?${q}&current=sea_surface_temperature`),get('https://api.open-meteo.com/v1/forecast?latitude=36.44&longitude=28.22&hourly=temperature_2m,weather_code,precipitation_probability&forecast_days=2&timezone=Europe%2FAthens')]);
if(a.status!=='fulfilled'){const e=['Počasí se nepodařilo načíst.','Αδυναμία φόρτωσης καιρού.','Weather could not be loaded.'][L];$('wx').innerHTML=`<div class="m">${e}</div><div class="w"><button id="retry">↻</button></div>`;$('retry').onclick=load;return}
const w=Array.isArray(a.value)?a.value:[a.value],s=b.status==='fulfilled'&&Array.isArray(b.value)?b.value:P.map(()=>({current:{}}));
cur={w,s,h:h.status==='fulfilled'?h.value:null,at:new Date()};lastLoad=Date.now();weather()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastLoad>300000)load()});addEventListener('online',load);
const WX=[[[0],'☀️',['Slunečno','Ηλιοφάνεια','Sunny']],[[1,2],'⛅',['Polojasno','Λίγα σύννεφα','Partly cloudy']],[[3],'☁️',['Zataženo','Συννεφιά','Overcast']],[[45,48],'🌫️',['Mlha','Ομίχλη','Fog']],[[51,53,55,56,57],'🌦️',['Mrholení','Ψιχάλα','Drizzle']],[[61,63,65,66,67,80,81,82],'🌧️',['Déšť','Βροχή','Rain']],[[71,73,75,77,85,86],'🌨️',['Sníh','Χιόνι','Snow']],[[95,96,99],'⛈️',['Bouřky','Καταιγίδες','Thunderstorm']]];
const sky=c=>{const x=WX.find(y=>y[0].includes(c));return x?`<i>${x[1]}</i>${x[2][L]}`:''};
function weather0(){if(!cur)return;const{w,s}=cur,r=Math.round;
const sea=['moře','θάλασσα','sea'][L],rain=['déšť','βροχή','rain'][L];
const d=w[0].daily;$('week').innerHTML=d.time.map((t,i)=>`<div class="t">${new Date(t).toLocaleDateString(['cs','el','en'][L],{weekday:'short',day:'numeric'})}${sky(d.weather_code[i])}<br><b>${r(d.temperature_2m_max[i])}°</b> ${r(d.temperature_2m_min[i])}°<br><span class="m">${rain} ${d.precipitation_probability_max[i]??'–'} %</span></div>`).join('');
$('wx').innerHTML=P.map((p,i)=>{const t=s[i].current.sea_surface_temperature;return`<div class="t">${p[0]}${sky(w[i].current.weather_code)}<br><b>${r(w[i].current.temperature_2m)}°</b><br><span class="m">${sea} ${t==null?'–':r(t)+'°'}</span></div>`}).join('');
const c=w[0].current,west=c.wind_direction_10m>180;
const calm=['klidnější','πιο ήρεμη','calmer'][L],wav=['vlny','κύματα','waves'][L];
$('beach').innerHTML=`<p>💨 ${Math.round(c.wind_speed_10m)} km/h, ${Math.round(c.wind_direction_10m)}°</p><div class="r"><span>Tsambika (východ)</span><b>${west?calm:wav}</b></div><div class="r"><span>Ialyssos (západ)</span><b>${west?wav:calm}</b></div><p class="m">Orientační odhad podle směru větru.</p>`}
load();setInterval(load,900000);

let rate=24.3,live=false,last='eur';
const num=v=>parseFloat(String(v).replace(/\s/g,'').replace(',','.'));
function calc(){const v=num($(last).value),to=last==='eur'?'czk':'eur';
$(to).value=isNaN(v)?'':last==='eur'?(v*rate).toFixed(0):(v/rate).toFixed(2);
$('rate').textContent=`1 € = ${rate.toFixed(2)} Kč · `+(live?['aktuální kurz','τρέχουσα ισοτιμία','live rate']:['orientační kurz','ενδεικτική ισοτιμία','approximate rate'])[L]}
['eur','czk'].forEach(k=>$(k).oninput=()=>{last=k;calc()});
$('swap').onclick=()=>{const c=$('conv').style;c.flexDirection=c.flexDirection==='column'?'column-reverse':'column'};
const getRate=(u)=>fetch(u).then(r=>r.json()).then(j=>{if(!j.rates.CZK)throw 0;rate=j.rates.CZK;live=true;calc()});
getRate('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=CZK').catch(()=>getRate('https://open.er-api.com/v6/latest/EUR')).catch(()=>{});
const au=$('au');
fetch('https://de1.api.radio-browser.info/json/stations/byname/arhaggelos').then(r=>r.json()).then(j=>{const s=j.find(x=>x.url_resolved.startsWith('https'));if(s)au.src=s.url_resolved}).catch(()=>{});
const PLAYER='https://www.e-radio.gr/Arhagelos-941-Rhodes-i217/live';
function external(){au.removeAttribute('src');$('play').textContent='▶ Archangelos 94.1';if(!window.open(PLAYER,'radio','width=420,height=640'))$('rst').innerHTML=`<a href="${PLAYER}" target="_blank" rel="noopener">▶ E-Radio – Archangelos 94.1</a>`}
$('play').onclick=()=>{if(!au.getAttribute('src'))return external();if(!au.paused){au.pause();$('play').textContent='▶ Archangelos 94.1';return}au.play().then(()=>$('play').textContent='⏸ Archangelos 94.1').catch(external)};
function weather(){weather0();extra()}
function extra(){if(!cur)return;const{w,s}=cur,c=w[0].current,d=w[0].daily,r=Math.round,loc=['cs','el','en'][L];
const ico=k=>{const x=WX.find(y=>y[0].includes(k));return x?x[1]:''};
$('s0').textContent=r(c.temperature_2m)+'°';
const t=s[0].current.sea_surface_temperature;$('s1').textContent=t==null?'–':r(t)+'°';$('s1d').textContent='';
$('s2').textContent=r(c.wind_speed_10m);$('s2d').textContent='km/h';$('s3').textContent=d.uv_index_max[0];$('s3d').textContent='';
const N=[['Právě teď','Pocitově','Vlhkost','Tlak','Aktualizováno','Východ · západ'],['Τώρα','Αίσθηση','Υγρασία','Πίεση','Ενημέρωση','Ανατολή · δύση'],['Right now','Feels like','Humidity','Pressure','Updated','Sunrise · sunset']][L];
$('s0d').innerHTML=sky(c.weather_code)+`<span class="m">${N[1]} ${r(c.apparent_temperature)}°</span>`;
$('now').innerHTML=`<div class="nowtop"><span class="m">${N[0]} · Rhodos · ${c.time.slice(11,16)}</span><div class="nowd"><span>${N[2]}<b>${c.relative_humidity_2m} %</b></span><span>${N[3]}<b>${r(c.pressure_msl)} hPa</b></span><span>${N[5]}<b>${d.sunrise[0].slice(11)} · ${d.sunset[0].slice(11)}</b></span></div></div>`;
if(cur.h){const H=cur.h.hourly,k=Math.max(0,H.time.findIndex(x=>x>=c.time.slice(0,13)+':00'));$('hours').innerHTML=H.time.slice(k,k+12).map((x,n)=>`<div class="t">${x.slice(11,16)}<i>${ico(H.weather_code[k+n])}</i><b>${r(H.temperature_2m[k+n])}°</b><span class="m">${H.precipitation_probability[k+n]??'–'} %</span></div>`).join('')}else $('hours').innerHTML='';
$('upd').textContent=N[4]+' '+cur.at.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'});
const mob=innerWidth<700,W=mob?360:600,H=mob?210:180,pl=mob?32:38,pr=mob?14:18,pt=24,pb=28,mx=d.temperature_2m_max,mn=d.temperature_2m_min,n=mx.length,all=mx.concat(mn),lo=Math.floor(Math.min(...all)-2),hi=Math.ceil(Math.max(...all)+2),
X=i=>pl+i*(W-pl-pr)/(n-1),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb),
P2=a=>{let q=`M${X(0)},${Y(a[0])}`;for(let i=1;i<n;i++){const m=(X(i-1)+X(i))/2;q+=`C${m},${Y(a[i-1])} ${m},${Y(a[i])} ${X(i)},${Y(a[i])}`}return q},
grid=[0,1,2,3].map(k=>{const v=lo+(hi-lo)*k/3;return`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--ln)"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end">${r(v)}°</text>`}).join(''),
dots=a=>a.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3.2"/>`).join(''),
vmax=mx.map((v,i)=>`<text class="vx" x="${X(i)}" y="${Y(v)-9}" text-anchor="middle">${r(v)}°</text>`).join(''),
vmin=mn.map((v,i)=>`<text class="vn" x="${X(i)}" y="${Y(v)+17}" text-anchor="middle">${r(v)}°</text>`).join(''),
lab=d.time.map((x,i)=>`<text x="${X(i)}" y="${H-6}" text-anchor="middle">${new Date(x).toLocaleDateString(loc,{weekday:'short'})}</text>`).join('');
$('chart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".14"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${P2(mx)} L${X(n-1)},${Y(lo)} L${X(0)},${Y(lo)}Z" fill="url(#ga)"/><path d="${P2(mx)}" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="${P2(mn)}" fill="none" style="stroke:var(--blue2)" stroke-width="1.6" stroke-dasharray="4 4"/><g fill="currentColor">${dots(mx)}</g><g style="fill:var(--blue2)">${dots(mn)}</g>${vmax}${vmin}${lab}</svg>`}
document.querySelectorAll('section').forEach(x=>x.id='s'+x.querySelector('h2').dataset.i);
lang();syncNative();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
