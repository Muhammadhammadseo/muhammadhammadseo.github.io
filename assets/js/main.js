document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
document.querySelectorAll('form[data-whatsapp-form]').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(form);
    const lines=[
      'Hello Hammad, I found you through your portfolio website.',
      'Name: '+(d.get('name')||''),
      'Email: '+(d.get('email')||''),
      'Website: '+(d.get('website')||''),
      'Service needed: '+(d.get('service')||'')
    ];
    const msg=(d.get('message')||'').toString().trim();
    if(msg) lines.push('Message: '+msg);
    const url='https://wa.me/923019300825?text='+encodeURIComponent(lines.join('\n'));
    const win=window.open(url,'_blank','noopener');
    if(win){ window.location.href=form.dataset.thankYou||'../thank-you/'; }
    else { window.location.href=url; }
  });
});
