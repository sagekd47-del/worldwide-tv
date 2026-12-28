(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const target = new Date("2027-01-01T00:00:00+03:00").getTime();
  const messages = {
    en: {
      navFarewell:"Farewell",navMoments:"Memories",navIntentions:"Intentions",navWishes:"Wishes",celebrate:"Celebrate",
      eyebrow:"A MOMENT BETWEEN TWO WORLDS",kicker:"ONE CHAPTER ENDS. ANOTHER BEGINS.",
      heroDescription:"For everything we survived, everything we learned, and everything beautiful still waiting to happen.",
      enterMoment:"Enter the moment",lookBack:"Take a moment to look back",timezone:"COUNTING DOWN IN EAST AFRICA TIME · UTC+3",
      countdownIntro:"The world is turning a page. Be here when it happens.",
      farewellText:"We leave behind what made us smaller, carry forward what made us stronger, and honour every version of ourselves that made it this far.",
      memoryIntro:"A little space to honour the things that made your 2026 yours.",
      intentionsIntro:"Your 2027 doesn't need a perfect plan. It needs a meaningful beginning. Write down what you want to welcome into your life.",
      wishesIntro:"Choose a message, make it yours, and send a little hope to someone you love."
    },
    sw: {
      navFarewell:"Kuaga",navMoments:"Kumbukumbu",navIntentions:"Malengo",navWishes:"Salamu",celebrate:"Sherehekea",
      eyebrow:"DAKIKA KATI YA MIAKA MIWILI",kicker:"SURA MOJA INAISHIA. NYINGINE INAANZA.",
      heroDescription:"Kwa yote tuliyovumilia, tuliyojifunza, na mazuri yote ambayo bado yanatusubiri.",
      enterMoment:"Ingia kwenye sherehe",lookBack:"Tazama tulikotoka",timezone:"HESABU YA MUDA WA AFRIKA MASHARIKI · UTC+3",
      countdownIntro:"Dunia inafungua ukurasa mpya. Uwepo wakati huo unapowadia.",
      farewellText:"Tunaacha yale yaliyotudhoofisha, tunabeba yale yaliyotujenga, na tunaheshimu kila hatua iliyotufikisha hapa.",
      memoryIntro:"Nafasi ya kuheshimu matukio yaliyoufanya mwaka wako wa 2026 kuwa wa kipekee.",
      intentionsIntro:"Mwaka wako wa 2027 hauhitaji mpango mkamilifu. Unahitaji mwanzo wenye maana. Andika unachotamani kukikaribisha maishani.",
      wishesIntro:"Chagua salamu, ibadilishe iwe yako, kisha tuma matumaini kwa mtu unayempenda."
    }
  };
  let language = localStorage.getItem("gt-language") || "en";
  function setLanguage(lang) {
    language = lang;
    localStorage.setItem("gt-language", lang);
    document.documentElement.lang = lang === "sw" ? "sw" : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (messages[lang][key]) el.textContent = messages[lang][key];
    });
    $("languageBtn").textContent = lang === "en" ? "SW" : "EN";
  }
  $("languageBtn").addEventListener("click", () => setLanguage(language === "en" ? "sw" : "en"));
  setLanguage(language);

  function updateCountdown() {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      $("days").textContent = "000"; $("hours").textContent = "00"; $("minutes").textContent = "00"; $("seconds").textContent = "00";
      $("transitionMessage").textContent = "✦ WELCOME TO 2027 ✦";
      launchFireworks(110);
      return;
    }
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    $("days").textContent = String(days).padStart(3,"0");
    $("hours").textContent = String(hours).padStart(2,"0");
    $("minutes").textContent = String(minutes).padStart(2,"0");
    $("seconds").textContent = String(seconds).padStart(2,"0");
  }
  updateCountdown(); setInterval(updateCountdown,1000);

  $("mobileMenu").addEventListener("click", () => $("mobileNav").classList.toggle("open"));
  $("mobileNav").querySelectorAll("a").forEach(a => a.addEventListener("click",()=>$("mobileNav").classList.remove("open")));

  const intentionInput = $("intentionInput");
  intentionInput.addEventListener("input", () => $("charCount").textContent = `${intentionInput.value.length} / 500`);
  function renderIntentions() {
    const items = JSON.parse(localStorage.getItem("gt-intentions") || "[]");
    $("savedIntentions").innerHTML = "";
    items.slice(0,5).forEach(text => {
      const div = document.createElement("div"); div.className = "saved-item"; div.textContent = "✦ " + text;
      $("savedIntentions").appendChild(div);
    });
  }
  $("saveIntention").addEventListener("click", () => {
    const value = intentionInput.value.trim();
    if (!value) return toast("Write an intention first.");
    const items = JSON.parse(localStorage.getItem("gt-intentions") || "[]");
    items.unshift(value); localStorage.setItem("gt-intentions",JSON.stringify(items.slice(0,5)));
    intentionInput.value = ""; $("charCount").textContent = "0 / 500"; renderIntentions(); toast("Your intention has been saved on this device.");
  });
  renderIntentions();

  const wishes = [
    "May 2027 bring you quiet strength, unexpected joy, good health, meaningful growth, and a thousand reasons to smile.",
    "May every door that opens lead you closer to peace, purpose, and the life you are working towards.",
    "May you find courage for new beginnings, patience for the journey, and gratitude in the little things.",
    "May your home be filled with laughter, your heart with hope, and your days with people who truly care.",
    "Here's to fresh chances, brave decisions, answered prayers, and beautiful surprises. Happy New Year 2027!"
  ];
  let wishIndex = 0;
  function showWish(){ $("wishText").textContent=wishes[wishIndex]; $("wishIndex").textContent=`${String(wishIndex+1).padStart(2,"0")} / 05`; }
  $("prevWish").addEventListener("click",()=>{wishIndex=(wishIndex+4)%5;showWish();});
  $("nextWish").addEventListener("click",()=>{wishIndex=(wishIndex+1)%5;showWish();});
  $("shareWish").addEventListener("click", async () => {
    const text = $("wishText").textContent + " — Happy New Year 2027!";
    if (navigator.share) { try { await navigator.share({title:"A New Year Wish",text}); } catch(e) {} }
    else if (navigator.clipboard) { try { await navigator.clipboard.writeText(text); toast("Wish copied. Share it with someone!"); } catch(e) { toast("Copy is not available in this browser."); } }
    else toast(text);
  });

  function renderGuests(){
    const entries=JSON.parse(localStorage.getItem("gt-guests")||"[]");
    $("guestMessages").innerHTML="";
    entries.slice(0,8).forEach(entry=>{
      const card=document.createElement("div");card.className="guest-message-card";
      const p=document.createElement("p");p.textContent="“"+entry.message+"”";
      const span=document.createElement("span");span.textContent="— "+entry.name.toUpperCase();
      card.append(p,span);$("guestMessages").appendChild(card);
    });
  }
  $("wishForm").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("guestName").value.trim(),message=$("guestMessage").value.trim();
    if(!name||!message)return;
    const entries=JSON.parse(localStorage.getItem("gt-guests")||"[]");
    entries.unshift({name,message});localStorage.setItem("gt-guests",JSON.stringify(entries.slice(0,8)));
    $("wishForm").reset();renderGuests();toast("Your message has been added on this device.");
  });
  renderGuests();

  let toastTimer;
  function toast(text){const el=$("toast");el.textContent=text;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2800);}

  // Lightweight celebratory sound generated locally; no audio downloads or third-party service.
  let audioContext=null,soundOn=false,soundTimer=null;
  function chime(){
    if(!soundOn||!audioContext)return;
    const now=audioContext.currentTime;
    [523.25,659.25,783.99].forEach((freq,i)=>{
      const osc=audioContext.createOscillator(),gain=audioContext.createGain();
      osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now+i*.13);
      gain.gain.exponentialRampToValueAtTime(.035,now+i*.13+.025);
      gain.gain.exponentialRampToValueAtTime(.0001,now+i*.13+.48);
      osc.connect(gain);gain.connect(audioContext.destination);osc.start(now+i*.13);osc.stop(now+i*.13+.5);
    });
  }
  $("soundBtn").addEventListener("click",async()=>{
    try{
      if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();
      if(audioContext.state==="suspended")await audioContext.resume();
      soundOn=!soundOn;$("soundBtn").textContent=soundOn?"♫":"♪";$("soundBtn").title=soundOn?"Sound on":"Sound off";
      if(soundOn){chime();soundTimer=setInterval(chime,7000);toast("Celebration sound enabled.");}
      else{clearInterval(soundTimer);toast("Sound muted.");}
    }catch(e){toast("Audio is not supported by this browser.");}
  });

  // Canvas fireworks: small, efficient bursts, paused when the tab is hidden.
  const canvas=$("celebrationCanvas"),ctx=canvas.getContext("2d");
  let particles=[],raf=0,lastBurst=0;
  function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  window.addEventListener("resize",resize);resize();
  function burst(x,y,count=45){
    for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:45+Math.random()*30,max:75,size:1+Math.random()*2.2,hue:35+Math.random()*20});}
  }
  function frame(time){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    particles=particles.filter(p=>p.life>0);
    particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=`hsl(${p.hue},75%,${65+Math.random()*15}%)`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});
    ctx.globalAlpha=1;
    if(time-lastBurst>5000 && !document.hidden && Math.random()>.985){burst(Math.random()*innerWidth,Math.random()*innerHeight*.55,24);lastBurst=time;}
    if(particles.length||!document.hidden)raf=requestAnimationFrame(frame);else raf=0;
  }
  function ensureFrame(){if(!raf)raf=requestAnimationFrame(frame);}
  function launchFireworks(count=70){for(let i=0;i<4;i++)setTimeout(()=>burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.15+Math.random()*.4),count),i*280);ensureFrame();}
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)ensureFrame();});
  window.addEventListener("load",()=>{setTimeout(()=>{burst(innerWidth*.78,innerHeight*.22,28);ensureFrame();},700);});
})();