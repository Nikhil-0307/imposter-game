const $ = id => document.getElementById(id);
const sections = ["setup","reveal","discussion","voting","results"];
let players = [], imposters = [], chosenPair = null, revealIndex = 0, voteIndex = 0, votes = [], selectedTarget = null, currentCategory = "";

Object.keys(window.WORD_BANK).forEach(name => {
  const option = document.createElement("option");
  option.value = name; option.textContent = name; $("category").appendChild(option);
});
function show(id){sections.forEach(s=>$(s).classList.toggle("hidden",s!==id));window.scrollTo(0,0);}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startGame(){
  const count=Number($("playerCount").value), impCount=Number($("imposterCount").value);
  if(!Number.isInteger(count)||count<3||count>15){alert("Choose 3 to 15 players.");return;}
  if(!Number.isInteger(impCount)||impCount<1||impCount>=count){alert("Choose 1 to 14 imposters, and leave at least one normal player.");return;}
  currentCategory=$("category").value;
  const bank=window.WORD_BANK[currentCategory];
  if(!bank||bank.length!==300){alert("Word bank error: this category should contain 300 pairs.");return;}
  chosenPair=bank[Math.floor(Math.random()*bank.length)];
  const entered=$("names").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  players=Array.from({length:count},(_,i)=>({name:entered[i]||`Player ${i+1}`,imposter:false,word:""}));
  imposters=shuffle(players.map((_,i)=>i)).slice(0,impCount);
  imposters.forEach(i=>players[i].imposter=true);
  players.forEach(p=>p.word=p.imposter?chosenPair.imposter:chosenPair.normal);
  revealIndex=0;showReveal();
}
function showReveal(){
  show("reveal");$("revealStep").textContent=`PLAYER ${revealIndex+1} OF ${players.length}`;
  $("revealName").textContent=players[revealIndex].name;
  $("wordCard").classList.add("hidden");$("nextPlayerBtn").classList.add("hidden");
  $("showWordBtn").classList.remove("hidden");
}
function revealWord(){
  const p=players[revealIndex];$("secretWord").textContent=p.word;
  $("roleHint").textContent=p.imposter?"Your word is different. Blend in without being discovered.":"You are not an imposter. Find the players with a different word.";
  $("wordCard").classList.remove("hidden");$("showWordBtn").classList.add("hidden");$("nextPlayerBtn").classList.remove("hidden");
}
function nextPlayer(){revealIndex++;if(revealIndex<players.length)showReveal();else show("discussion");}
function startVoting(){voteIndex=0;votes=Array(players.length).fill(null);showVote();}
function showVote(){
  show("voting");selectedTarget=null;
  $("voteStep").textContent=`VOTE ${voteIndex+1} OF ${players.length}`;
  $("voterName").textContent=`${players[voteIndex].name}, choose who you suspect`;
  $("submitVoteBtn").disabled=true;
  const choices=$("voteChoices");choices.innerHTML="";
  players.forEach((p,i)=>{if(i===voteIndex)return;const b=document.createElement("button");b.className="choice";b.textContent=p.name;b.onclick=()=>{selectedTarget=i;choices.querySelectorAll("button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("submitVoteBtn").disabled=false;};choices.appendChild(b);});
}
function submitVote(){if(selectedTarget===null)return;votes[voteIndex]=selectedTarget;voteIndex++;if(voteIndex<players.length)showVote();else showResults();}
function showResults(){
  show("results");
  const counts=players.map((_,i)=>votes.filter(v=>v===i).length);
  const max=Math.max(...counts), tied=counts.map((v,i)=>v===max?i:-1).filter(i=>i>=0);
  const caught=tied.filter(i=>players[i].imposter);
  const totalCaught=imposters.filter(i=>tied.includes(i)).length;
  let headline;
  if(tied.length>1)headline=`Tie vote: ${tied.map(i=>players[i].name).join(", ")} received ${max} votes.`;
  else headline=`${players[tied[0]].name} received the most votes (${max}).`;
  let outcome;
  if(totalCaught===imposters.length)outcome="All imposters were identified! The normal players win.";
  else if(totalCaught>0)outcome=`${totalCaught} imposter(s) were caught, but ${imposters.length-totalCaught} escaped.`;
  else outcome="The imposters escaped this vote!";
  $("resultSummary").innerHTML=`<p><b>${headline}</b></p><p>${outcome}</p><p class="hint">Normal word: <b>${chosenPair.normal}</b> · Imposter word: <b>${chosenPair.imposter}</b></p>`;
  const list=$("resultList");list.innerHTML="";
  players.forEach((p,i)=>{const row=document.createElement("div");row.className="result-row";const name=document.createElement("span");name.textContent=p.name;const role=document.createElement("b");role.textContent=(p.imposter?"IMPOSTER":"NORMAL")+" · "+counts[i]+" votes";role.className=p.imposter?"role-imposter":"role-normal";row.append(name,role);list.appendChild(row);});
}
$("startBtn").addEventListener("click",startGame);
$("showWordBtn").addEventListener("click",revealWord);
$("nextPlayerBtn").addEventListener("click",nextPlayer);
$("voteBtn").addEventListener("click",startVoting);
$("submitVoteBtn").addEventListener("click",submitVote);
$("againBtn").addEventListener("click",startGame);
$("newSetupBtn").addEventListener("click",()=>show("setup"));

if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
