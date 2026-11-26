// koszyk pokazowy (localStorage), menu, filtr poziomow, cookies
(function(){
  var KLUCZ='dk-koszyk';
  function czytaj(){try{return JSON.parse(localStorage.getItem(KLUCZ))||[]}catch(e){return []}}
  function zapisz(k){try{localStorage.setItem(KLUCZ,JSON.stringify(k))}catch(e){}}
  function licznik(){var n=czytaj().length;document.querySelectorAll('[data-licznik]').forEach(function(el){el.textContent=n})}

  document.querySelectorAll('[data-dodaj]').forEach(function(b){
    var id=b.getAttribute('data-dodaj');
    if(czytaj().indexOf(id)>-1){b.classList.add('dodano');b.textContent='W koszyku'}
    b.addEventListener('click',function(){
      var k=czytaj();
      if(k.indexOf(id)===-1){k.push(id);zapisz(k)}
      b.classList.add('dodano');b.textContent='W koszyku';licznik();
    });
  });

  var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
  if(burger){burger.addEventListener('click',function(){var o=menu.classList.toggle('otwarte');burger.setAttribute('aria-expanded',o)});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('otwarte');burger.setAttribute('aria-expanded',false)})})}

  var filtr=document.querySelector('.filtr');
  if(filtr){filtr.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    filtr.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var g=b.getAttribute('data-grupa');
    document.querySelectorAll('.produkty .produkt').forEach(function(p){p.hidden=!(g==='wszystko'||p.getAttribute('data-grupa')===g)});
  })}

  var lista=document.getElementById('koszyk-lista');
  if(lista&&window.PRODUKTY){
    var rysuj=function(){
      var k=czytaj();lista.innerHTML='';
      if(!k.length){lista.innerHTML='<p class="pusto">Koszyk jest pusty. <a href="index.html#materialy">Wróć do materiałów</a>.</p>'}
      k.forEach(function(id){
        var p=window.PRODUKTY[id];if(!p)return;
        var d=document.createElement('div');d.className='poz';
        d.innerHTML='<div class="mini '+p.kolor+'">'+p.znak+'</div><div><strong>'+p.nazwa+'</strong><small>'+p.grupa+' · plik do pobrania</small></div><div><button type="button">Usuń</button></div>';
        d.querySelector('button').addEventListener('click',function(){zapisz(czytaj().filter(function(x){return x!==id}));rysuj();licznik()});
        lista.appendChild(d);
      });
      var s=document.getElementById('koszyk-ile');if(s)s.textContent=k.length;
    };
    rysuj();
  }
  licznik();

  var c=document.querySelector('.cookies');
  if(c){var ok=false;try{ok=localStorage.getItem('dk-cookies')==='1'}catch(e){}
    if(!ok)c.hidden=false;
    c.querySelector('button').addEventListener('click',function(){try{localStorage.setItem('dk-cookies','1')}catch(e){}c.hidden=true});
  }
})();
