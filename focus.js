const LINES = [
  "🧠 You're not here because you want this — you're bored, tired, or dodging something. Fair. Pick something better.",
  "🌌 Step outside for five minutes. Find the sun, the moon, or a couple of stars. They're way more impressive.",
  "🎧 Headphones on. Play three songs with a beat that hits. Loud. Nod your head like nobody's watching.",
  "💧 Drink a glass of water, stretch, do 15 push-ups. Ten minutes from now you'll be glad you did.",
  "🔥 That focused, dialed-in feeling you're chasing? It's on the other side of closing this tab."
];

// Fun stuff and bangers only. "watch" = direct video, "search" = YouTube search (never goes stale).
const VIDEOS = [
  { title: "Queen — Bohemian Rhapsody", watch: "fJ9rUzIMcZQ" },
  { title: "a-ha — Take On Me", watch: "djV11Xbc914" },
  { title: "Toto — Africa", watch: "FTQbiNvZqaY" },
  { title: "Mark Ronson ft. Bruno Mars — Uptown Funk", watch: "OPf0YbXqDm0" },
  { title: "Pharrell Williams — Happy", watch: "ZbZSe6N_BXs" },
  { title: "Michael Jackson — Billie Jean", watch: "Zi_XLOBDo_Y" },
  { title: "Darude — Sandstorm", watch: "y6120QOlsfU" },
  { title: "PSY — Gangnam Style", watch: "9bZkp7q19f0" },
  { title: "OK Go — Here It Goes Again (treadmills)", watch: "dTAAsCNK7RA" },
  { title: "Evolution of Dance", watch: "dMH0bHeiRNg" },
  { title: "Imagine Dragons — Believer", watch: "7wtfhZwyrcc" },
  { title: "Coldplay — Viva La Vida", watch: "dvgZkm1xWPE" },
  { title: "Avicii — Wake Me Up", watch: "IcrbM1l_BoI" },
  { title: "Survivor — Eye of the Tiger", watch: "btPJPFnesV4" },
  { title: "Bruno Mars — 24K Magic", watch: "UqyT8IEBkvY" },
  { title: "lofi hip hop radio — beats to relax/study to", watch: "jfKfPfyJRdk" },
  { title: "NPR Tiny Desk concerts", search: "npr tiny desk concert" },
  { title: "Boiler Room DJ sets", search: "boiler room set" },
  { title: "COLORS show performances", search: "colors show" },
  { title: "Daft Punk live", search: "daft punk alive 2007" },
  { title: "Bollywood party bangers", search: "bollywood party songs jukebox" },
  { title: "Punjabi bangers", search: "punjabi hits jukebox" },
  { title: "Coke Studio hits", search: "coke studio best songs" },
  { title: "AR Rahman live", search: "ar rahman live concert" },
  { title: "Synthwave mix", search: "synthwave retro mix" },
  { title: "Funny cats compilation", search: "funny cats compilation" },
  { title: "Dogs being derps", search: "funny dogs compilation" },
  { title: "FailArmy best fails", search: "failarmy best fails" },
  { title: "Mr. Bean classics", search: "mr bean funny clips" },
  { title: "Key & Peele sketches", search: "key and peele best sketches" },
  { title: "The Office bloopers", search: "the office bloopers" },
  { title: "Brooklyn Nine-Nine cold opens", search: "brooklyn nine nine cold opens" },
  { title: "Gordon Ramsay roasting people", search: "gordon ramsay funniest moments" },
  { title: "Kapil Sharma show funny clips", search: "kapil sharma show funny" },
  { title: "Stand-up comedy clips", search: "best stand up comedy clips" },
  { title: "Whose Line Is It Anyway", search: "whose line is it anyway best" },
  { title: "Wild animal moments", search: "funny animals nature compilation" },
  { title: "Satisfying videos", search: "oddly satisfying video compilation" },
  { title: "Insane drum covers", search: "el estepario siberiano drum cover" },
  { title: "Street performers going off", search: "amazing street performers" }
];

function videoUrl(v) {
  return v.watch
    ? `https://www.youtube.com/watch?v=${v.watch}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(v.search)}`;
}

function pickRandom(arr, n) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function renderVideos() {
  const box = document.getElementById("videos");
  box.innerHTML = "";
  pickRandom(VIDEOS, 5).forEach(v => {
    const a = document.createElement("a");
    a.className = "video";
    a.textContent = `▶ ${v.title}`;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const url = videoUrl(v);
      // YouTube is in the default blocklist; grant a one-time tab bypass for it.
      chrome.runtime.sendMessage({ action: "unblock", domain: "youtube.com" }, () => {
        setTimeout(() => { window.location.href = url; }, 150);
      });
    });
    box.appendChild(a);
  });
}

const linesBox = document.getElementById("lines");
LINES.forEach(text => {
  const d = document.createElement("div");
  d.className = "line";
  d.textContent = text;
  linesBox.appendChild(d);
});

renderVideos();
document.getElementById("shuffle").addEventListener("click", renderVideos);
