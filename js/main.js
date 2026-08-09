function scrollToGroup(n){
  var el = document.getElementById('nhom-'+n);
  if(el){ el.scrollIntoView({behavior:'smooth', block:'start'}); }
}
function switchView(name){
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active')});
  document.getElementById('view-'+name).classList.add('active');
}
function openModal(view){
  document.getElementById('overlay').classList.add('show');
  switchView(view);
}
function closeModal(){
  document.getElementById('overlay').classList.remove('show');
}
function fakeSubmit(type){
  if(type==='register'){ switchView('done'); }
  else { closeModal(); }
}
(function(){
  var today = new Date().toDateString();
  var seen = localStorage.getItem('tcgz_popup_seen');
  if(seen !== today){
    setTimeout(function(){
      openModal('register');
      localStorage.setItem('tcgz_popup_seen', today);
    }, 5000);
  }
})();
document.addEventListener('DOMContentLoaded', function(){
  var overlay = document.getElementById('overlay');
  overlay.addEventListener('click', function(e){
    if(e.target === this){ closeModal(); }
  });
});
