// Konfigurasi publik NOUS1. Kunci publishable memang boleh digunakan di browser.
// Hak akses tetap dibatasi melalui Row Level Security Supabase.
window.NOUS1_SUPABASE_CONFIG = Object.freeze({
  url: "https://gxvgiwqhwiwokkklslfj.supabase.co",
  publishableKey: "sb_publishable_Q7l8odiVMrbWN4L45xzC1A_CXIAIKhj"
});

// NOUS1 identity, theme and navigation layer.
(function(){
 const svg='<svg role="img" aria-label="NOUS1 — Berpikir Tajam, Mengungkap Kebenaran" viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="n1b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#159cff"/><stop offset=".48" stop-color="#0752b7"/><stop offset="1" stop-color="#001c55"/></linearGradient><linearGradient id="n1s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#9299a5"/></linearGradient></defs><g font-family="Arial Black,Arial,sans-serif" font-weight="900" font-style="italic" stroke="#dce8ff" stroke-width="2"><text x="16" y="112" font-size="116" fill="url(#n1b)" stroke-width="3">NOUS</text><text x="588" y="112" font-size="116" fill="#e00012" stroke="#fff" stroke-width="3">1</text></g><path d="M8 146 Q215 70 392 18 Q270 100 24 165Z" fill="#ed101b" stroke="#fff" stroke-width="5"/><path d="M15 174 Q252 98 475 38" fill="none" stroke="#fff" stroke-width="5"/><rect x="105" y="139" width="645" height="42" rx="8" fill="#fff" stroke="#174b9b" stroke-width="3"/><text x="125" y="169" font-family="Arial Black,Arial,sans-serif" font-style="italic" font-weight="900" font-size="25" fill="#12294d">BERPIKIR TAJAM, MENGUNGKAP KEBENARAN.</text></svg>';
 const css='.n1-logo{display:block;width:min(100%,430px);height:auto}.n1-logo img{display:block;width:100%;max-height:110px;object-fit:contain;object-position:left center}.n1-logo svg{width:100%;height:auto;display:block}.n1-studio-link{display:inline-block;margin-left:8px;color:inherit;font-weight:bold;text-decoration:none}';
 function init(){
  if(!document.querySelector('#n1-brand-style')){const st=document.createElement('style');st.id='n1-brand-style';st.textContent=css;document.head.append(st)}
  const brand=document.querySelector('.brand');
  if(brand&&!brand.querySelector('.n1-logo')){const holder=document.createElement('div');holder.className='n1-logo';holder.innerHTML=svg;brand.prepend(holder)}
  const adminLogo=document.querySelector('.logo');if(adminLogo&&!adminLogo.querySelector('.n1-logo')){adminLogo.innerHTML='<span class="n1-logo">'+svg+'</span><span> · REDAKSI</span>'}if(adminLogo&&!document.querySelector('.n1-studio-link')){const a=document.createElement('a');a.className='n1-studio-link';a.href='./studio.html';a.textContent='Studio Website';document.querySelector('.top')?.append(a)}

  if(document.querySelector('.mast nav .wrap')){const nav=document.querySelector('.mast nav .wrap');const fallback=nav.innerHTML;import('https://esm.sh/@supabase/supabase-js@2').then(async m=>{try{const c=window.NOUS1_SUPABASE_CONFIG,db=m.createClient(c.url,c.publishableKey);const [n,t]=await Promise.all([db.from('site_navigation').select('*').eq('is_visible',true).order('display_order'),db.from('site_theme').select('*').eq('id',1).maybeSingle()]);if(t.data){const x=t.data,r=document.documentElement.style;r.setProperty('--red',x.primary_color);r.setProperty('--ink',x.accent_color);r.setProperty('--bg',x.background_color);r.setProperty('--surface',x.surface_color);r.setProperty('--font',x.font_family);const extra=document.createElement('style');extra.textContent='body{font-family:var(--font)}.mast, .story,.side,.article,.info{background:var(--surface)}'+(x.custom_css||'');document.head.append(extra)}if(n.data?.length)nav.innerHTML=n.data.map(x=>'<a href="'+String(x.url).replace(/"/g,'&quot;')+'">'+String(x.label).replace(/[&<>]/g,'')+'</a>').join('')}catch(e){console.warn('NOUS1 theme/nav',e)}})}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
