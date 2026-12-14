/* Dynexal Academy live public course catalogue */
(function(){
  'use strict';
  const SUPABASE_URL='https://sccdufqiiliqenlhpvhp.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY='sb_publishable_MgU_3A76av3eklqVpEG2HQ_QIZk6cfb';
  const root=document.getElementById('academy-course-grid');
  const filters=document.getElementById('course-level-filters');
  if(!root||!window.supabase)return;
  const client=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icons=['AL','API','RD','AI','DX','✓'];
  const themes=['blue','violet','amber','teal','rose','green'];
  let courses=[];
  let selected='all';
  function render(){
    const visible=selected==='all'?courses: courses.filter(course=>course.level===selected);
    if(!visible.length){root.innerHTML='<div class="portal-catalog-empty">No published courses are available in this level yet.</div>';return;}
    root.innerHTML=visible.map((course,index)=>{
      const lessonCount=Number(course.lesson_count||0);
      return '<article class="portal-course-card"><div class="portal-course-icon '+themes[index%themes.length]+'">'+esc(icons[index%icons.length])+'</div><span class="portal-course-tag">'+esc(course.category||'LEARNING TRACK')+'</span><h3>'+esc(course.title)+'</h3><p>'+esc(course.description)+'</p><div class="portal-course-meta"><span class="portal-course-level">'+esc(course.level)+'</span><span>'+lessonCount+' lessons</span><span>'+Number(course.estimated_minutes||0)+' min</span></div><a class="portal-course-start" href="./courses/'+encodeURIComponent(course.slug)+'.html">Explore course <b>→</b></a></article>';
    }).join('');
  }
  async function load(){
    try{
      const {data,error}=await client.from('academy_courses').select('id,slug,title,description,category,level,estimated_minutes,position,academy_lessons(count)').eq('published',true).order('position');
      if(error)throw error;
      courses=(data||[]).map(course=>({...course,lesson_count:course.academy_lessons?.[0]?.count||0}));
      render();
    }catch(error){
      console.error('Academy catalogue:',error);
      root.innerHTML='<div class="portal-catalog-empty">The course library could not be loaded right now. Please refresh or visit the student portal.</div>';
    }
  }
  filters?.addEventListener('click',event=>{
    const button=event.target.closest('[data-course-level]');
    if(!button)return;
    selected=button.dataset.courseLevel;
    filters.querySelectorAll('button').forEach(item=>item.classList.toggle('is-active',item===button));
    render();
  });
  load();
})();