(async()=>{
 const root=document.getElementById('project-list'); if(!root)return;
 const loadedProjects=await window.JaforContent.getProjects();
 const projects=loadedProjects.map(p=>{
   if(p.category==='research') return {...p,category:'academic'};
   return p;
 });
 const pageCategory=root.dataset.category;
 const visibleProjects=pageCategory?projects.filter(p=>p.category===pageCategory):projects;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function card(p,i){return `<article class="archive-card" data-category="${esc(p.category)}"><a href="project.html?slug=${encodeURIComponent(p.slug)}" class="archive-card-image ${esc(p.artClass||'')}">${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.coverAlt||p.title)}">`:`<span class="archive-placeholder-mark">${String(i+1).padStart(2,'0')}</span>`}<span class="archive-card-open">VIEW PROJECT ↗</span></a><div class="archive-card-meta"><span>${esc(p.typeLabel||p.category.toUpperCase())}</span><span>${esc(p.year||'')}</span></div><h2><a href="project.html?slug=${encodeURIComponent(p.slug)}">${esc(p.title)}</a></h2><p>${esc(p.shortDescription)}</p></article>`}
 root.innerHTML=visibleProjects.map(card).join('') || '<p class="empty-gallery">No projects have been added to this collection yet.</p>';
 /* Premium motion — staggered scroll-reveal for archive cards (29 Nov 2026).
    The reveal-ready class is added only here, so cards stay visible
    if this script never runs. Delay is per card position, 0.12s apart. */
 root.classList.add('reveal-ready');
 const archiveCards=root.querySelectorAll('.archive-card');
 archiveCards.forEach((c,i)=>{c.style.transitionDelay=(i*0.12)+'s'});
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduceMotion||!('IntersectionObserver' in window)){
   archiveCards.forEach(c=>c.classList.add('is-visible'));
 }else{
   const cardObserver=new IntersectionObserver((entries,observer)=>{
     entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
   },{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
   archiveCards.forEach(c=>cardObserver.observe(c));
 }
 document.querySelectorAll('.filter-button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-button').forEach(b=>b.classList.toggle('active',b===btn));root.querySelectorAll('.archive-card').forEach(c=>c.hidden=btn.dataset.filter!=='all'&&c.dataset.category!==btn.dataset.filter)}));
})();
