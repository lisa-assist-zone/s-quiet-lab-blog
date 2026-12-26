// 分類篩選＋搜尋：卡片由 Hugo 模板依文章 front matter 自動產生，這裡只負責顯示/隱藏
(function(){
  var grid=document.getElementById("post-grid");
  if(grid){
    var cards=[].slice.call(grid.querySelectorAll(".post-card"));
    var chips=[].slice.call(document.querySelectorAll(".chip[data-filter]"));
    var search=document.getElementById("post-search");
    var empty=document.getElementById("filter-empty");
    var active="";
    function apply(){
      var q=search?search.value.trim().toLowerCase():"";
      var shown=0;
      cards.forEach(function(c){
        var okCat=!active||c.getAttribute("data-category")===active;
        var okQ=!q||(c.getAttribute("data-search")||"").toLowerCase().indexOf(q)>-1;
        var show=okCat&&okQ;
        c.hidden=!show;
        if(show)shown++;
      });
      if(empty)empty.hidden=shown>0;
    }
    chips.forEach(function(ch){
      ch.addEventListener("click",function(){
        active=ch.getAttribute("data-filter")||"";
        chips.forEach(function(x){x.classList.toggle("is-active",x===ch);});
        apply();
      });
    });
    if(search)search.addEventListener("input",apply);
  }
  // 手機底部導覽目前頁標示
  var path=location.pathname;
  var key=path==="/"?"home":path.indexOf("/posts")===0?"posts":path.indexOf("/about")===0?"about":"";
  if(location.hash==="#calculator")key="calc";
  document.querySelectorAll(".bottom-nav a[data-nav]").forEach(function(a){
    a.classList.toggle("is-active",a.getAttribute("data-nav")===key);
  });
  // 回到頂部
  var top=document.getElementById("to-top");
  if(top){
    window.addEventListener("scroll",function(){top.hidden=window.scrollY<700;},{passive:true});
    top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
  }
})();
