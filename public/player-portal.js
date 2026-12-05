(function(){
'use strict';
var root=document.getElementById('portalContent');
var current='home',region='EU';
var catalog=[
{name:'VIP',price:'£5.94 / month',normal:'Normally £6.99',desc:'Priority queue access and community role.',term:'Monthly'},
{name:'Lifetime VIP',price:'£33.99 once',normal:'Normally £39.99',desc:'Lifetime VIP access and community role.',term:'Lifetime'},
{name:'Queue Skip',price:'£3.05 once',normal:'Normally £3.59',desc:'One queue skip.',term:'One-time'},
{name:'Queue Skip x5',price:'£12.21 once',normal:'Normally £14.36',desc:'Five queue skips.',term:'One-time'},
{name:'Resources Pack',price:'£8.49 once',normal:'Normally £9.99',desc:'In-game resources pack.',term:'One-time'},
{name:'Backpack Pack',price:'£2.12 once',normal:'Normally £2.49',desc:'Backpack pack.',term:'One-time'},
{name:'Charcoal Pack',price:'£5.94 once',normal:'Normally £6.99',desc:'250,000 charcoal; claim during the wipe.',term:'One-time'},
{name:'Medic Kit',price:'£3.40 / month',normal:'Normally £4.00',desc:'15k low grade, 10k cloth and 50k metal fragments.',term:'Monthly'},
{name:'Components Pack',price:'£7.64 once',normal:'Normally £8.99',desc:'Components pack.',term:'One-time'}
];
function card(p){return '<article class="pp-card"><h3>'+p.name+'</h3><div class="pp-price">'+p.price+'</div><div class="pp-muted">'+p.normal+'</div><p>'+p.desc+'</p><span class="pp-tag">'+p.term+'</span><br><button type="button" disabled>Checkout unavailable</button></article>'}
function safeText(v){return String(v==null?'':v).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function setActive(){document.querySelectorAll('.pp-sidebar [data-page]').forEach(function(b){b.classList.toggle('active',b.dataset.page===current)})}
function empty(msg){return '<div class="pp-empty">'+msg+'</div>'}
function render(){
setActive();
if(current==='home'){root.innerHTML='<h2>Welcome to SPIN BACK CLANS</h2><p class="pp-muted">Your player hub. Live figures and personal records will appear when the server and player-account services are connected.</p><div class="pp-cards"><article class="pp-card"><h3>Store</h3><p>Community perks and available non-weapon products.</p><button data-go="store">Browse store</button></article><article class="pp-card"><h3>Wipe Recap</h3><p>Your wipe history, kills and server highlights when recorded.</p><button data-go="wipe">View recap</button></article><article class="pp-card"><h3>Clans</h3><p>Clan membership, roster and activity.</p><button data-go="clans">Open clans</button></article><article class="pp-card"><h3>Calendar</h3><p>Scheduled wipes and community events.</p><button data-go="calendar">Open calendar</button></article></div>'}
else if(current==='store'){root.innerHTML='<h2>Store</h2><p class="pp-muted">Base prices supplied for SPIN BACK CLANS. The 15% wipe sale begins 48 hours before wipe. Sale stacking has not been calculated and no payments are accepted on this page.</p><div class="pp-note">Secure checkout, server-side payment verification, refunds and automatic delivery must be connected and tested before purchases can be enabled.</div><div class="pp-cards">'+catalog.map(card).join('')+'</div>'}
else if(current==='gems'){root.innerHTML='<h2>Gems</h2>'+empty('Gem balance and transaction history will appear after a secure player account and ledger are connected.')}
else if(current==='battlepass'){root.innerHTML='<h2>Battle Pass</h2>'+empty('Season, tiers, missions and earned rewards will appear when the battle-pass service is configured.')}
else if(current==='clans'){root.innerHTML='<h2>Clans</h2>'+empty('Sign in to see your clan, members, invitations and activity. Clan data is not connected yet.')}
else if(current==='leaderboard'){root.innerHTML='<h2>Leaderboard</h2>'+empty('Verified kills, deaths, K/D and clan rankings will appear when player statistics are connected. No rankings are invented.')}
else if(current==='streamers'){root.innerHTML='<h2>Streamers</h2>'+empty('Approved community streamer profiles and channel links will appear here after they are configured.')}
else if(current==='calendar'){root.innerHTML='<h2>Calendar</h2><div class="pp-list"><div><strong>Weekly wipe</strong><span>Friday · 8:00 PM UK (default schedule)</span></div></div>'+empty('Other events will appear when the server calendar is connected.')}
else if(current==='wipe'){root.innerHTML='<h2>Wipe Recap</h2>'+empty('Your kills, K/D, favourite item, longest recorded distance and wipe highlights will appear only when those events are actually recorded.')}
else if(current==='profile'){root.innerHTML='<h2>Player Profile</h2>'+empty('Your linked gamer tag, platform and player statistics require secure sign-in and verified account linking.')}
else if(current==='inventory'){root.innerHTML='<h2>Inventory</h2>'+empty('Your claimed items and purchase history will appear after verified delivery is connected.')}
else if(current==='challenges'){root.innerHTML='<h2>Daily Challenges</h2>'+empty('Daily tasks and progress will appear when challenge tracking is configured.')}
else if(current==='account'){root.innerHTML='<h2>Account & Settings</h2>'+empty('Player sign-in, Discord linking, notification preferences and account security are not enabled yet.')}
}
document.querySelectorAll('.pp-sidebar [data-page]').forEach(function(b){b.addEventListener('click',function(){current=b.dataset.page;render()})});
root.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){current=b.dataset.go;render()}});
var regionSelect=document.getElementById('regionSelect');
regionSelect.addEventListener('change',function(){region=regionSelect.value;document.getElementById('regionNote').textContent=region+' server data is not connected yet.';document.getElementById('serverState').textContent='Not connected';document.getElementById('playersOnline').textContent='—';document.getElementById('queueCount').textContent='—'});
function londonParts(date){var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date);var o={};parts.forEach(function(p){o[p.type]=p.value});return o}
function offsetMinutes(date){var p=londonParts(date);var asUtc=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);return (asUtc-date.getTime())/60000}
function nextWipe(){var now=new Date(),p=londonParts(now),days={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};var weekday=days[p.weekday];var add=(5-weekday+7)%7;var y=+p.year,m=+p.month,d=+p.day;var base=new Date(Date.UTC(y,m-1,d+add,20,0,0));var target=new Date(base.getTime()-offsetMinutes(base)*60000);if(target<=now){base=new Date(Date.UTC(y,m-1,d+add+7,20,0,0));target=new Date(base.getTime()-offsetMinutes(base)*60000)}return target}
function tick(){var now=new Date(),target=nextWipe(),start=new Date(target.getTime()-48*60*60*1000),diff=Math.max(0,target-now),days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),mins=Math.floor(diff%3600000/60000),secs=Math.floor(diff%60000/1000);var label=days+'d '+hours+'h '+mins+'m '+secs+'s until scheduled wipe';if(now>=start&&now<target)label='SALE ACTIVE · '+label;document.getElementById('wipeCountdown').textContent=label+' · Friday 8:00 PM Europe/London';}
render();tick();window.setInterval(tick,1000);
})();