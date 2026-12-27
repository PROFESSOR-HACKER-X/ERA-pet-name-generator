const $=id=>document.getElementById(id);
const BANK={cute:['Milo','Coco','Bubbles','Peanut','Mochi','Pudding','Cupcake','Button','Toffee','Snowy','Pebbles','Waffles','Muffin','Biscuit','Honey','Panda','Cookie','Teddy','Daisy','Pumpkin','Noodle','Sprout','Binky','Twinkle'],
strong:['Rocky','Thor','Zeus','Hunter','Blaze','Storm','Titan','Rex','Diesel','Shadow','Blade','Comet','Ranger','Spike','Duke','Tank','Viper','Bolt','Ace','Bruno','Kaiser','Fang','Rogue','Saber'],
royal:['Prince','Princess','Duke','Duchess','King','Queen','Baron','Countess','Sultan','Regina','Lord','Lady','Majesty','Crown','Noble','Royce','Victoria','Alexander','Cleopatra','Augustus','Isabella','Leopold','Seraphina','Maximilian'],
funny:['Sir Barksalot','Pickles','Noodles','Wiggle','Chonk','Bark Twain','Meowzart','Sir Sniffs','Potato','Gravy','Biscuit Bandit','Zoomie','Captain Floof','Doodle','Waffle Iron','Professor Paws','Snack','Burrito','Mister Beans','Socks','Goober','Pancake','Slinky','Tater Tot'],
desi:['Sheru','Raja','Rani','Chotu','Motu','Guddu','Billo','Kalu','Ladoo','Jalebi','Mithu','Tota','Badshah','Nawab','Chandni','Sitara','Heera','Moti','Sona','Chandi','Pappu','Golu','Munna','Bunty']};
const PET_EXTRA={Dog:['Buddy','Max','Bella','Charlie'],Cat:['Whiskers','Luna','Simba','Nala'],Bird:['Kiwi','Sky','Chirpy','Rio'],Rabbit:['Thumper','Clover','Hoppy','Snowball'],Fish:['Bubbles','Finley','Coral','Splash'],'Any pet':[]};
let favs=JSON.parse(localStorage.getItem('eraPetFavs')||'[]');
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function renderFavs(){$('favs').innerHTML=favs.length?'':'<span class="muted">Tap ★ on a name to save it here.</span>';
 favs.forEach(name=>{const b=document.createElement('button');b.className='btn small ghost';b.textContent='★ '+name+' ✕';
  b.onclick=()=>{favs=favs.filter(f=>f!==name);localStorage.setItem('eraPetFavs',JSON.stringify(favs));renderFavs();};$('favs').appendChild(b);});}
function generate(){let pool=[...BANK[$('style').value],...(PET_EXTRA[$('pet').value]||[])];
 const len=$('len').value;
 if(len==='short')pool=pool.filter(n=>n.replace(/ /g,'').length<=5);
 if(len==='long')pool=pool.filter(n=>n.replace(/ /g,'').length>=6);
 const picks=shuffle([...new Set(pool)]).slice(0,12);
 $('names').innerHTML='';
 picks.forEach(name=>{const div=document.createElement('div');div.className='item';
  div.innerHTML='<h3></h3><div class="row"><button class="btn small" data-a="fav">★ Save</button><button class="btn small ghost" data-a="say">▶ Hear it</button><button class="btn small ghost" data-a="copy">Copy</button></div>';
  div.querySelector('h3').textContent=name;
  div.querySelectorAll('button').forEach(b=>b.onclick=async()=>{const a=b.dataset.a;
   if(a==='fav'){if(!favs.includes(name)){favs.push(name);localStorage.setItem('eraPetFavs',JSON.stringify(favs));renderFavs();$('msg').textContent='★ '+name+' saved to favourites.';}}
   if(a==='say'&&'speechSynthesis' in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(name));}
   if(a==='copy'){try{await navigator.clipboard.writeText(name);$('msg').textContent='✓ '+name+' copied.';}catch(e){}}});
  $('names').appendChild(div);});
 $('msg').textContent='12 fresh '+$('style').value+' names for your '+$('pet').value.toLowerCase()+'.';}
$('genBtn').onclick=generate;
$('copyFav').onclick=async()=>{if(!favs.length){$('msg').textContent='No favourites saved yet.';return;}
 try{await navigator.clipboard.writeText(favs.join(', '));$('msg').textContent='✓ Favourites copied.';}catch(e){$('msg').textContent='Copy was blocked by the browser.';}};
renderFavs();generate();
