(function () {
 const groups={
  clay:{color:"#8d5b42",cost:50},
  sky:{color:"#75cce8",cost:50},
  rose:{color:"#d66da4",cost:100},
  orange:{color:"#ef8b38",cost:100},
  red:{color:"#de5652",cost:150},
  yellow:{color:"#e5c34b",cost:150},
  green:{color:"#4ca77a",cost:200},
  blue:{color:"#6277d8",cost:200}
 };
 const spaces=[
  {kind:"go",name:"GO"},
  {kind:"property",name:"Maple Row",group:"clay",price:60,rent:2},
  {kind:"chance",name:"Chance"},
  {kind:"property",name:"Willow Way",group:"clay",price:60,rent:4},
  {kind:"tax",name:"City Tax",amount:100},
  {kind:"rail",name:"Tram Depot",price:200},
  {kind:"property",name:"Harbor Road",group:"sky",price:100,rent:6},
  {kind:"chest",name:"Community Chest"},
  {kind:"property",name:"Beacon Street",group:"sky",price:100,rent:6},
  {kind:"property",name:"Pine Court",group:"sky",price:120,rent:8},
  {kind:"jail",name:"Jail / Visiting"},
  {kind:"property",name:"Market Lane",group:"rose",price:140,rent:10},
  {kind:"utility",name:"Power Plant",price:150},
  {kind:"property",name:"Garden Walk",group:"rose",price:140,rent:10},
  {kind:"property",name:"Orchard Avenue",group:"rose",price:160,rent:12},
  {kind:"rail",name:"Ferry Terminal",price:200},
  {kind:"property",name:"Hilltop Drive",group:"orange",price:180,rent:14},
  {kind:"chance",name:"Chance"},
  {kind:"property",name:"Sunview Road",group:"orange",price:180,rent:14},
  {kind:"property",name:"Copper Street",group:"orange",price:200,rent:16},
  {kind:"parking",name:"Free Parking"},
  {kind:"property",name:"River Park",group:"red",price:220,rent:18},
  {kind:"chest",name:"Community Chest"},
  {kind:"property",name:"Lantern Square",group:"red",price:220,rent:18},
  {kind:"property",name:"Art District",group:"red",price:240,rent:20},
  {kind:"rail",name:"Airport Express",price:200},
  {kind:"property",name:"Grand Avenue",group:"yellow",price:260,rent:22},
  {kind:"property",name:"Skyline Road",group:"yellow",price:260,rent:22},
  {kind:"utility",name:"Water Works",price:150},
  {kind:"property",name:"Crown Street",group:"yellow",price:280,rent:24},
  {kind:"goJail",name:"Go To Jail"},
  {kind:"property",name:"Lake Road",group:"green",price:300,rent:26},
  {kind:"property",name:"Museum Row",group:"green",price:300,rent:26},
  {kind:"chest",name:"Community Chest"},
  {kind:"property",name:"Royal Boulevard",group:"green",price:320,rent:28},
  {kind:"rail",name:"North Rail",price:200},
  {kind:"chance",name:"Chance"},
  {kind:"property",name:"Summit Way",group:"blue",price:350,rent:35},
  {kind:"tax",name:"Luxury Tax",amount:75},
  {kind:"property",name:"Palace Gardens",group:"blue",price:400,rent:50}
 ];
 const cards={
  chance:[
   {text:"A local festival boosts trade. Collect $100.",cash:100},
   {text:"Parking fine. Pay $50.",cash:-50},
   {text:"Advance to GO. Collect $200.",go:true},
   {text:"Community service. Pay $25 per house or hotel.",repairs:25},
   {text:"A surprise dividend. Collect $50.",cash:50},
   {text:"Head to jail. Do not pass GO.",jail:true},
   {text:"Renovation costs. Pay $100.",cash:-100},
   {text:"Found money in an old coat. Collect $25.",cash:25}
  ],
  chest:[
   {text:"A deposit was returned. Collect $100.",cash:100},
   {text:"Pay a neighborhood fee of $50.",cash:-50},
   {text:"You won a community raffle. Collect $75.",cash:75},
   {text:"A medical bill arrives. Pay $50.",cash:-50},
   {text:"Advance to GO. Collect $200.",go:true},
   {text:"Pay $40 per house or hotel for repairs.",repairs:40},
   {text:"A friend repays a loan. Collect $20.",cash:20},
   {text:"Head to jail. Do not pass GO.",jail:true}
  ]
 };
 const tokenAvatars=["🦊","🐼","🐸","🐧","🐯","🐙","🐵","🦄"];
 const tokenColors=["#7556d9","#e95c68","#26a69a","#e89c35","#3478c8","#ab56b5","#7d9a30","#b3542f"];
 const groupSpaces=group=>spaces.map((s,i)=>s.kind==="property"&&s.group===group?i:-1).filter(i=>i>=0);

 function makeState(players){
  return{
   phase:"playing",
   players:players.map((p,i)=>({id:p.id,name:p.name,av:p.av||tokenAvatars[i%tokenAvatars.length],cash:1500,pos:0,jail:0,active:true})),
   owners:Array(spaces.length).fill(-1),
   houses:Array(spaces.length).fill(0),
   turn:0,rolled:false,extraRoll:false,doubles:0,dice:[0,0],message:tr("Roll 2 dice to begin."),winner:-1
  };
 }

 function menu(){
  clr();
  M.append(back(),E("h2","","Monopoly"),E("p","mu","Buy properties, build houses, collect rent, and race your friends around a custom 40-space city board."));
  const local=E("button","p","Play locally"),online=E("button","","👥 Play with a friend (online)");
  local.onclick=localSetup;
  online.onclick=()=>lobby("monopoly","Monopoly",startOnline);
  const row=E("div","row");row.append(local,online);M.append(row);
 }

 function localSetup(){
  clr();
  M.append(back(),E("h2","","Monopoly"),E("p","mu",tr("Set up a local game")));
  const form=E("div","box"),countLabel=E("label","",tr("Number of players")),count=E("select");
  count.id="monopoly-player-count";countLabel.htmlFor=count.id;count.style.width="100%";
  [2,3,4,5,6,7,8].forEach(n=>{const option=E("option","",String(n));option.value=String(n);count.append(option)});
  form.append(countLabel,count);
  const inputs=[],playerRows=E("div","mono-setup-list");
  for(let i=0;i<8;i++){
   const input=E("input");
   input.placeholder=tr("Player")+" "+(i+1);
   input.value=i<2?tr("Player")+" "+(i+1):"";
   const row=E("div","mono-setup-row");
   row.hidden=i>=2;row.append(E("span","",tokenAvatars[i]),input);
   inputs.push(input);playerRows.append(row);
  }
  count.onchange=()=>inputs.forEach((input,i)=>{input.parentElement.hidden=i>=Number(count.value)});
  form.append(playerRows);
  const start=E("button","p","Start game");start.style.marginTop="10px";
  start.onclick=()=>{
   const n=Math.max(2,Math.min(8,Number(count.value)||2));
   const players=inputs.slice(0,n).map((input,i)=>({id:"local-"+i,name:input.value.trim().slice(0,18)||tr("Player")+" "+(i+1),av:tokenAvatars[i]}));
   startLocal(players);
  };
  form.append(start);M.append(form);
 }

 function startLocal(players){
  let state=makeState(players);
  const ctx={local:true,players};
  ctx.render=()=>draw(ctx,state);
  ctx.act=(type,value)=>{
   applyAction(state,state.players[state.turn]?.id,type,value);
   ctx.render();
  };
  ctx.setState=next=>{state=next;ctx.render()};
  ctx.newGame=()=>ctx.setState(makeState(players));
  ctx.render();
 }

 async function startOnline(code){
  clr();
  let left=false;
  cleanup=()=>{left=true};
  M.append(back(),E("h2","","Monopoly · Room "+code),E("p","mu",tr("Connecting…")));
  const r=await room("monopoly",code);
  if(!r||left){if(r)r.leave();return}
  await new Promise(resolve=>setTimeout(resolve,250));
  if(left){r.leave();return}
  const peers=sorted(r),me=r.peers().find(p=>p.isMe)?.peer;
  const hostId=peers[0]?.peer||me;
  const ctx={local:false,room:r,code,me,hostId,bar:roomBar("monopoly",code,r)};
  const isHost=()=>ctx.me===ctx.hostId;
  let state=isHost()?{phase:"lobby",players:[],message:tr("Waiting for players… share the code")}:null;
  ctx.render=()=>draw(ctx,state);
  const publish=()=>{
   if(!isHost()||!state)return;
   r.emit("g",{t:"state",state});
   ctx.render();
  };
  ctx.setState=next=>{state=next;publish()};
  ctx.act=(type,value)=>r.emit("g",{t:"action",a:type,value});
  ctx.startGame=()=>{
   if(!isHost())return;
   const joined=sorted(r).slice(0,8).map((p,i)=>({id:p.peer,name:(p.presence.name||"Player").slice(0,18),av:p.presence.av||tokenAvatars[i]}));
   if(joined.length<2)return;
   ctx.setState(makeState(joined));
  };
  ctx.newGame=()=>{
   if(!isHost())return;
   const joined=sorted(r).slice(0,8).map((p,i)=>({id:p.peer,name:(p.presence.name||"Player").slice(0,18),av:p.presence.av||tokenAvatars[i]}));
   if(joined.length>=2)ctx.setState(makeState(joined));
  };
  const offG=r.on("g",m=>{
   const data=m.data||{};
   if(isHost()){
    if(data.t==="hello")publish();
    else if(data.t==="action"&&state&&state.phase==="playing"){
     applyAction(state,m.peer,data.a,data.value);
     publish();
    }
   }else if(m.peer===ctx.hostId&&data.t==="state"&&data.state){
    state=data.state;
    ctx.render();
   }
  });
  const offPeers=r.onPeers(()=>{
   const live=sorted(r);
   const leader=live[0]?.peer;
   if(leader&&leader!==ctx.hostId){
    ctx.hostId=leader;
    if(isHost()){if(!state)state={phase:"lobby",players:[],message:tr("Waiting for players… share the code")}}
    else if(state?.phase==="lobby")state=null;
   }
   if(isHost()&&state&&state.phase==="lobby")publish();
   else if(isHost()&&state&&state.phase==="playing"){
    const connected=new Set(live.map(p=>p.peer));
    let changed=false;
    state.players.forEach((player,i)=>{
     if(player.active&&!connected.has(player.id)){
      bankrupt(state,i,-1,player.name+" left the room.");
      changed=true;
     }
    });
    if(changed){advanceIfNeeded(state);publish()}else ctx.render();
   }else if(!isHost()&&!state){r.emit("g",{t:"hello"});ctx.render()}
   else ctx.render();
  });
  cleanup=()=>{left=true;try{offG();offPeers();r.leave()}catch(e){}};
  if(isHost())publish();else r.emit("g",{t:"hello"});
  ctx.render();
 }

 function draw(ctx,state){
  M.textContent="";
  M.append(back(),E("h2","",ctx.local?"Monopoly":"Monopoly · Room "+ctx.code));
  if(!ctx.local)M.append(ctx.bar);
  if(!state){M.append(E("p","msg",tr("Waiting for the host to start…")));return}
  if(state.phase==="lobby"){drawLobby(ctx);return}
  drawGame(ctx,state);

  function drawLobby(ctx){
   const box=E("div","box"),list=E("div","pl"),players=sorted(ctx.room);
   box.append(E("b","","Lobby"));
   players.slice(0,8).forEach((p,i)=>list.append(E("span","chip",(i===0?"👑 ":"")+p.presence.av+" "+p.presence.name+(p.isMe?" (you)":""))));
   if(players.length>8)list.append(E("span","chip",(players.length-8)+" "+tr("spectators")));
   box.append(list);
   if(ctx.me===ctx.hostId){
    box.append(E("p","mu",players.length<2?tr("Waiting for players… share the code"):tr("Only the host can start the game.")));
    const start=E("button","p","Start game");start.disabled=players.length<2;start.onclick=ctx.startGame;box.append(start);
   }else box.append(E("p","msg",tr("Waiting for the host to start…")));
   M.append(box);
  }

  function drawGame(ctx,state){
   const current=state.players[state.turn],myTurn=state.phase==="playing"&&!!current&&current.active&&(ctx.local||current.id===ctx.me);
   const playerList=E("div","mono-players");
   state.players.forEach((player,i)=>{
    const card=E("div","mono-player"+(i===state.turn&&state.phase==="playing"?" turn":"")+(player.active?"":" out"));
    card.append(E("span","mono-avatar",player.av),E("span","mono-player-name",(player.name||tr("Player"))+(i===state.turn&&state.phase==="playing"?" · "+tr("Current player"):"")));
    card.append(E("b","",player.active?"$"+player.cash:tr("Bankrupt")));
    card.append(E("small","",countOwned(state,i)+" "+tr("properties")+(player.jail?" · 🔒 "+tr("In jail"):"")));
    playerList.append(card);
   });
   if(!Number.isInteger(ctx.selectedProperty)||!spaces[ctx.selectedProperty]||!["property","rail","utility"].includes(spaces[ctx.selectedProperty].kind))ctx.selectedProperty=null;
   const selected=ctx.selectedProperty;
   const board=drawBoard(state,selected,index=>{ctx.selectedProperty=index;ctx.render()},ctx);
   const inspection=selected===null?E("p","mono-board-hint","Tap a property to inspect it. On your turn, buy any unowned property you can afford."):drawPropertyPanel(state,selected,myTurn,ctx);
   const message=E("p","mono-message",state.message||"");
   const controls=E("div","mono-control-box");
   controls.append(E("b","",current?current.name+"'s turn":""),message);
   const buttons=E("div","row mono-actions");
   const action=(label,type,value)=>{const button=E("button",type==="roll"||type==="end"?"p":"",label);button.disabled=!myTurn;button.onclick=()=>ctx.act(type,value);buttons.append(button)};
   if(myTurn){
    if(current.jail&&!state.rolled&&current.cash>=50)action(tr("Pay $50 and leave jail"),"bail");
    const space=spaces[current.pos];
    if(state.rolled&&ctx.selectedProperty!==current.pos&&state.owners[current.pos]===-1&&["property","rail","utility"].includes(space.kind)&&current.cash>=space.price)action(tr("Buy property")+" · $"+space.price,"buy",current.pos);
    if(state.rolled&&!state.extraRoll)action(tr("End turn"),"end");
   }else if(current&&current.active)buttons.append(E("p","msg",ctx.local?tr("Pass and play locally"):tr("Waiting for")+" "+current.name+"…"));
   else buttons.append(E("p","msg",tr("Game over")));
   controls.append(buttons,buildPanel(state,current,myTurn,ctx));
   if(state.phase==="done"){
    controls.append(E("h2","",tr("Winner")+": "+(state.players[state.winner]?.name||"—")));
    if(ctx.local||ctx.me===ctx.hostId){const again=E("button","p","Play again");again.onclick=ctx.newGame;controls.append(again)}
   }
   M.append(playerList,board,inspection,controls);
   if(state.phase==="done"&&state.winner>=0&&(ctx.local||state.players[state.winner].id===ctx.me)&&!ctx.paid){ctx.paid=true;win("Monopoly")}
  }
 }

 function drawBoard(state,selected,onSelect,ctx){
  const wrap=E("div","mono-board-wrap"),board=E("div","mono-board"),center=E("div","mono-center");
  const current=state.players[state.turn],canRoll=state.phase==="playing"&&current?.active&&(ctx.local||current.id===ctx.me)&&(!state.rolled||state.extraRoll);
  const rollLabel=state.extraRoll?tr("Roll again"):tr("Roll dice"),roll=E("button","mono-center-roll");
  roll.disabled=!canRoll;roll.setAttribute("aria-label",rollLabel);
  roll.append(E("span","mono-center-dice","🎲"),E("span","",state.rolled?state.dice[0]+" + "+state.dice[1]:rollLabel));
  roll.onclick=()=>{if(canRoll)ctx.act("roll")};
  center.append(roll);
  center.style.gridColumn="2 / span 9";center.style.gridRow="2 / span 9";board.append(center);
  spaces.forEach((space,i)=>{
   const selectable=["property","rail","utility"].includes(space.kind);
   const occupants=state.players.filter(player=>player.active&&player.pos===i);
   const currentPosition=state.players[state.turn]?.active&&state.players[state.turn].pos===i;
   const cell=E("div","mono-space "+side(i)+" "+space.kind+(selectable?" selectable":"")+(selected===i?" selected":"")+(occupants.length?" occupied":"")+(currentPosition?" current-position":"")),[row,col]=gridPos(i);
   cell.style.gridRow=String(row);cell.style.gridColumn=String(col);
   cell.setAttribute("aria-label",space.name+(space.price?", $"+space.price:"")+(state.owners[i]>=0?", owned by "+state.players[state.owners[i]]?.name:"")+(occupants.length?", player position: "+occupants.map(player=>player.name).join(", "):""));
   if(selectable){cell.setAttribute("role","button");cell.setAttribute("tabindex","0");cell.setAttribute("aria-pressed",selected===i?"true":"false");
    cell.onclick=()=>onSelect(i);cell.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect(i)}}}
   if(space.group){const band=E("span","mono-band");band.style.background=groups[space.group].color;cell.append(band)}
   cell.append(E("span","mono-space-name",space.name));
   if(space.price)cell.append(E("small","mono-price","$"+space.price));
   if(space.amount)cell.append(E("small","mono-price","Pay $"+space.amount));
   const owner=state.owners[i];
   if(owner>=0)cell.append(E("small","mono-owner",state.players[owner]?.av||""));
   if(state.houses[i]>0)cell.append(E("small","mono-houses",state.houses[i]===5?"🏨":"🏠".repeat(state.houses[i])));
   const playerTokens=E("span","mono-space-tokens");
   state.players.forEach((player,j)=>{if(player.active&&player.pos===i){const token=E("span","mono-player-token"+(j===state.turn?" current":""),player.av);token.style.backgroundColor=tokenColors[j];token.title=player.name+" · "+space.name;playerTokens.append(token)}});
   cell.append(playerTokens);board.append(cell);
  });
  wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Monopoly game board.");
  wrap.append(board);return wrap;
 }

 function drawPropertyPanel(state,index,myTurn,ctx){
  const space=spaces[index],owner=state.owners[index],current=state.players[state.turn];
  const panel=E("section","mono-inspect"),head=E("div","mono-inspect-head");
  if(space.group){const band=E("span","mono-inspect-band");band.style.background=groups[space.group].color;head.append(band)}
  const title=E("div","mono-inspect-title");
  title.append(E("b","",space.name),E("span","",space.kind==="rail"?"Transit":space.kind==="utility"?"Utility":"Property"));
  head.append(title,E("strong","","$"+space.price));panel.append(head);
  if(space.kind==="property")panel.append(E("p","",tr("Base rent")+": $"+space.rent+" · "+tr("Improved rent up to")+": $"+(space.rent*125)));
  if(owner>=0)panel.append(E("p","mono-inspect-status",tr("Owned by")+" "+state.players[owner].name));
  else if(state.phase!=="playing")panel.append(E("p","mono-inspect-status","Game over."));
  else if(!myTurn)panel.append(E("p","mono-inspect-status","Available — wait for your turn to buy."));
  else if(current.cash<space.price)panel.append(E("p","mono-inspect-status",tr("Not enough money")+" — "+tr("short by")+" $"+(space.price-current.cash)));
  else{
   panel.append(E("p","mono-inspect-status","Available for purchase."));
   const buy=E("button","p","Buy property · $"+space.price);buy.onclick=()=>ctx.act("buy",index);panel.append(buy);
  }
  return panel;
 }

 function gridPos(i){
  if(i<=10)return[1,i+1];
  if(i<=19)return[i-9,11];
  if(i<=30)return[11,31-i];
  return[40-i,1];
 }
 function side(i){return i<=10?"top":i<=19?"right":i<=30?"bottom":"left"}
 function countOwned(state,index){return state.owners.filter(owner=>owner===index).length}

 function buildPanel(state,current,myTurn,ctx){
  const details=E("details","mono-manage");details.append(E("summary","",tr("Property portfolio")));
  if(!current){details.append(E("p","mu",tr("No active players.")));return details}
  const list=E("div","mono-deeds");
  spaces.forEach((space,i)=>{
   if(state.owners[i]!==state.turn)return;
   const row=E("div","mono-deed-row"),title=E("span","",space.name+" · $"+(space.price||0)+(state.houses[i]?" · "+(state.houses[i]===5?"Hotel":"🏠 "+state.houses[i]):""));
   row.append(title);
   if(space.kind==="property"&&myTurn&&canBuild(state,state.turn,i)){
    const build=E("button","","🏠 "+tr("Build a house")+" · $"+groups[space.group].cost);
    build.onclick=()=>ctx.act("build",i);row.append(build);
   }
   list.append(row);
  });
  if(!list.children.length)list.append(E("p","mu",tr("No properties yet.")));
  details.append(list);return details;
 }

 function canBuild(state,owner,index){
  const space=spaces[index];
  if(!space||space.kind!=="property")return false;
  const group=groupSpaces(space.group);
  if(!group.every(i=>state.owners[i]===owner))return false;
  const levels=group.map(i=>state.houses[i]);
  return state.houses[index]<5&&state.houses[index]===Math.min(...levels)&&state.players[owner].cash>=groups[space.group].cost;
 }

 function applyAction(state,peer,type,value){
  if(!state||state.phase!=="playing")return;
  const index=state.players.findIndex(player=>player.id===peer);
  if(index<0||index!==state.turn||!state.players[index].active)return;
  const player=state.players[index];
  if(type==="roll"){
   if(player.jail){
    if(state.rolled)return;
    const first=1+Math.random()*6|0,second=1+Math.random()*6|0;
    state.dice=[first,second];state.rolled=true;state.extraRoll=false;
    if(first===second){player.jail=0;move(state,index,first+second);state.message="Doubles! "+state.message}
    else if(player.jail>=3){player.jail=0;charge(state,index,50,-1,"Paid $50 to leave jail.");if(player.active)move(state,index,first+second)}
    else{player.jail++;state.message=player.name+" did not roll doubles and remains in jail."}
   }else{
    if(state.rolled&&!state.extraRoll)return;
    if(state.extraRoll){state.extraRoll=false;state.rolled=false}
    const first=1+Math.random()*6|0,second=1+Math.random()*6|0;
    state.dice=[first,second];state.rolled=true;
    if(first===second&&state.doubles>=2){
     player.pos=10;player.jail=1;state.extraRoll=false;state.doubles=0;state.message="Three doubles in a row — "+player.name+" goes to jail (space 11).";
    }else{
     if(first===second)state.doubles++;else state.doubles=0;
     move(state,index,first+second);
     if(first===second&&player.active&&!player.jail&&state.phase==="playing"){state.extraRoll=true;state.message+=" Doubles — roll again after your actions."}
    }
   }
  }else if(type==="bail"){
   if(!player.jail||state.rolled||player.cash<50)return;
   player.cash-=50;player.jail=0;state.message=player.name+" paid $50 and left jail.";
  }else if(type==="buy"){
   const propertyIndex=Number.isInteger(value)?value:player.pos,space=spaces[propertyIndex];
   if(!space||state.owners[propertyIndex]!==-1||!["property","rail","utility"].includes(space.kind)||player.cash<space.price)return;
   player.cash-=space.price;state.owners[propertyIndex]=index;state.message=player.name+" bought "+space.name+" for $"+space.price+".";
  }else if(type==="build"){
   if(!canBuild(state,index,value))return;
   const space=spaces[value];player.cash-=groups[space.group].cost;state.houses[value]++;
   state.message=player.name+" improved "+space.name+".";
  }else if(type==="end"){
   if(!state.rolled||state.extraRoll)return;
   nextTurn(state);
  }
  if(state.phase==="playing"&&!state.players[state.turn]?.active)advanceIfNeeded(state);
  finishIfNeeded(state);
 }

 function move(state,index,steps){
  const player=state.players[index],next=player.pos+steps,passed=next>=spaces.length;
  if(passed)player.cash+=200;
  player.pos=next%spaces.length;
  land(state,index,steps);
  state.message=player.name+" moved "+steps+" spaces to "+spaces[player.pos].name+" ("+(player.pos+1)+"/"+spaces.length+"). "+state.message;
  if(passed&&player.pos!==0&&state.phase==="playing")state.message="Passed GO — collect $200. "+state.message;
 }

 function land(state,index,diceTotal){
  const player=state.players[index],space=spaces[player.pos],owner=state.owners[player.pos];
  if(space.kind==="go")state.message="Landed on GO — collect $200.";
  else if(space.kind==="property"||space.kind==="rail"||space.kind==="utility"){
   if(owner===-1)state.message=space.name+" is available for $"+space.price+".";
   else if(owner===index)state.message="You own "+space.name+".";
   else{const rent=rentFor(state,player.pos,diceTotal);charge(state,index,rent,owner,"Paid $"+rent+" rent to "+state.players[owner].name+".")}
  }else if(space.kind==="tax")charge(state,index,space.amount,-1,"Paid $"+space.amount+" at "+space.name+".");
  else if(space.kind==="goJail"){player.pos=10;player.jail=1;state.extraRoll=false;state.doubles=0;state.message="Go directly to jail. Do not pass GO."}
  else if(space.kind==="chance"||space.kind==="chest")drawCard(state,index,space.kind);
  else if(space.kind==="jail")state.message="Just visiting jail.";
  else if(space.kind==="parking")state.message="Free Parking — take a breather.";
 }

 function rentFor(state,index,diceTotal){
  const space=spaces[index],owner=state.owners[index];
  if(space.kind==="rail"){
   const count=spaces.filter((s,i)=>s.kind==="rail"&&state.owners[i]===owner).length;
   return 25*Math.pow(2,Math.max(0,count-1));
  }
  if(space.kind==="utility"){
   const count=spaces.filter((s,i)=>s.kind==="utility"&&state.owners[i]===owner).length;
   return diceTotal*(count===2?10:4);
  }
  const level=state.houses[index],rents=[space.rent,space.rent*5,space.rent*15,space.rent*45,space.rent*80,space.rent*125];
  const group=groupSpaces(space.group);
  return level===0&&group.every(i=>state.owners[i]===owner)?space.rent*2:rents[level];
 }

 function drawCard(state,index,kind){
  const player=state.players[index],card=pick(cards[kind]);
  state.message=card.text;
  if(card.go){if(player.pos!==0)player.cash+=200;player.pos=0}
  else if(card.jail){player.pos=10;player.jail=1;state.extraRoll=false;state.doubles=0}
  else if(card.repairs){
   const amount=state.houses.reduce((sum,n,i)=>sum+(state.owners[i]===index?n*card.repairs:0),0);
   if(amount)charge(state,index,amount,-1,card.text+" Total: $"+amount+".");
  }else if(card.cash>0)player.cash+=card.cash;
  else if(card.cash<0)charge(state,index,-card.cash,-1,card.text);
 }

 function charge(state,payer,amount,creditor,reason){
  const player=state.players[payer];
  if(player.cash>=amount){
   player.cash-=amount;
   if(creditor>=0)state.players[creditor].cash+=amount;
   state.message=reason;return;
  }
  if(creditor>=0)state.players[creditor].cash+=player.cash;
  player.cash=0;
  bankrupt(state,payer,creditor,player.name+" could not pay and went bankrupt.");
 }

 function bankrupt(state,index,creditor,message){
  const player=state.players[index];
  if(!player||!player.active)return;
  player.active=false;
  state.owners.forEach((owner,i)=>{if(owner===index){state.owners[i]=creditor>=0?creditor:-1;state.houses[i]=0}});
  state.message=message;finishIfNeeded(state);
 }

 function finishIfNeeded(state){
  const active=state.players.map((player,i)=>player.active?i:-1).filter(i=>i>=0);
  if(active.length<=1){state.phase="done";state.winner=active.length?active[0]:-1;state.extraRoll=false}
 }
 function nextTurn(state){
  if(state.phase!=="playing")return;
  let next=state.turn;
  for(let tries=0;tries<state.players.length;tries++){next=(next+1)%state.players.length;if(state.players[next].active)break}
  state.turn=next;state.rolled=false;state.extraRoll=false;state.doubles=0;state.dice=[0,0];
  if(state.players[next])state.message=state.players[next].name+"'s turn. "+tr("Roll 2 dice to begin.");
  finishIfNeeded(state);
 }
 function advanceIfNeeded(state){if(state.phase==="playing"&&!state.players[state.turn]?.active)nextTurn(state)}

 window.MonopolyGame={menu,online:startOnline};
})();
