/* Local editing layer. Online publishing requires connecting a CMS/backend later. */
window.JaforContent = {
  async getProjects(){
    try { const saved=localStorage.getItem('jafor_projects'); if(saved) return JSON.parse(saved); } catch(e){}
    const response=await fetch('data/projects.json'); return response.json();
  },
  getSettings(){
    const defaults={email:'abu.jafor.arch.06.09@gmail.com',phone:'',whatsapp:'+8801777933129',location:'Bangladesh',intro:'An emerging architecture professional interested in people, place and the built environment.'};
    try{return {...defaults,...JSON.parse(localStorage.getItem('jafor_settings')||'{}')}}catch(e){return defaults}
  },
  saveProjects(data){localStorage.setItem('jafor_projects',JSON.stringify(data));},
  saveSettings(data){localStorage.setItem('jafor_settings',JSON.stringify(data));},
  getHomepage(){
    const defaults={heroLine1:'Architecture is my',heroLine2:'passion over profession.',heroRoles:'ARCHITECT, DESIGNER, RESEARCHER',heroKicker:'ARCHITECTURE / RESEARCH / VISUALIZATION',introBand:'An emerging architecture professional interested in people, place and the built environment. Exploring design through spatial thinking, research and visual communication.',academicIntro:'Academic projects, studio explorations and research developed through architectural education.',professionalTitle:'Design, visualization & client collaboration.',professionalDescription:'Visualizer at Mohona Building Design And Idea. Contributing to architectural visualization and design communication. Selected professional visualization work is shown here — starting with a modern two-storey house visualised in SketchUp and Lumion.',aboutLead:'I’m MD. Abu Jafor, from the Department of Architecture at Gopalganj Science and Technology University (GSTU), Bangladesh.',aboutText:'My interests span architectural design, housing, urban development, research and visualization. I enjoy exploring how design can respond to people, place, culture and everyday needs.',education:'Department of Architecture, GSTU, Bangladesh',experience:'Visualizer, Mohona Building Design And Idea',interests:'Architecture · Housing · Urban Design · Visualization',skills:'AutoCAD, SketchUp, Lumion, Adobe Photoshop, Architectural Visualization, Urban & Housing Research',services:'Architectural Design, 3D Visualization, Interior Concepts, Design Presentation',contactText:'For architectural projects, visualization collaborations, research and professional inquiries.',portrait:'',heroBackground:'',professionalImage:''};
    try{return {...defaults,...JSON.parse(localStorage.getItem('jafor_homepage')||'{}')}}catch(e){return defaults}
  },
  saveHomepage(data){localStorage.setItem('jafor_homepage',JSON.stringify(data));},
  async savePdf(id, blob){const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('jafor_portfolio_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('pdfs');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readwrite');tx.objectStore('pdfs').put(blob,id);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error)});},
  async getPdf(id){const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('jafor_portfolio_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('pdfs');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return new Promise((resolve,reject)=>{const r=db.transaction('pdfs').objectStore('pdfs').get(id);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)});},
  async deletePdf(id){const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('jafor_portfolio_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('pdfs');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readwrite');tx.objectStore('pdfs').delete(id);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error)});},
  async exportAll(){return {settings:this.getSettings(),homepage:this.getHomepage(),projects:await this.getProjects(),exportedAt:new Date().toISOString()}}
};
(function applySettings(){
 const s=window.JaforContent.getSettings();
 document.querySelectorAll('[data-site-email]').forEach(el=>{el.href='mailto:'+s.email;el.textContent=(s.email||'')+' ↗'});
 document.querySelectorAll('[data-site-whatsapp]').forEach(el=>{const n=s.whatsapp||'';el.href='https://wa.me/'+n.replace(/[^0-9]/g,'');el.textContent='WhatsApp: '+n+' ↗';el.hidden=!n;});
 document.querySelectorAll('[data-site-phone]').forEach(el=>{el.href='tel:'+s.phone;el.textContent=s.phone;el.hidden=!s.phone});
})();

(function applyHomepage(){
 const h=window.JaforContent.getHomepage(); const set=(sel,val)=>{const el=document.querySelector(sel);if(el&&val!==undefined)el.textContent=val;};
 const statement=document.querySelector('.hero-statement'); if(statement){statement.innerHTML='';statement.append(document.createTextNode(h.heroLine1+' '));const span=document.createElement('span');span.textContent=h.heroLine2;statement.append(span);}
 const roles=document.querySelector('.hero-roles');if(roles){roles.innerHTML='';h.heroRoles.split(',').map(x=>x.trim()).filter(Boolean).forEach((r,i)=>{if(i){const sep=document.createElement('i');roles.append(sep);}const sp=document.createElement('span');sp.textContent=r.toUpperCase();roles.append(sp);});}
 set('.hero-kicker span:first-child',h.heroKicker);set('.intro-band p',h.introBand);set('.work-section .section-top>p',h.academicIntro);set('.professional-copy h3',h.professionalTitle);set('.professional-copy p',h.professionalDescription);set('.about-lead',h.aboutLead);
 const about=document.querySelector('.about-body p:not(.about-lead)');if(about)about.textContent=h.aboutText;
 const info=document.querySelectorAll('.info-grid b');if(info[0])info[0].textContent=h.education;if(info[1])info[1].textContent=h.experience;if(info[2])info[2].textContent=h.interests;if(info[3])info[3].textContent=window.JaforContent.getSettings().location||'Bangladesh';
 const skills=document.querySelector('.skills-list');if(skills){skills.innerHTML='';h.skills.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{const el=document.createElement('span');el.textContent=x;skills.append(el);});}
 const services=document.querySelector('.service-strip');if(services){const label=services.querySelector('span');services.innerHTML='';if(label)services.append(label);h.services.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{const el=document.createElement('div');el.textContent=x;services.append(el);});}
 set('.contact-section>p',h.contactText);
 if(h.portrait){const img=document.querySelector('.portrait-frame img');if(img)img.src=h.portrait;}
 if(h.heroBackground){const hero=document.querySelector('.hero');if(hero)hero.style.setProperty('--custom-hero-image',`url("${h.heroBackground}")`);}
 if(h.professionalImage){const holder=document.querySelector('.professional-image');if(holder){const placeholder=holder.querySelector('.prof-placeholder');if(placeholder)placeholder.remove();let img=holder.querySelector('img');if(!img){img=document.createElement('img');img.className='professional-upload-image';holder.prepend(img);}img.src=h.professionalImage;img.alt='Selected professional project';img.style.cssText='width:100%;height:100%;object-fit:cover;position:absolute;inset:0';}}
})();
