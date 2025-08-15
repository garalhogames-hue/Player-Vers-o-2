// Configurações
const STREAM_URL = "https://sonicpanel.oficialserver.com/8342/;"; // AAC+
const STATUS_API = "/api/status"; // proxy serverless na Vercel
const FALLBACK_DJ = "Rádio Habblive";
const FALLBACK_PROGRAM = "Tocando as Melhores";
const REFRESH_MS = 10_000;

// Elementos
const elDJ = document.getElementById("dj");
const elProgram = document.getElementById("program");
const elListeners = document.getElementById("listeners");
const elAudio = document.getElementById("audio");
const elPlayBtn = document.getElementById("playBtn");
const elPlayTxt = elPlayBtn.querySelector(".txt");
const elPlayIcon = elPlayBtn.querySelector(".icon");
const elErr = document.getElementById("err");

// Inicializa stream
elAudio.src = STREAM_URL;

// Play/Pause
let playing = false;
elPlayBtn.addEventListener("click", async () => {
  try {
    if (!playing) {
      await elAudio.play();
      playing = true;
      elPlayTxt.textContent = "Pausar";
      elPlayIcon.textContent = "⏸";
    } else {
      elAudio.pause();
      playing = false;
      elPlayTxt.textContent = "Tocar";
      elPlayIcon.textContent = "▶";
    }
  } catch (e) {
    elErr.textContent = "Clique novamente para permitir o áudio (autoplay bloqueado).";
    console.warn("Interação do usuário necessária para tocar o áudio.", e);
  }
});

// Atualiza status
async function fetchStatus(){
  try{
    elErr.textContent = "";
    const res = await fetch(STATUS_API, { cache: "no-store" });
    if(!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    const rawLocutor = (data.locutor || "").trim();
    const rawPrograma = (data.programa || "").trim();

    const liveDJ = rawLocutor && rawLocutor.toLowerCase() !== "radio habblive"
      ? rawLocutor
      : FALLBACK_DJ;

    const liveProgram = rawLocutor && rawLocutor.toLowerCase() !== "radio habblive"
      ? (rawPrograma || FALLBACK_PROGRAM)
      : FALLBACK_PROGRAM;

    elDJ.textContent = liveDJ;
    elProgram.textContent = liveProgram;
    elListeners.textContent = String(data.unicos ?? "0");
  }catch(err){
    elErr.textContent = "Falha ao buscar status. Tentando novamente...";
    console.error("Falha ao buscar status:", err);
  }
}

fetchStatus();
setInterval(fetchStatus, REFRESH_MS);
