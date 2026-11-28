(function(){
  var BP = 900;
  var btn = document.querySelector(".menubtn");
  var nav = document.getElementById("sitenav");
  if(!btn || !nav){ return; }
  function close(){ nav.classList.remove("is-open"); btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-label","Open menu"); document.documentElement.style.overflow=""; }
  btn.addEventListener("click", function(){
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
  });
  window.addEventListener("resize", function(){ if(window.innerWidth > BP){ close(); } });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape"){ close(); } });
})();
