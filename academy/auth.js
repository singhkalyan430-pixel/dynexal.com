/* Dynexal Academy student authentication — Supabase Auth */
(function(){
  'use strict';
  const SUPABASE_URL='https://sccdufqiiliqenlhpvhp.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY='sb_publishable_MgU_3A76av3eklqVpEG2HQ_QIZk6cfb';
  const client=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{
    auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}
  });
  window.dynexalAcademyAuth=client;
  const $=id=>document.getElementById(id);
  const message=(text,type='info')=>{const el=$('auth-message');if(el){el.textContent=text;el.className='auth-message '+type;el.hidden=!text;}};
  const setBusy=busy=>document.querySelectorAll('[data-auth-action]').forEach(b=>{b.disabled=busy;b.dataset.originalText??=b.textContent;b.textContent=busy?'Please wait…':b.dataset.originalText;});
  async function saveProfile(user){
    const meta=user.user_metadata||{};
    const fullName=meta.full_name||meta.name||user.email?.split('@')[0]||'Student';
    const avatar=meta.avatar_url||meta.picture||null;
    const {error}=await client.from('academy_profiles').upsert({id:user.id,full_name:fullName,avatar_url:avatar,updated_at:new Date().toISOString()},{onConflict:'id'});
    if(error) console.warn('Academy profile sync:',error.message);
  }
  async function currentUser(){const {data,error}=await client.auth.getUser();if(error)throw error;return data.user;}
  async function initLogin(){
    const {data:{session}}=await client.auth.getSession();
    if(session){location.replace('./dashboard.html');return;}
    const form=$('login-form');
    form?.addEventListener('submit',async e=>{
      e.preventDefault();message('');setBusy(true);
      try{
        const email=$('email').value.trim(),password=$('password').value;
        if($('auth-mode').value==='signup'){
          const fullName=$('full-name').value.trim();
          const {data,error}=await client.auth.signUp({email,password,options:{data:{full_name:fullName},emailRedirectTo:location.origin+'/academy/dashboard.html'}});
          if(error)throw error;
          if(data.session){await saveProfile(data.user);location.replace('./dashboard.html');}
          else message('Registration received. Please check your email to confirm your account, then sign in.','success');
        }else{
          const {data,error}=await client.auth.signInWithPassword({email,password});
          if(error)throw error;
          await saveProfile(data.user);location.replace('./dashboard.html');
        }
      }catch(err){message(err.message||'Unable to continue. Please try again.','error');}
      finally{setBusy(false);}
    });
    $('google-login')?.addEventListener('click',async()=>{
      message('');setBusy(true);
      try{
        const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/academy/dashboard.html',queryParams:{prompt:'select_account'}}});
        if(error)throw error;
      }catch(err){message(err.message||'Google sign-in could not start.','error');setBusy(false);}
    });
    $('forgot-password')?.addEventListener('click',async()=>{
      const email=$('email').value.trim();
      if(!email){message('Enter your email address first.','error');return;}
      setBusy(true);
      try{const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/academy/reset-password.html'});if(error)throw error;message('If this email is registered, a password reset link has been sent.','success');}
      catch(err){message(err.message,'error');}finally{setBusy(false);}
    });
    document.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{
      const signup=btn.dataset.mode==='signup';
      $('auth-mode').value=signup?'signup':'login';
      $('auth-title').textContent=signup?'Create your student account':'Welcome back';
      $('auth-subtitle').textContent=signup?'Start your Dynexal Academy learning journey.':'Sign in to continue your learning journey.';
      $('full-name-wrap').hidden=!signup;
      $('submit-auth').textContent=signup?'Create account':'Sign in';
      document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('active',x===btn));
      message('');
    }));
  }
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  async function loadAcademyLearning(user){
    const root=$('academy-learning');if(!root)return;
    root.innerHTML='<p class="dash-muted">Loading your courses…</p>';
    const [courseRes,enrolRes,lessonRes,progressRes]=await Promise.all([
      client.from('academy_courses').select('id,slug,title,description,category,level,estimated_minutes,position').eq('published',true).order('position'),
      client.from('academy_enrollments').select('course_id,enrolled_at').eq('user_id',user.id),
      client.from('academy_lessons').select('id,course_id,title,summary,lesson_order,duration_minutes,content_path').eq('published',true).order('lesson_order'),
      client.from('academy_lesson_progress').select('lesson_id,completed').eq('user_id',user.id)
    ]);
    for(const result of [courseRes,enrolRes,lessonRes,progressRes])if(result.error)throw result.error;
    const courses=courseRes.data||[],enrolments=enrolRes.data||[],lessons=lessonRes.data||[],progress=progressRes.data||[];
    const enrolled=new Set(enrolments.map(x=>x.course_id)),done=new Set(progress.filter(x=>x.completed).map(x=>x.lesson_id));
    const enrolledLessonIds=new Set(lessons.filter(l=>enrolled.has(l.course_id)).map(l=>l.id));
    const enrolledDone=[...done].filter(id=>enrolledLessonIds.has(id)).length;
    const enrolledLessonCount=enrolledLessonIds.size;
    $('enrolled-count').textContent=String(enrolments.length);
    $('completed-count').textContent=String(enrolledDone);
    $('learning-progress').textContent=enrolledLessonCount?Math.round(enrolledDone/enrolledLessonCount*100)+'%':'0%';
    if(!courses.length){root.innerHTML='<p class="dash-muted">Courses are being prepared. Please check back soon.</p>';return;}
    root.innerHTML=courses.map(course=>{
      const courseLessons=lessons.filter(l=>l.course_id===course.id);
      const isEnrolled=enrolled.has(course.id);
      const completed=courseLessons.filter(l=>done.has(l.id)).length;
      const percent=courseLessons.length?Math.round(completed/courseLessons.length*100):0;
      return '<article class="learning-card"><div class="learning-card-head"><div><span class="learning-category">'+esc(course.category)+'</span><h3>'+esc(course.title)+'</h3></div><span class="learning-level">'+esc(course.level)+'</span></div><p>'+esc(course.description)+'</p><div class="learning-meta">'+courseLessons.length+' lessons · '+Number(course.estimated_minutes||0)+' min</div><div class="learning-progress"><span style="width:'+percent+'%"></span></div><div class="learning-meta">'+(isEnrolled?completed+' of '+courseLessons.length+' lessons completed · '+percent+'%':'Not enrolled yet')+'</div>'+(isEnrolled?'<div class="learning-lessons">'+courseLessons.map(lesson=>'<div class="learning-lesson"><div><b>'+esc(lesson.lesson_order)+'. '+esc(lesson.title)+'</b><small>'+esc(lesson.summary)+' · '+Number(lesson.duration_minutes)+' min</small></div><div class="lesson-actions"><a href="'+esc(lesson.content_path)+'" target="_blank" rel="noopener">Open lesson ↗</a>'+(done.has(lesson.id)?'<span class="lesson-done">✓ Completed</span>':'<button type="button" data-complete-lesson="'+esc(lesson.id)+'">Mark complete</button>')+'</div></div>').join('')+'</div>':'<button type="button" class="learning-enrol" data-enrol-course="'+esc(course.id)+'">Enrol in this course</button>')+'</article>';
    }).join('');
    root.querySelectorAll('[data-enrol-course]').forEach(button=>button.addEventListener('click',async()=>{
      button.disabled=true;button.textContent='Enrolling…';
      const {error}=await client.from('academy_enrollments').insert({user_id:user.id,course_id:button.dataset.enrolCourse});
      if(error&&error.code!=='23505'){button.disabled=false;button.textContent='Try again';$('learning-status').textContent=error.message;return;}
      $('learning-status').textContent='You are enrolled. Your course lessons are now available.';await loadAcademyLearning(user);
    }));
    root.querySelectorAll('[data-complete-lesson]').forEach(button=>button.addEventListener('click',async()=>{
      button.disabled=true;button.textContent='Saving…';
      const {error}=await client.from('academy_lesson_progress').upsert({user_id:user.id,lesson_id:button.dataset.completeLesson,completed:true,completed_at:new Date().toISOString(),updated_at:new Date().toISOString()},{onConflict:'user_id,lesson_id'});
      if(error){button.disabled=false;button.textContent='Try again';$('learning-status').textContent=error.message;return;}
      $('learning-status').textContent='Lesson progress saved.';await loadAcademyLearning(user);
    }));
  }
  async function initDashboard(){
    try{
      const user=await currentUser();
      if(!user){location.replace('./login.html');return;}
      await saveProfile(user);
      const {data:profile}=await client.from('academy_profiles').select('full_name,avatar_url,created_at').eq('id',user.id).maybeSingle();
      const name=profile?.full_name||user.user_metadata?.full_name||user.email?.split('@')[0]||'Student';
      $('student-name').textContent=name;
      $('student-email').textContent=user.email||'';
      $('student-avatar').textContent=(name.trim()[0]||'S').toUpperCase();
      $('student-joined').textContent='Member since '+new Date(profile?.created_at||user.created_at).toLocaleDateString(undefined,{month:'long',year:'numeric'});
      $('student-logout')?.addEventListener('click',async()=>{await client.auth.signOut();location.replace('./login.html');});
      $('profile-form')?.addEventListener('submit',async e=>{
        e.preventDefault();const full_name=$('profile-name').value.trim();const {error}=await client.from('academy_profiles').upsert({id:user.id,full_name,updated_at:new Date().toISOString()},{onConflict:'id'});if(error){$('profile-status').textContent=error.message;return;}$('student-name').textContent=full_name;$('student-avatar').textContent=(full_name[0]||'S').toUpperCase();$('profile-status').textContent='Profile saved successfully.';
      });
      $('profile-name').value=name;
      await loadAcademyLearning(user);
    }catch(err){console.error('Academy dashboard:',err);const status=$('learning-status');if(status)status.textContent=err.message||'Unable to load learning data.';}
  }
  document.addEventListener('DOMContentLoaded',()=>{if(document.body.dataset.academyAuth==='login')initLogin();if(document.body.dataset.academyAuth==='dashboard')initDashboard();});
})();