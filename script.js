{
const PH='919166854001',TEL='tel:+919166854001',PHS='091668 54001',MAP='https://share.google/guCGbBusGVOTgLCNj',ADDR='VQPW+Q6G, Lal Kothi Scheme, Lalkothi, Jaipur, Rajasthan 302015';
const wa=t=>'https://wa.me/'+PH+'?text='+encodeURIComponent(t);
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I={
 wash:sv('<path d="M12 3s5 5.6 5 9.2A5 5 0 0 1 7 12.2C7 8.6 12 3 12 3z"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="6" r="1.1"/><circle cx="19.5" cy="17" r="1.2"/>'),
 oil:sv('<path d="M3 10h9l3 3h4l2-3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M7 10V7h4M9 7V5"/>'),
 wax:sv('<path d="M12 2l2.2 6.3L21 10l-6.8 1.9L12 18l-2.2-6.1L3 10l6.8-1.7z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'),
 paint:sv('<path d="M4 8h9v5H4z"/><path d="M13 9h3l2-2M8 13v3a2 2 0 0 0 2 2h1v3M6 8V5h5v3"/><path d="M19 3v2M22 6h-2"/>'),
 ac:sv('<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2"/>'),
 gear:sv('<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>'),
 steer:sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M3.5 10.5c3-1.5 14-1.5 17 0M12 14.4V21M9.8 13.2L5 18.5M14.2 13.2L19 18.5"/>'),
 battery:sv('<rect x="2" y="7" width="18" height="12" rx="2"/><path d="M6 7V5h3v2M13 7V5h3v2M22 11v4M12 9l-3 5h4l-2 4"/>'),
 brake:sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="6.5" r=".8"/><circle cx="17.5" cy="12" r=".8"/><circle cx="12" cy="17.5" r=".8"/><circle cx="6.5" cy="12" r=".8"/>'),
 home:sv('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
 grid:sv('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
 pin:sv('<path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
 phone:sv('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>'),
 clock:sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 star:sv('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
 shield:sv('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
 user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
 chat:sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
 search:sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
 key:sv('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
 arrow:sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 waI:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
 call:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'
};

/* glossy car illustration (side view) */
let cid=0;
function car(body='#1576e8',dark='#0b2f6b'){const k='g'+(cid++);return `<svg class="car" viewBox="0 0 600 230" aria-hidden="true">
<defs><linearGradient id="${k}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".12" stop-color="${body}"/><stop offset=".7" stop-color="${body}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
<linearGradient id="${k}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6ff"/><stop offset=".5" stop-color="#5d7da8"/><stop offset="1" stop-color="#1b2c48"/></linearGradient>
<radialGradient id="${k}r"><stop offset="0" stop-color="#f4f8fc"/><stop offset=".7" stop-color="#aab8cc"/><stop offset="1" stop-color="#6b7a90"/></radialGradient></defs>
<ellipse cx="300" cy="212" rx="270" ry="13" fill="#000" opacity=".22"/>
<path d="M38 168v-22c2-18 20-25 40-28l78-8c30-30 60-46 96-52 46-7 104-4 140 14 20 10 38 26 58 42 54 5 92 14 108 28 8 8 8 18 8 28v10c0 6-4 10-10 10h-32a46 46 0 0 0-92 0H200a46 46 0 0 0-92 0H50c-8 0-12-6-12-14z" fill="url(#${k}b)"/>
<path d="M170 110c24-24 48-38 78-44 14-3 28-4 42-4v48z" fill="url(#${k}w)"/>
<path d="M304 62c30 0 58 4 82 14 16 7 30 20 44 34H304z" fill="url(#${k}w)"/>
<path d="M296 62v52" stroke="${dark}" stroke-width="7"/>
<path d="M60 140c120-8 340-10 500-2" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"/>
<path d="M150 150h300" stroke="${dark}" stroke-opacity=".35" stroke-width="2"/>
<rect x="258" y="124" width="22" height="5" rx="2.5" fill="${dark}" opacity=".6"/><rect x="400" y="124" width="22" height="5" rx="2.5" fill="${dark}" opacity=".6"/>
<path d="M548 128c10 2 16 6 18 12h-22z" fill="#fff6c8"/><path d="M40 132h10v14H38z" fill="#ff3b3b"/>
<path d="M430 108l12-2" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
${[154,496].map(x=>`<g><circle cx="${x}" cy="178" r="40" fill="#151a24"/><g class="wheel"><circle cx="${x}" cy="178" r="25" fill="url(#${k}r)"/>${[0,72,144,216,288].map(a=>`<path d="M${x} 178l${(22*Math.cos(a*Math.PI/180)).toFixed(1)} ${(22*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="#5a6880" stroke-width="6" stroke-linecap="round"/>`).join('')}<circle cx="${x}" cy="178" r="7" fill="#3b475a"/></g></g>`).join('')}
</svg>`}

/* ---------- data ---------- */
const S=[
{id:'car-wash',n:'Car Wash',i:'wash',c1:'#1576e8',c2:'#5fb3ff',car:'#e9eef5',tag:'Foam. Rinse. Shine.',hi:'Gaadi chamkegi bilkul nayi jaisi.',
 s:'Snow-foam exterior wash, interior vacuum and a streak-free finish.',
 d:'Dust, Jaipur heat and road grime dull your paint every day. Our wash bay uses thick snow foam to lift dirt off before anything touches the paint, then a gentle hand wash, pressure rinse and microfibre dry — so the shine comes back without swirl marks.',
 inc:['Pre-rinse and thick snow-foam bath','Hand wash with pH-neutral shampoo','Wheel, tyre and arch cleaning','Interior vacuum: seats, mats and boot','Dashboard and door-panel wipe-down','Glass cleaned inside and out','Tyre dressing for a deep black finish'],
 st:[['Inspect','We check the paint for marks and tell you before we start.'],['Foam','Snow foam softens dirt so it rinses off without scratching.'],['Wash & dry','Hand wash, rinse and soft microfibre drying.'],['Interior','Vacuum, wipe-down and glass for a fresh cabin.']],
 sg:['Dusty or bird-dropping covered paint','Muddy wheels after rain','Cabin smells stale','Before a trip, function or sale'],
 fq:[['How long does a car wash take?','A regular wash usually takes 45–60 minutes depending on the car size and how dirty it is. Call or WhatsApp and we will tell you the waiting time.'],['Do you clean the interior too?','Yes, interior vacuum and wipe-down are part of the wash. Deep interior cleaning can be added on request.'],['Is foam wash safe for paint?','Yes. Foam lifts dirt off the surface first, which reduces the chance of scratches compared with a dry cloth wipe.']]},
{id:'oil-service',n:'Car Oil Service',i:'oil',c1:'#c27c0e',c2:'#f5b642',car:'#1f2937',tag:'Fresh oil, smooth engine.',hi:'Engine rahega smooth aur silent.',
 s:'Engine oil and filter change with a multi-point health check.',
 d:'Engine oil is the lifeblood of your car. Old oil turns thick and dirty, increasing wear and fuel use. We drain the old oil, replace the filter and refill with the grade your manufacturer recommends — then check the fluids and parts that usually get missed.',
 inc:['Drain old engine oil completely','Oil filter replacement','Refill with the correct grade and quantity','Air filter check and cleaning','Coolant, brake and washer fluid check','Belt, hose and leak inspection','Reminder for your next oil change'],
 st:[['Check','We note your odometer reading and the last service date.'],['Drain','Old oil is drained fully and the filter is replaced.'],['Refill','Fresh oil of the recommended grade is filled.'],['Inspect','Fluids, belts and leaks are checked and reported.']],
 sg:['Oil warning light on the dashboard','Engine sounds louder than usual','Oil looks black or gritty on the dipstick','Service due as per the owner’s manual'],
 fq:[['How often should I change engine oil?','Follow the interval in your owner’s manual. It depends on the car, the oil type and how you drive. We can check your manual and tell you.'],['Can I bring my own oil?','Message us on WhatsApp with your car model and we will confirm.'],['How long does it take?','An oil change is usually done within an hour.']]},
{id:'car-waxing',n:'Car Waxing',i:'wax',c1:'#6d3fd6',c2:'#a98bff',car:'#c8102e',tag:'Mirror gloss. Lasting shield.',hi:'Aisi chamak ki shisha bhi sharma jaye.',
 s:'Hand-applied wax for a deep gloss and a protective layer.',
 d:'Waxing adds a thin protective layer that makes paint glossy, helps water bead off and keeps dust from sticking. We prepare the surface properly first, because wax only looks as good as the paint under it.',
 inc:['Full wash and decontamination','Clay treatment for rough paint (if needed)','Hand application of quality wax','Buffing to a deep, even gloss','Trim and plastic dressing','Glass and tyre finish'],
 st:[['Wash','The car is washed and dried completely.'],['Prep','Surface is decontaminated so wax bonds well.'],['Wax','Wax is applied panel by panel by hand.'],['Buff','Buffed to a deep, mirror-like gloss.']],
 sg:['Paint looks dull or faded','Water no longer beads on the surface','Before the monsoon or summer','Getting the car ready for an event'],
 fq:[['How long does wax last?','It depends on the product, weather and washing. Ask us which option suits your car and how you use it.'],['Will waxing remove scratches?','Wax can hide very light swirls. Deeper scratches need polishing or paint work — we will tell you honestly after inspection.']]},
{id:'denting-painting',n:'Denting & Painting',i:'paint',c1:'#d6336c',c2:'#ff8fb1',car:'#f2f4f7',tag:'Dents out. Colour matched.',hi:'Dent gayab, rang wahi purana.',
 s:'Dent removal, panel repair and colour-matched paint work.',
 d:'From a small parking dent to accident damage, our body shop straightens panels, fills and smooths the surface, and sprays colour matched to your car — so the repair blends in with the rest of the body.',
 inc:['Damage inspection and repair estimate','Dent pulling and panel straightening','Scratch and rust treatment','Primer, filler and surface sanding','Colour-matched paint spraying','Clear coat and polishing','Bumper repair and refinishing'],
 st:[['Inspect','We assess the damage and share the estimate.'],['Repair','Dents are pulled out and the panel is shaped back.'],['Prep','Filler, primer and fine sanding for a smooth base.'],['Paint','Matched colour, clear coat and polish.']],
 sg:['Dents from parking or minor accidents','Deep scratches through the paint','Rust spots on panels','Faded or peeling paint'],
 fq:[['Will the new paint match my car?','We match the colour to your car’s existing paint so the repaired panel blends in.'],['How long does denting-painting take?','It depends on the damage. After inspection we will give you a clear time estimate.'],['Do you handle insurance claims?','Message us on WhatsApp with your details and we will guide you.']]},
{id:'ac-service',n:'Car AC Service',i:'ac',c1:'#0891b2',c2:'#5ee0f5',car:'#f8fafc',tag:'Chilled cabin, even in Jaipur’s heat.',hi:'Garmi mein bhi Kashmir wali thandak.',
 s:'AC gas check, cooling repair and cabin filter cleaning.',
 d:'Jaipur summers are tough on car AC. Weak cooling usually means low gas, a dirty filter or a failing part. We test the system, find the cause and fix it — so your cabin stays cool and the air smells fresh.',
 inc:['Cooling performance test','AC gas level check and top-up','Leak detection','Cabin filter cleaning or replacement','Condenser and vent cleaning','Compressor and blower check','Bad-smell treatment'],
 st:[['Test','We measure vent temperature and check the system.'],['Diagnose','Gas level, leaks and parts are checked.'],['Fix','Gas top-up, cleaning or repair as needed.'],['Verify','Cooling is tested again before handover.']],
 sg:['AC takes long to cool or blows warm air','Bad smell from the vents','Low airflow or noisy blower','Water dripping inside the cabin'],
 fq:[['Why is my car AC not cooling?','Common reasons are low gas, a leak, a clogged filter or condenser, or a compressor issue. We test and tell you the exact cause.'],['How often should AC be serviced?','A check before every summer is a good habit in Jaipur.']]},
{id:'transmission',n:'Transmission',i:'gear',c1:'#c2410c',c2:'#fb923c',car:'#374151',tag:'Smooth shifts, every gear.',hi:'Gear badlo makkhan jaisa.',
 s:'Gearbox and clutch diagnosis, repair and fluid service.',
 d:'Hard shifting, slipping gears or a burning smell are signs your transmission needs attention. We diagnose manual and automatic gearbox issues, service the clutch and transmission fluid, and repair what is needed.',
 inc:['Gearbox diagnosis and road test','Clutch plate, pressure plate and bearing check','Transmission / gear oil change','Gear linkage and cable adjustment','Leak inspection and seal repair','Automatic transmission check'],
 st:[['Road test','We drive the car to feel the issue.'],['Diagnose','Clutch, fluid and gearbox are inspected.'],['Repair','Parts are serviced or replaced as needed.'],['Test','Final road test for smooth shifting.']],
 sg:['Gears are hard to shift or grind','Clutch slips or feels spongy','Burning smell while driving','Car jerks while changing gears'],
 fq:[['Do you work on automatic cars?','Yes. Share your car model on WhatsApp and we will confirm what we can do for your gearbox.'],['How do I know if my clutch is worn?','Slipping, a high biting point or a burning smell are common signs. Bring it in for a check.']]},
{id:'steering-suspension',n:'Steering & Suspension',i:'steer',c1:'#0f8a5f',c2:'#34d399',car:'#e5e7eb',tag:'Comfort on every road.',hi:'Gaddhe ho ya speed breaker, ride rahegi soft.',
 s:'Shock absorbers, steering, alignment and ride-comfort repairs.',
 d:'Bumpy rides, a pulling steering wheel or knocking sounds over speed breakers mean worn suspension or steering parts. We check shock absorbers, bushes, links and the steering system to bring back a stable, comfortable ride.',
 inc:['Suspension and steering inspection','Shock absorber and strut replacement','Bush, link and ball-joint repair','Steering rack and power-steering check','Wheel alignment and balancing check','Noise diagnosis'],
 st:[['Feel','We test the ride and listen for noises.'],['Lift & check','Suspension and steering parts are inspected.'],['Repair','Worn parts are replaced.'],['Align','Alignment is checked for a straight drive.']],
 sg:['Car pulls to one side','Knocking sound over bumps','Steering feels heavy or loose','Uneven tyre wear'],
 fq:[['Why does my car pull to one side?','It is often alignment, tyre pressure or a worn suspension part. We check and fix the actual cause.'],['Are knocking sounds dangerous?','They often mean worn parts. It is safer to get them checked soon.']]},
{id:'battery-replacement',n:'Battery Replacement',i:'battery',c1:'#4d7c0f',c2:'#a3e635',car:'#1e3a8a',tag:'Instant start, every morning.',hi:'Ek chabi ghumao, gaadi chalu.',
 s:'Battery testing, replacement and charging-system check.',
 d:'A weak battery leaves you stuck at the worst moment. We test your battery and charging system, and if it needs replacing we fit the right battery for your car, clean the terminals and make sure everything charges correctly.',
 inc:['Battery health and voltage test','Alternator and charging-system check','Correct battery fitment for your model','Terminal cleaning and protection','Old battery removal','Jump-start help — call us'],
 st:[['Test','Battery and alternator are tested.'],['Advise','We tell you if it needs charging or replacing.'],['Fit','The right battery is fitted and terminals cleaned.'],['Check','Starting and charging are verified.']],
 sg:['Engine cranks slowly','Battery warning light','Dim headlights at idle','Battery is old or swollen'],
 fq:[['How do I know my battery is weak?','Slow cranking, dim lights and the warning light are common signs. A quick test confirms it.'],['Car not starting — can you help?','Call us on 091668 54001 and tell us your location.']]},
{id:'brake-repair',n:'Brake Repair',i:'brake',c1:'#b91c1c',c2:'#f87171',car:'#f1f5f9',tag:'Stop with confidence.',hi:'Brake lage pakka, safety pehle.',
 s:'Brake pads, discs, fluid and complete brake-system repair.',
 d:'Brakes are the most important safety system on your car. Squealing, grinding or a soft pedal are warnings you should not ignore. We inspect the whole brake system and repair or replace pads, discs, shoes and fluid.',
 inc:['Full brake-system inspection','Brake pad and shoe replacement','Disc and drum check / resurfacing','Brake fluid check and replacement','Caliper and brake-line inspection','Handbrake adjustment'],
 st:[['Inspect','Pads, discs, fluid and lines are checked.'],['Report','We show you what is worn and why.'],['Repair','Parts are replaced or serviced.'],['Test','Braking is road-tested before handover.']],
 sg:['Squealing or grinding when braking','Brake pedal feels soft or goes low','Car pulls while braking','Vibration in the pedal or steering'],
 fq:[['When should brake pads be changed?','When they are worn thin or making noise. We measure them and tell you how much life is left.'],['Is a soft brake pedal dangerous?','It can be. Please get it checked as soon as possible — call us.']]}
];
const byId=Object.fromEntries(S.map(s=>[s.id,s]));
const darker=c=>`color-mix(in srgb,${c} 55%,#000)`;

/* ---------- helpers ---------- */
const gen='Hello The Wave Cars Care! 👋\nI want to know about your car services.\n\nCar model: \nService needed: ';
const svMsg=s=>`Hello The Wave Cars Care! 👋\nI want to enquire about *${s.n}*.\n\nCar model: \nPreferred date/time: \n\nPlease share details.`;
const waBtn=(t,l='WhatsApp Enquiry')=>`<a class="btn wa buzz vib" href="${wa(t)}" target="_blank" rel="noopener">${I.waI}${l}</a>`;
const callBtn=(l='Call Now',c='cl')=>`<a class="btn ${c} buzz vib" style="animation-delay:1.7s" href="${TEL}">${I.call}${l}</a>`;
const head=(e,t,p='')=>`<div class="head rv"><div class="eyebrow">${e}</div><h2>${t}</h2>${p?`<p class="lead" style="margin-top:14px">${p}</p>`:''}</div>`;
const scard=s=>`<article class="sc tilt rv" style="--c1:${s.c1};--c2:${s.c2}"><a class="art" href="#${s.id}" aria-label="${s.n}">${car(s.car,darker(s.car))}<span class="sym">${I[s.i]}</span></a><div class="bd"><h3>${s.n}</h3><p style="margin-top:8px">${s.s}</p><div class="go"><a class="more" href="#${s.id}">View details ${I.arrow}</a><a class="wam vib" href="${wa(svMsg(s))}" target="_blank" rel="noopener">${I.waI}Enquire</a></div></div></article>`;
const waveSvg=`<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60c180 50 360 60 540 30S900 0 1080 20s300 60 360 60v40H0z" fill="#fff" opacity=".35"/><path d="M0 80c200 40 400 40 600 10s420-50 600-20 180 40 240 30v20H0z" fill="#fff"/></svg>`;
const bubbles=n=>Array.from({length:n},(_,k)=>{const s=8+((k*37)%26);return `<i class="bub" style="left:${(k*53)%100}%;width:${s}px;height:${s}px;animation-duration:${6+(k%5)*1.6}s;animation-delay:-${(k*1.3)%8}s"></i>`}).join('');
const cta=(t,m)=>`<section class="band" style="padding-top:0"><div class="wrap cta rv"><div><h2>${t}</h2><p>Open 24 hours · Lalkothi, Jaipur · ${PHS}</p></div><div class="acts" style="margin:0">${waBtn(m)}${callBtn('Call Now','wh')}</div></div></section>`;
const steps4=[['chat','Message or call','WhatsApp or call us with your car and the service you need.'],['pin','Drop in','Visit our Lalkothi workshop — we are open 24 hours.'],['search','We inspect','We check the car and explain the work before starting.'],['key','Drive away','Collect your clean, cared-for car.']];

/* ---------- pages ---------- */
const P={};
P.home=()=>`
<section class="hero">${bubbles(18)}<div class="wrap">
 <div class="rv in">
  <div class="eyebrow">Car wash · Service · Repair</div>
  <h1>We care for your car like you do.</h1>
  <p class="lead" style="margin-top:18px">The Wave Cars Care is Jaipur’s one-stop car care workshop — foam wash, oil service, AC repair, denting-painting, brakes, battery and suspension, all under one roof. Open 24 hours.</p>
  <div class="acts">${waBtn(gen,'Book on WhatsApp')}${callBtn('Call '+PHS,'wh')}</div>
 </div>
 <div class="stage" id="stage"><div class="car3d">${car('#f4f7fb','#7b8aa3')}</div></div>
</div>${waveSvg}</section>
<section class="feat"><div class="wrap">${[['clock','Open 24 hours','Drop your car whenever it suits you.'],['shield','Inspect first','We explain the work before we start.'],['star','Rated 5.0 on Google','Based on 4 customer reviews.']].map(x=>`<div class="fc rv"><div class="ic">${I[x[0]]}</div><div><h3>${x[1]}</h3><p>${x[2]}</p></div></div>`).join('')}</div></section>
<section class="band"><div class="wrap split">
 <div class="pic rv"><img class="logo" src="logo.png" alt="">${car('#1576e8','#0b2f6b')}<div class="tag"><b>9+</b>car services</div></div>
 <div class="rv"><div class="eyebrow">About The Wave</div><h2>A complete car care workshop in Lalkothi, Jaipur</h2><p class="lead" style="margin-top:16px">Instead of visiting one place for a wash, another for servicing and a third for body work, get everything done in one place by one team you can talk to directly.</p>
 <ul class="chk two-col"><li>Washing & detailing</li><li>Mechanical servicing</li><li>Denting & painting</li><li>AC & electrical</li><li>Brakes & suspension</li><li>Open 24 hours</li></ul>
 <div class="acts"><a class="btn cl" href="#about">More about us ${I.arrow}</a></div></div>
</div></section>
<section class="band sky"><div class="wrap">${head('Our services','Everything your car needs','Choose a service to see what’s included — or send a WhatsApp enquiry for that service in one tap.')}<div class="grid">${S.map(scard).join('')}</div></div></section>
<section class="band stats"><div class="wrap">${[['24×7','Open all hours'],['9+','Car services'],['5.0★','Google rating'],['1','Stop for everything']].map(x=>`<div class="rv"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>
<section class="band"><div class="wrap">${head('How it works','Booking takes a minute')}<div class="steps">${steps4.map(x=>`<div class="step rv"><div class="ic">${I[x[0]]}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></div></section>
<section class="band sky"><div class="wrap">${head('Care packages','Pick a package, we’ll do the rest','Prices depend on your car’s size and condition — enquire on WhatsApp for an exact quote.')}<div class="pk">${pkgs()}</div></div></section>
<div style="height:60px"></div>${cta('Ready to give your car the Wave treatment?',gen)}`;

function pkgs(){return [['Basic Shine','Quick refresh',['Foam exterior wash','Wheel & tyre clean','Interior vacuum','Glass cleaning'],0],['Premium Care','Most popular',['Everything in Basic Shine','Hand wax & gloss finish','Dashboard & trim dressing','Engine oil check','Tyre pressure check'],1],['Complete Service','Full check-up',['Everything in Premium Care','Engine oil & filter change','AC performance check','Brake & battery check','Suspension inspection'],0]].map(([n,q,f,h])=>`<div class="pc rv ${h?'hot':''}"><h3>${n}</h3><div class="q">${q} · Price on enquiry</div><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${h?'wh':'cl'} vib" href="${wa(`Hello The Wave Cars Care! 👋\nI am interested in the *${n}* package.\n\nCar model: \nPlease share the price.`)}" target="_blank" rel="noopener">${I.waI}Get quote</a></div>`).join('')}

const phero=(crumb,t,p,c1='#1576e8',c2='#5fb3ff',right='')=>`<section class="shero" style="--c1:${c1};--c2:${c2}">${bubbles(10)}<div class="wrap"><div><div class="crumb"><a href="#home">Home</a> / ${crumb}</div><h1>${t}</h1><p class="lead" style="margin-top:16px">${p}</p><div class="acts">${waBtn(gen)}${callBtn('Call Now','wh')}</div></div>${right}</div>${waveSvg}</section>`;
const stage=(col,dk,extra='')=>`<div class="stage" id="stage"><div class="car3d">${car(col,dk)}${extra}</div></div>`;

P.about=()=>`${phero('About us','About The Wave Cars Care','A car care and repair workshop in Lal Kothi Scheme, Jaipur. Our promise is simple — we care for your car like you do.','#1576e8','#5fb3ff',stage('#1576e8','#0b2f6b','<img class="badge" src="logo.png" alt="">'))}
<section class="band"><div class="wrap split">
 <div class="rv"><div class="eyebrow">Our story</div><h2>Built around one promise</h2><p class="lead" style="margin-top:16px">The Wave started with one idea: car owners in Jaipur deserve a workshop that treats every car — small hatchback or big SUV — with the same care its owner does.</p><p>Instead of visiting different places for washing, servicing and body work, you get everything in one workshop, with one team you can reach directly on WhatsApp or phone, any time of day.</p></div>
 <div class="rv"><div class="eyebrow">What we stand for</div><ul class="chk"><li><span><b>Honesty</b> — we explain the problem and the work before starting.</span></li><li><span><b>Care</b> — your car is handled gently, like it’s our own.</span></li><li><span><b>Availability</b> — open 24 hours for your convenience.</span></li><li><span><b>Complete service</b> — cleaning, mechanical and body work together.</span></li></ul></div>
</div></section>
<section class="band stats"><div class="wrap">${[['24×7','Open all hours'],['9+','Car services'],['5.0★','Google rating'],['1','Stop for everything']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>
<section class="band"><div class="wrap">${head('Our services','Everything under one roof')}<div class="chips" style="justify-content:center">${S.map(s=>`<a class="chip" href="#${s.id}">${s.n}</a>`).join('')}</div></div></section>
${cta('Visit us in Lalkothi',gen)}`;

P.services=()=>`${phero('Services','Our services','Nine services, one trusted team. Tap a service for details, or send a WhatsApp enquiry for that service in one tap.')}
<section class="band"><div class="wrap"><div class="grid">${S.map(scard).join('')}</div></div></section>
<section class="band sky"><div class="wrap">${head('Packages','Popular care packages')}<div class="pk">${pkgs()}</div></div></section>
<div style="height:60px"></div>${cta('Not sure what your car needs? Describe the problem.','Hello The Wave Cars Care! 👋\nMy car has this problem: \n\nCar model: \nPlease suggest the right service.')}`;

const svc=s=>{const k=S.indexOf(s),pv=S[(k+8)%9],nx=S[(k+1)%9];return `
<section class="shero" style="--c1:${s.c1};--c2:${s.c2}">${bubbles(12)}<div class="wrap">
 <div><div class="crumb"><a href="#home">Home</a> / <a href="#services">Services</a> / ${s.n}</div><h1>${s.n}</h1><span class="hin">“${s.hi}”</span><p class="lead" style="margin-top:16px">${s.s} ${s.tag}</p><div class="acts">${waBtn(svMsg(s),'Enquire on WhatsApp')}${callBtn('Call Now','wh')}</div></div>
 ${stage(s.car,darker(s.car),`<span class="badge" style="display:grid;place-items:center;aspect-ratio:1;border-radius:24px;background:rgba(255,255,255,.18);backdrop-filter:blur(6px);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)">${I[s.i].replace('<svg','<svg style="width:55%;height:55%"')}</span>`)}
</div>${waveSvg}</section>
<section class="band"><div class="wrap layout">
 <div>
  <div class="rv"><div class="eyebrow">Overview</div><h2>${s.tag}</h2><p class="lead" style="margin-top:16px">${s.d}</p></div>
  <div class="rv" style="margin-top:36px"><h3 style="font-size:26px">What’s included</h3><ul class="chk two-col">${s.inc.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="rv" style="margin-top:36px"><h3 style="font-size:26px;margin-bottom:18px">Our process</h3><div class="steps">${s.st.map((x,j)=>`<div class="step"><div class="ic" style="background:${s.c1}">${I[[s.i,'search','shield','key'][j]]}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div>
  <div class="rv" style="margin-top:36px"><h3 style="font-size:26px;margin-bottom:18px">Signs you need it</h3><ul class="chk">${s.sg.map(x=>`<li>${x}</li>`).join('')}</ul><p class="lead" style="margin-top:16px;font-size:16px">Exact work and cost depend on your car — we inspect first and tell you before starting.</p></div>
  <div class="rv" style="margin-top:36px"><h3 style="font-size:26px;margin-bottom:18px">Frequently asked questions</h3>${s.fq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>
 </div>
 <aside class="side">
  <div class="box"><h3 style="margin-bottom:14px">All services</h3>${S.map(x=>`<a class="lk ${x.id==s.id?'on':''}" href="#${x.id}">${x.n}<span>›</span></a>`).join('')}</div>
  <div class="box blue"><h3>Need ${s.n.toLowerCase()}?</h3><p style="color:#d6e7ff;margin:8px 0 16px">Send a quick WhatsApp — we reply fast. Open 24 hours.</p><div style="display:grid;gap:10px">${waBtn(svMsg(s),'WhatsApp Enquiry')}${callBtn(PHS,'wh')}</div></div>
 </aside>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap pnav"><a class="btn ol" href="#${pv.id}">← ${pv.n}</a><a class="btn ol" href="#${nx.id}">${nx.n} →</a></div></section>
${cta('Book '+s.n+' today',svMsg(s))}`};
S.forEach(s=>P[s.id]=()=>svc(s));

P['why-us']=()=>`${phero('Why us','Why choose The Wave','Good car care is about trust as much as tools. Here’s what you can expect every time you visit.')}
<section class="band"><div class="wrap"><div class="grid">${[['clock','Open 24 hours','Drop your car whenever it suits your day — early morning or late night.'],['shield','Inspect first','We check your car and explain the work and cost before we touch anything.'],['grid','One-stop workshop','Wash, service, AC, body work and repairs in one place.'],['star','5.0 on Google','Our customers have rated us 5.0 on Google (4 reviews).'],['user','Talk to us directly','Quick answers on WhatsApp and phone — no call centres.'],['pin','Central Jaipur','Easy to reach in Lal Kothi Scheme, Lalkothi.']].map(x=>`<div class="fc tilt rv" style="border:1px solid var(--line);box-shadow:none"><div class="ic">${I[x[0]]}</div><div><h3>${x[1]}</h3><p>${x[2]}</p></div></div>`).join('')}</div></div></section>
<section class="band sky"><div class="wrap split"><div class="pic rv"><img class="logo" src="logo.png" alt="">${car('#e9eef5','#6b7a90')}<div class="tag"><b>24×7</b>open</div></div><div class="rv"><div class="eyebrow">Our care checklist</div><h2>Small habits, big difference</h2><ul class="chk"><li>Seat and floor covers used during mechanical work</li><li>Old parts shown to you on request</li><li>Final check and test before handover</li><li>Clear explanation of what was done</li><li>Reminder for your next service</li></ul></div></div></section>
<div style="height:60px"></div>${cta('Experience the Wave difference',gen)}`;

let bkPre='';
P.booking=()=>`${phero('Book a service','Book a service','Fill in a few details and we’ll turn them into a WhatsApp message to our team. You send it, we reply to confirm.')}
<section class="band"><div class="wrap layout">
 <form id="bk" novalidate>
  <div class="tw"><label>Your name<input id="bn" autocomplete="name" placeholder="e.g. Rahul Sharma"></label><label>Phone<input id="bp" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile"></label></div>
  <div class="tw"><label>Car make & model<input id="bc" placeholder="e.g. Maruti Swift"></label><label>Preferred date<input id="bd" type="date"></label></div>
  <fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:15px;color:var(--b2);margin-bottom:8px">Services needed</legend><div class="svpick">${S.map(s=>`<label><input type="checkbox" value="${s.n}">${s.n}</label>`).join('')}</div></fieldset>
  <label>Anything else?<textarea id="bm" rows="3" placeholder="Describe the problem or special request"></textarea></label>
  <a class="btn wa buzz vib" id="bsend" href="#" target="_blank" rel="noopener" style="justify-self:start">${I.waI}Send booking on WhatsApp</a>
 </form>
 <aside class="side"><div class="box"><h3 style="margin-bottom:12px">Your WhatsApp message</h3><pre class="preview" id="bpv"></pre></div><div class="box blue"><h3>Prefer to talk?</h3><p style="color:#d6e7ff;margin:8px 0 16px">Call us any time — open 24 hours.</p>${callBtn(PHS,'wh')}</div></aside>
</div></section>`;

P.contact=()=>`${phero('Contact','Contact us','Call, WhatsApp or drop by our Lalkothi workshop — we’re open 24 hours.')}
<section class="band"><div class="wrap split" style="align-items:start">
 <div style="display:grid;gap:14px">
  <a class="card vib rv" href="${TEL}"><div class="ic">${I.phone}</div><div><b>Call us</b><span>${PHS}</span></div></a>
  <a class="card vib rv" href="${wa(gen)}" target="_blank" rel="noopener"><div class="ic" style="background:#e6f8ed;color:#1fb855">${I.waI}</div><div><b>WhatsApp</b><span>+91 91668 54001</span></div></a>
  <a class="card rv" href="${MAP}" target="_blank" rel="noopener"><div class="ic">${I.pin}</div><div><b>Address</b><span>${ADDR}</span></div></a>
  <div class="card rv"><div class="ic">${I.clock}</div><div><b>Working hours</b><span>Open 24 hours, all days</span></div></div>
 </div>
 <div class="rv">
  <div class="map"><svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice"><rect width="400" height="320" fill="#e7f0fb"/><g fill="#d3e3f6"><rect x="20" y="20" width="110" height="80" rx="8"/><rect x="250" y="30" width="130" height="70" rx="8"/><rect x="30" y="210" width="120" height="90" rx="8"/><rect x="260" y="200" width="120" height="100" rx="8"/></g><rect x="290" y="130" width="70" height="50" rx="8" fill="#cfe9d6"/><path d="M-10 170 Q140 130 210 150 T420 120" stroke="#fff" stroke-width="18" fill="none"/><path d="M180 -10 L210 330" stroke="#fff" stroke-width="12"/><path d="M-10 115 L420 125" stroke="#fff" stroke-width="8"/><circle cx="200" cy="150" r="30" fill="#1576e8" opacity=".18"><animate attributeName="r" values="12;38;12" dur="2.4s" repeatCount="indefinite"/></circle><path d="M200 152c-13-15-19-23-19-32a19 19 0 0 1 38 0c0 9-6 17-19 32z" fill="#1576e8" stroke="#fff" stroke-width="3"/><circle cx="200" cy="120" r="6" fill="#fff"/><rect x="140" y="170" width="120" height="28" rx="14" fill="#fff"/><text x="200" y="189" text-anchor="middle" fill="#0b2f6b" font-family="Outfit,sans-serif" font-weight="700" font-size="14">The Wave Cars Care</text></svg></div>
  <a class="btn ol" style="margin-top:14px" href="${MAP}" target="_blank" rel="noopener">${I.pin}Open in Google Maps</a>
  <h3 style="margin:30px 0 12px">Quick WhatsApp enquiry</h3>
  <div class="chips">${S.map(s=>`<a class="chip vib" href="${wa(svMsg(s))}" target="_blank" rel="noopener">${s.n}</a>`).join('')}</div>
 </div>
</div></section>`;

/* ---------- chrome ---------- */
const $=id=>document.getElementById(id);
$('tbaddr').innerHTML=I.pin+'Lal Kothi Scheme, Lalkothi, Jaipur';
$('tbtime').innerHTML=I.clock+'Open 24 hours';
$('tbph').innerHTML=`<a href="${TEL}" style="display:inline-flex;gap:7px;align-items:center">${I.phone}${PHS}</a>`;
$('hbtn').innerHTML=I.call+PHS;$('appcall').innerHTML=I.call;$('fabwa').innerHTML=I.waI;$('fabcl').innerHTML=I.call;
const NAV=[['home','Home'],['about','About'],['services','Services'],['why-us','Why us'],['booking','Book'],['contact','Contact']];
$('nav').innerHTML=NAV.map(([h,t])=>h=='services'?`<span class="dd"><a href="#services" data-r="services">Services ▾</a><span class="menu">${S.map(s=>`<a href="#${s.id}" data-r="${s.id}">${I[s.i]}${s.n}</a>`).join('')}</span></span>`:`<a href="#${h}" data-r="${h}">${t}</a>`).join('');
$('tabbar').innerHTML=`<a href="#home" data-r="home">${I.home}Home</a><a href="#services" data-r="services">${I.grid}Services</a><a href="#booking" class="mid" data-r="booking"><span class="buzz">${I.waI.replace('<svg','<svg style="width:28px;height:28px"')}</span>Book</a><a href="#why-us" data-r="why-us">${I.star}Why us</a><a href="#contact" data-r="contact">${I.pin}Contact</a>`;
$('fsv').innerHTML=S.map(s=>`<a href="#${s.id}">${s.n}</a>`).join('');

/* ---------- router ---------- */
const app=$('app');let io;
function go(){
 let r=(location.hash||'#home').slice(1);if(!P[r])r='home';
 const s=byId[r];
 app.innerHTML=`<div class="page">${P[r]()}</div>`;
 $('fabwa').href=wa(s?svMsg(s):gen);
 document.title=(s?s.n+' · ':r=='home'?'':(NAV.find(n=>n[0]==r)||['',''])[1]+' · ')+'The Wave Cars Care';
 document.querySelectorAll('[data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r==r||(a.dataset.r=='services'&&!!s)));
 window.scrollTo(0,0);
 if(io)io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 app.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
 if(r=='booking')initBk();
}
function initBk(){
 const f=$('bk'),pv=$('bpv'),snd=$('bsend');$('bd').min=new Date().toISOString().slice(0,10);
 try{const o=JSON.parse(localStorage.getItem('wave-bk')||'{}');['bn','bp','bc'].forEach(k=>{if(o[k])$(k).value=o[k]})}catch(e){}
 const up=()=>{const v=k=>$(k).value.trim();const ss=[...f.querySelectorAll('.svpick input:checked')].map(x=>x.value);
  const m=`Hello The Wave Cars Care! 👋\nI want to book a service.\n\nName: ${v('bn')||'-'}\nPhone: ${v('bp')||'-'}\nCar: ${v('bc')||'-'}\nService(s): ${ss.join(', ')||'-'}\nPreferred date: ${v('bd')||'-'}\nNote: ${v('bm')||'-'}`;
  pv.textContent=m;snd.href=wa(m);
  try{localStorage.setItem('wave-bk',JSON.stringify({bn:v('bn'),bp:v('bp'),bc:v('bc')}))}catch(e){}};
 f.addEventListener('input',up);f.addEventListener('change',up);f.addEventListener('submit',e=>e.preventDefault());up();
}
addEventListener('hashchange',go);

/* 3D tilt for cards + hero car, vibration on tap */
document.addEventListener('pointermove',e=>{
 const st=$('stage');
 if(st){const b=st.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;const c=st.querySelector('.car3d');if(c&&Math.abs(x)<1.5&&Math.abs(y)<1.5)c.style.transform=`rotateY(${x*24}deg) rotateX(${-y*12}deg)`}
 const t=e.target.closest&&e.target.closest('.tilt');if(!t)return;
 const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
 t.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;
});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('.tilt');if(t&&!t.contains(e.relatedTarget))t.style.transform=''});
document.addEventListener('click',e=>{if(e.target.closest('.vib')){try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(_){}}});
go();
}
