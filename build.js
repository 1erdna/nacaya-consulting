const fs=require('fs'), {pillars,legislation,research,columns}=require('./data.json');
const company="Nacaya Public-SectoralDev Consulting", doc="Dr. Ian Mark Q. Nacaya, CESE", email="nacayainsights@gmail.com";
const paths={
research:'M3 3h19v22H3zM7 8h11M7 12h6M7 16h3M7 20h2M19 27a7 7 0 1 0 0-14 7 7 0 1 0 0 14ZM24 25l6 6M16 20l2 2 4-5',
institution:'M1 10 16 2l15 8v2H1zM5 15v10m7-10v10m8-10v10m7-10v10M3 27h26M1 30h30M15 8h2',
growth:'M2 29h28M6 25v-6h4v6m4 0V14h4v11m4 0V10h4v15M2 15C10 13 19 9 25 2M17 3l8-1 1 6',
book:'M12 6C8 3 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-1-10 2v15',

government:'M2 9h20L12 3 2 9Zm2 2v7m5-7v7m6-7v7m5-7v7M3 20h18M1 22h22M12 6v.1',
policy:'M4 3h12v5M4 3v17h12v-4M7 7h5m-5 4h3m1 5 1-4 8-8 3 3-8 8-4 1Zm7-10 3 3',
plan:'M2 4l7-2 6 3 7-2v16l-7 2-6-3-7 2V4Zm7-2v16m6-13v16M5 10l2 1m4-2 2-1m4 5 3-3',
shield:'M12 2c3 2 7 3 9 3 0 8-1 13-9 17C4 18 3 13 3 5c2 0 6-1 9-3ZM7 12l3 3 7-7',
partner:'M2 5h5l1 2 5-2 4 2 5-1v10h-3M2 5v11h3l5 4q2 1 3-1 3 1 3-2 3 1 3-2l-6-5q-6 5-5 1l4-5M6 7l-1 9m13-9 1 8m-9 1 3 3m0-5 3 3',
leaf:'M4 19C-1 2 16 8 21 2c1 9-1 20-14 17M2 22 16 10',
people:'M8 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1 21v-2a7 7 0 0 1 14 0v2m0-19a4 4 0 0 1 0 8m2 3q6 1 6 8',
chart:'M2 2v19h20M6 17v-5m5 5V9m5 8v-4m5 4V6M5 9l6-5 5 4 6-6',
down:'M6 9l6 6 6-6',file:'M5 2h9l5 5v15H5zM14 2v6h5m-10 4h6m-6 4h6',
calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M8 15h2m4 0h2',
mail:'M2 4h20v16H2zM2 5l10 8L22 5',menu:'M2 5h20M2 12h20M2 19h20',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'};
const icon=n=>`<svg class="i ${n}" aria-hidden="true" viewBox="0 0 ${["research","institution","growth"].includes(n)?"32 32":"24 24"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[n]}"/></svg>`;
const logo=`<a class="logo" href="./" aria-label="${company} home"><img width="54" height="58" src="mark.svg" alt=""><span>NACAYA<small>Public-SectoralDev Consulting</small></span></a>`;
const nav=[
["Home","./"],["About Us","about",["Firm Profile","about"],["Mission & Vision","about#mission"],["Principal Consultant","profile"],["Executive Résumé","profile#resume"]],
["Services","services",["Three Pillars","services"],["Thematic Areas","services#areas"],["N Insights Frameworks","services#frameworks"],["Engagement Options","services#engagement"]],
["Portfolio","portfolio",["Legislative Work","portfolio"],["Projects & Engagements","portfolio#projects"],["International Engagements","portfolio#international"]],
["Knowledge Hub","knowledge",["Research & Publications","knowledge"],["Policy Briefs","knowledge#briefs"],["N Insights","knowledge#insights"],["Learning Resources","knowledge#learning"]],
["Advocacies","advocacies"],["Contact","contact"]];
const btn=(label,path,kind="",symbol="")=>`<a class="btn ${kind}" href="${path}">${symbol?icon(symbol):''}${label}</a>`;
const request=btn('Request a Consultation','contact?type=consultation','primary','calendar'),resume=btn('Executive Résumé','profile#resume','outline','file'),firm='<a href="Firm-Profile.pdf?v=ysalina" class="btn" download>Download Corporate Magazine (PDF)</a>';
const lead=(k,title,description)=>`<section class="lead"><div class="wrap"><div class="label">${k}</div><h1>${title}</h1><p>${description}</p></div></section>`;
const section=(id,k,title,body,tone='')=>`<section class="block ${tone}" id="${id}"><div class="wrap"><div class="label">${k}</div><h2>${title}</h2>${body}</div></section>`;
const cards=items=>`<div class="cards">${items.map(([title,desc,link])=>`<article><h3>${title}</h3><p>${desc}</p>${link||""}</article>`).join('')}</div>`;
const links=list=>`<div class="entries">${list.map(([title,pub,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><small>${pub}</small><h3>${title}</h3><span>Read ${url.includes('mindanao')?'column':'study'}</span></a>`).join('')}</div>`;
const actions=(...arr)=>'<div class="actions">'+arr.join('')+'</div>';
const faq=(list)=>list.map(([t,c])=>`<details><summary>${t}</summary><div>${c}</div></details>`).join("");
function page(slug,title,body){
let header=nav.map(([label,url,...sub])=>{
let active=slug==url||slug=='profile'&&url=='about'||slug=='index'&&url=='./';
return sub.length?`<div class="group"><button aria-controls="menu-${url}" class="${active?'active':''}" aria-expanded="false">${label}${icon('down')}</button><div id="menu-${url}" class="drop">${sub.map(([l,p])=>`<a href="${p}">${l}</a>`).join('')}</div></div>`:`<a class="${active?'active ':''}${url=='contact'?'contactBtn':''}" href="${url}">${label}</a>`}).join('');
fs.writeFileSync('docs/'+slug+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${company}</title>
<meta name="description" content="Governance, policy, planning and capacity building with Dr. Ian Mark Q. Nacaya in Cagayan de Oro City, Philippines."><meta name="theme-color" content="#102b3e"><link rel="preload" href="fonts/CormorantGaramond_700Bold.woff" as="font" type="font/woff" crossorigin><link rel="icon" href="mark.svg"><link rel="stylesheet" href="style.css"><script defer src="ui.js"></script></head>
<body class="page-${slug}"><a href="#main" class="skip">Skip to content</a><header><div class="wrap bar">${logo}<button id="toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button><nav id="nav" aria-label="Primary">${header}</nav></div></header>
<main id="main">${body}</main>
${slug=='contact'?'':`<aside><div class="wrap"><h2>Work with us</h2>${actions(request,btn("Partner With Us","contact?type=partnership","line"))}</div></aside>`}
<footer><div class="wrap"><div>${logo}<p>Cagayan de Oro City, Philippines</p><a href="mailto:${email}">${email}</a></div><div><b>Consulting</b><a href="about">About the firm</a><a href="services">Our services</a><a href="contact?type=proposal">Request a Proposal</a></div><div><b>Dr. Nacaya</b><a href="profile">Executive profile</a><a href="portfolio">Legislative work</a><a href="knowledge#insights">N Insights</a></div><div><b>Downloads</b><a href="Executive-Resume.pdf" download>Executive résumé (PDF)</a><a href="Firm-Profile.pdf?v=ysalina" download>Corporate magazine (PDF)</a></div></div><div class="wrap legal"><div class="photoCredit"><a href="https://commons.wikimedia.org/wiki/File:CDO_River%2C_Gov._Ysalina_Bridge_drone_%28Cagayan_De_Oro_City%3B_03-19-2026%29.jpg">Cagayan de Oro River and Ysalina Bridge</a> by Patrickroque01, Wikimedia Commons. Photo and responsive crops under <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized for the web.</div>© 2026 ${company}<a href="#main">Back to top</a></div></footer></body></html>`.replace(/href="(profile|contact|about|knowledge|portfolio|services|advocacies)(?=["?#])/g,'href="$1.html'));
}
const magazine=`<section class="edition">
  <div class="wrap">
    <a class="cover" href="Firm-Profile.pdf?v=ysalina" aria-label="Read the NPSdC corporate magazine"><img loading="lazy" width="630" height="890" src="magazine.webp?v=ysalina" alt="NPSdC corporate magazine featuring Ysalina Bridge over the Cagayan de Oro River"></a>
    <div><div class="label">December 2026 edition</div><h2>NPSdC Corporate Magazine</h2>
    <p>Meet the principal consultant and explore the three pillars, 12 thematic areas and proposed N Insights frameworks in the full 12-page magazine.</p>
    ${actions(btn('Read Magazine','Firm-Profile.pdf?v=ysalina','primary','book'),'<a class="btn line" href="Firm-Profile.pdf?v=ysalina" download>Download PDF</a>')}</div>
  </div>
</section>`;
page("index",doc,`<section class="hero">
  <div class="landscape"><picture><source media="(max-width: 700px)" srcset="ysalina-bridge-small.webp"><img fetchpriority="high" src="ysalina-bridge.webp" width="1600" height="1200" alt="Aerial view of Governor Ysalina Bridge over the Cagayan de Oro River"></picture></div>
  <div class="wrap intro">
    <div class="copy"><div class="label">Our mandate</div>
      <h1><span>Transforming Governance.</span> <span>Strengthening Institutions.</span> <span>Advancing Sustainable<br>Development.</span></h1>
      <p>NPSdC helps local governments and development partners improve public services, strengthen their teams and plan for resilient communities.</p>
      ${actions(request,resume)}
    </div>
    <a class="signature" href="profile">
      <img src="ian-small.webp" width="300" height="400" alt="">
      <span><strong>${doc}</strong><small>Principal Consultant</small></span>
    </a>
  </div>
</section>
<div class="principles"><div class="wrap">
  <div>${icon('research')}Evidence-Informed</div>
  <div>${icon('institution')}Institution-Centered</div>
  <div>${icon('growth')}Development-Driven</div>
</div></div>
<section class="block first" id="pillars"><div class="wrap"><div class="row"><div><div class="label">Consulting services</div><h2>Three Strategic Pillars</h2></div>${btn('View All 12 Thematic Areas','services#areas','outline','grid')}</div>
<div class="expertise">${pillars.map(p=>`<a class="${p.id}" href="services#${p.id}">${icon(p.icon)}<h3>${p.title}</h3><p>${p.description}</p><span>Explore ${p.areas.length} thematic areas</span></a>`).join('')}</div></div></section>
<section class="block muted"><div class="wrap founder"><img src="ian-nacaya.jpg" alt="Dr. Ian Mark Q. Nacaya" loading="lazy" width="1086" height="1448"><div><div class="label">Principal consultant</div><h2>Dr. Ian Mark Q. Nacaya</h2><p>From Barangay Nazareth to six terms on the Cagayan de Oro City Council, Dr. Nacaya has worked on decisions that shape daily life, from access to water to how communities prepare for floods.</p><p>He brings that experience to public administration classrooms and to the organizations he advises.</p>${actions(btn('Executive Profile','profile'),btn('Legislative Work','portfolio','outline'))}<blockquote>“After years in public service, I remain convinced that development should ultimately be measured by its impact on people, not merely by completed projects.”<cite>Dr. Ian Mark Q. Nacaya · <a href="${columns[1][2]}">N Insights</a></cite></blockquote></div></div></section>
${section('writing','Knowledge hub','N Insights',links(columns.slice(0,3))+actions(btn("Explore Publications","knowledge","outline"))) }${magazine}`);

page('about','About Us',lead('About us',company,'Based in Cagayan de Oro City, NPSdC advises government agencies, local governments and development partners on policy, planning and public services.')+
section('firm','Firm profile','How we work',`<div class="split"><div><p>Dr. Ian Mark Q. Nacaya founded the practice in July 2025 after six terms on the city council. Its work begins with a question people can answer from experience. Where does a decision, project or service break down?</p><p>We bring the people responsible for a service together with those who use it. We review the evidence, compare options and agree on who will carry out each step.</p></div><div><h3>Who we work with</h3><p>National agencies, local governments, international development organizations, donors, NGOs, civil society groups, academic institutions and private enterprises.</p>${actions(btn('Meet the Principal Consultant','profile','outline'))}</div></div>`)+
section('mission','Guiding principles','Mission & Vision',cards([['Our mission','Empower institutions through practical, evidence-informed governance solutions, strategic direction, leadership development and collaborative implementation.'],['Our vision','Responsive, accountable and resilient institutions that enable inclusive and sustainable development.'],['Our approach','We use research and local experience to guide decisions. We work with each institution to match its responsibilities with the people and resources it needs to deliver results.']]),'muted')+magazine);
const thematicAreas=pillars.map(p=>`
<section class="pillar ${p.id}" id="${p.id}">
  <div>${icon(p.icon)}<h2>${p.title}</h2><p>${p.description}</p></div>
  <div>${p.areas.map(([id,title,scope,outputs])=>`
    <details id="${id}"><summary>${title}</summary>
    <div><p>${scope}</p><h3>Sample deliverables</h3><p>${outputs}</p>
    ${actions(btn('Request a Proposal','contact?type=proposal&amp;service='+id))}</div></details>`).join('')}
  </div>
</section>`).join('');
const frameworks=[
 ['Institutional Diagnostic Framework','Compare an organization’s mandate with its staffing, resources and performance to identify where support is most needed.'],
 ['Governance Development Framework','Examine how offices make decisions, who answers for them and how residents experience the resulting services.'],
 ['Strategic Development Framework','Set objectives, rank investments and agree on how to measure progress toward a development priority.'],
 ['Resilience and Sustainability Framework','Build disaster preparedness, climate resilience and environmental protection into long-term plans and budgets.']
];
page('services','Consulting Services',lead('NPSdC consulting services','Three Strategic Pillars','Explore 12 thematic areas. Open an area to see how we can help, what your team could receive and how to request a proposal.')+
`<div class="wrap"><div class="jump" aria-label="Strategic pillars" role="navigation">${pillars.map(p=>`<a class="${p.id}" href="#${p.id}">${p.title}</a>`).join('')}</div>
<div id="areas">${thematicAreas}</div></div>`+
section('frameworks','Proposed consulting frameworks','N Insights',`<p>These four proposed frameworks guide the first conversation with a client. We agree on measures, scoring, participation and validation for each engagement. The frameworks have not been independently validated.</p>${faq(frameworks.map(([t,d])=>[t,`<p>${d}</p>`]))}${actions(firm)}`,'muted')+
section('partners','Client sectors','Who we work with',cards([
 ['Government agencies and LGUs','Review a proposed ordinance, plan transport and water services or assess how a local office delivers services.'],
 ['NGOs and civil society','Set organizational priorities, involve residents in program design and prepare funding proposals.'],
 ['INGOs and development partners','Develop country strategies, review sector policies and agree on how government and community partners will measure results.']
]))+
section('engagement','Ways to work together','Engagement options',`<div class="cards">${[['advisory','Advisory Services','Bring a policy choice or organizational challenge for a focused review of the evidence, options and risks.'],['training','Training','Plan a seminar, leadership workshop or coaching session around decisions your team makes at work.'],['technical','Technical Assistance','Work alongside your team to draft a plan, ordinance or evaluation framework and prepare for implementation.']].map(([id,title,t])=>`<article id="${id}"><h3>${title}</h3><p>${t}</p><a class="textLink" href="contact?type=${id}">Inquire about ${title.toLowerCase()}</a></article>`).join('')}</div>`,'muted'));
const history=[
['July 2025–present','Founder & Principal Governance Consultant','Dr. Nacaya founded Nacaya Public-SectoralDev Insights Consulting to advise local governments and development organizations on policy, land use, energy planning and partnerships. He also advises the Cagayan de Oro City Mayor’s Office on volunteerism and civic engagement.'],
['2025–present','Teaching and research','He teaches public administration, leadership and project management at Capitol University Graduate School and City College of Ormoc. In 2025 he taught at the University of Science and Technology of Southern Philippines.'],
['2023–present','Chief Executive Officer, 88N Solution, Inc.','He directs farm operations, manages staff and allocates resources.'],
['2004–2013 and 2016–2025','City Councilor, Cagayan de Oro','Served six elected terms, including three as Majority Floor Leader in 2010–2013 and 2016–2022. He chaired the Public Utilities Committee from 2004 to 2010 and the People’s Law Enforcement Board from 2007 to 2013. His other committee assignments included planning, laws and rules, public safety and economic enterprises.'],
['1997–2004','Punong Barangay, Nazareth','Led frontline services, health programs and barangay justice. As city president of the Liga ng mga Barangay from 2001 to 2004, he represented barangays on the City Council.'],
['1992–1996','Youth leadership','Served as SK chairperson of Nazareth and, from 1993, as city federation president and regional chairman in Northern Mindanao. He represented young people on the City Council from 1993 to 1996.']];
page('profile','Executive Profile',`<section class="profileIntro"><div class="wrap bio"><img src="ian-nacaya.jpg" width="1086" height="1448" alt="${doc}"><div><div class="label">Founder & Principal Governance Consultant</div><h1>${doc}</h1><h3>Doctor of Public Administration</h3><p>Dr. Nacaya is a former Cagayan de Oro City Councilor, public administration professor and researcher. His doctoral work examined how barangay disaster committees in the Tagoloan River Basin carry out their responsibilities.</p>${actions(btn('View Executive Résumé','Executive-Resume.pdf'),'<a class="btn outline" href="Executive-Resume.pdf" download>Download PDF · 2 pages</a>')}</div></div></section>`+
section('resume','December 2026','Executive Résumé',`<div class="experience">
<div><strong>24 years</strong>on the City Council, including 18 elected and six ex officio</div>
<div><strong>9 years</strong>as Majority Floor Leader during three council terms</div>
<div><strong>7 years</strong>as Punong Barangay of Nazareth</div>
</div>${actions('<a class="btn" href="Executive-Resume.pdf" download>Download Executive Résumé (PDF)</a>',btn('View Portfolio','portfolio','outline'))}`+history.map(([year,t,d])=>`<div class="history"><b>${year}</b><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')),
section('credentials','Education and service','Qualifications & Recognition',faq([
['Degrees and executive eligibility','<p>Xavier University – Ateneo de Cagayan awarded Dr. Nacaya his Doctor of Public Administration in 2021, Master in Public Administration in 2007 and BS Commerce in Management in 1993. He received Career Executive Service Eligibility (CESE) on November 11, 2026.</p>'],
['Executive training','<p>He studied strategic management at the Asian Institute of Management, local administration through KOICA, and urban and regional planning at UP Diliman’s School of Urban and Regional Planning. His training also includes USAID’s local public finance management program.</p>'],
['Professional and civic leadership','<p>He chaired the Philippine Councilors League in Region X and the city’s People’s Law Enforcement Board. He also served as president of the Rotary Club of Cagayan de Oro in 2011–2012, when he led support for 34 homes after Tropical Storm Sendong. He is a Paul Harris Fellow.</p>'],
['Selected awards','<p>His recognitions include the USTP Research and Innovation Summit Oral Presentation Award in 2023, the Philippine Councilors League Region X Outstanding Leadership Award and Rotary recognition for community service.</p>']]),'muted'));
page('portfolio','Portfolio',lead('Portfolio','Legislative Work','Selected measures Dr. Nacaya authored or helped advance during six terms on the Cagayan de Oro City Council.')+
section('measures','Cagayan de Oro City','Policy by sector',faq(legislation.map(([s,t,d])=>[s,`<h3>${t}</h3><p>${d}</p>`])))+
section('projects','Local practice','Projects & Engagements',cards([['City development plans','Contributed to reviews of the Comprehensive Land Use Plan, Comprehensive Development Plan and Executive-Legislative Agenda to align city priorities and public spending.'],['Civic engagement','Advises the Office of the City Mayor on how volunteers and community organizations can take part in local programs.'],['Tagoloan River Basin','Worked as a research assistant on a Xavier University and CHED project integrating ecological, hydrologic and sediment transport models for the basin.']]),'muted')+
section('international','Professional exchange','International Engagements',faq([['Research presentations','<p>Dr. Nacaya presented at the Ecosystem Services Partnership World Conference in Hannover in 2019 and the ESP Europe Conference in Prague in 2026.</p>'],['Cities and biodiversity','<p>His international engagements include the Global Biodiversity Summit in Montréal in 2022 and the Asia Smart City Conference in Yokohama in 2019.</p>'],['Local administration','<p>He participated in the 104th ICMA Annual Conference in Baltimore in 2018 and the KOICA local administration course in South Korea in 2010.</p>']])+actions(btn("Explore Publications","knowledge"))));
page('advocacies','Advocacies',lead('Advocacies','Public priorities','Four priorities connect Dr. Nacaya’s work in local government, teaching and research.')+section('priorities','Community life','From policy to practice',[
['Good governance','Invite community organizations into planning early enough to change a proposal. Publish the decision and explain who will carry it out.','portfolio','Legislative work'],
['Environmental sustainability','Connect upland land use, river health and coastal livelihoods in a single planning process. Include energy efficiency in investment decisions.','knowledge#insights','Read N Insights'],
['Disaster resilience','Ask barangay committees to test their plans with residents. Check who receives warnings and how households can reach safe locations.','knowledge','Explore the research'],
['Inclusive development','Measure education investments by what children learn. Bring parents, teachers and barangay leaders together to identify students who need support.','knowledge#briefs','Read policy briefs']].map(([t,d,url,l])=>`<div class="history"><h3>${t}</h3><div><p>${d}</p><a class="textLink" href="${url}">${l}</a></div></div>`).join('')));
page('knowledge','Knowledge Hub',lead('Knowledge hub','Research & Publications','Dr. Nacaya, Ester L. Raagas and Astrid L. Sinco studied how barangay committees manage disaster risk in river basin communities in the southern Philippines.')+
section('research','Selected studies','Disaster risk governance',links(research)+'<p>In 2026, <i>Silliman Journal</i> accepted Dr. Nacaya’s study on rehabilitation and recovery, the fourth topic in his disaster risk research.</p>')+
section('briefs','Practice notes','Policy Briefs',faq([
['How can local school boards track learning?','<p>Give the school board a quarterly view of attendance, reading progress and access to learning support. Compare these measures with spending by school. Before funding another intervention, ask teachers which barriers the previous investment removed.</p><p>Start with a pilot in schools requesting extra support. Review aggregate results with parents before expanding it.</p>'],
['Who owns a cross-office development priority?','<p>Choose one outcome shared by several departments, such as reliable water access in upland barangays. Assign a lead office and document what each partner can decide. Record the budget, reporting date and a measure residents can verify.</p><p>At the next budget review, compare progress with the original service gap. Agree on a corrective action and publish the office responsible.</p>']]),'muted')+
section('insights','Perspectives on leadership and community life','N Insights',links(columns))+
section('learning','For teams and classrooms','Learning Resources',faq([['Workshop exercise · Map a service delay','<p>Choose a request that moves through at least two offices. Have participants draw the steps from the resident’s first visit to the final decision. Record waiting time, duplicated information and who has authority to move the request forward.</p><p>Agree on one change to test for a month and one measure the team will review afterward.</p>'],['Discussion guide · Read a disaster risk study','<p>Read one study above. Identify the duty being assessed, the evidence used to evaluate it and one limitation. Which observations would your own barangay need to gather before reaching a similar conclusion?</p><p>Draft a one-page recommendation identifying the lead office, resources needed and a date for review.</p>']]),'muted'));

page("contact","Contact",lead("Contact us","Work with Dr. Nacaya","Request a consultation, invite Dr. Nacaya to speak or discuss a partnership.")+`<section class="block"><div class="wrap split contact"><div><h2>Get in touch</h2><p>${company}<br>Cagayan de Oro City, Philippines</p><a class="textLink" href="mailto:${email}">${email}</a><p>For a proposal, include the project location, proposed timeline and the result your team needs.</p></div>
<form id="inquiry"><label>Inquiry type<select name="type">${Object.entries({consultation:'Consultation',proposal:'Request for proposal',partnership:'Partnership',training:'Training or speaking invitation',advisory:'Advisory services',technical:'Technical assistance'}).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label><label>Area of interest<select name="service"><option value="">General inquiry</option>${pillars.map(p=>`<optgroup label="${p.title}">${p.areas.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label>Your name<input name="person" autocomplete="name" maxlength="90" required></label><label>Organization (optional)<input name="org" autocomplete="organization" maxlength="100"></label><label>Email<input type="email" name="reply" autocomplete="email" required maxlength="150"></label><label>How can we help?<textarea rows="5" maxlength="900" name="message" required></textarea></label>
<p>This opens a draft in your email app. Review it there and press Send. This website does not store your inquiry.</p><div class="actions"><button class="btn" type="submit">${icon('mail')}Open Email Draft</button><button class="btn outline" type="button" id="copy">Copy Inquiry</button></div><output aria-live="polite"></output></form></div></section>`);

