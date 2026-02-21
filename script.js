
// ===== CARREGAR RESULTADO SALVO =====
document.addEventListener("DOMContentLoaded", function() {
  const salvo = localStorage.getItem("geekverse_resultado");
  if (salvo) {
    const dados = JSON.parse(salvo);
    const casaSalva = dados.casa;

    let textoFinal = "";

    if (casaSalva === "KOSMOS") {
      textoFinal = "Seu perfil é movido por organização, estabilidade e clareza. Você constrói bases sólidas onde outros enxergam apenas ideias soltas. Pessoas como você trazem ordem ao caos e transformam intenções em sistemas que funcionam. Seu diferencial está na consistência.";
    }

    if (casaSalva === "CHIMERA") {
      textoFinal = "Seu perfil combina inteligência analítica com habilidade social. Você entende padrões, percebe oportunidades e sabe como conectar pessoas e ideias.";
    }

    if (casaSalva === "ALCHEMIA") {
      textoFinal = "Seu perfil é criativo, intuitivo e visionário. Você enxerga possibilidades onde ninguém mais percebe valor.";
    }

    if (casaSalva === "MACHIVEA") {
      textoFinal = "Seu perfil é ambicioso, decidido e orientado a resultados.";
    }

    if (typeof resultDiv !== "undefined") {
      resultDiv.innerHTML = `
        <img src="${casaSalva}.png" class="result-img">
        <h2>Você pertence à Casa ${casaSalva}</h2>
        <p class="result-desc">${textoFinal}</p>
      `;

      if (typeof quiz !== "undefined") quiz.style.display = "none";
      if (typeof submitBtn !== "undefined") submitBtn.style.display = "none";
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash");
  const app = document.getElementById("app");

  // ===== Som épico (sintético) - toca só após clique (regras do navegador) =====
  function playEpicSound(){
    try{
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();

      // "whoosh" curto
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);

      // reverb fake (delay bem curto)
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.03;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.25;

      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);

      // fecha contexto depois
      setTimeout(() => ctx.close(), 700);
    }catch(e){
      // sem som se o navegador bloquear
    }
  }

  function startApp(){
    if(!splash) return;

    playEpicSound();
    splash.classList.add("out");

    // mostra conteúdo
    if(app){
      app.setAttribute("aria-hidden","false");
      setTimeout(() => app.classList.add("ready"), 120);
    }

    // remove splash ao final
    setTimeout(() => {
      splash.style.display = "none";
      splash.setAttribute("aria-hidden","true");
    }, 850);
  }

  // clique/toque no splash
  if(splash){
    splash.addEventListener("click", startApp, { once:true });
    splash.addEventListener("touchstart", startApp, { once:true });
  }

  // ===== Clique das casas (abre/fecha + glow) =====
  document.querySelectorAll(".house-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const casa = btn.parentElement;

      document.querySelectorAll(".house").forEach(h => {
        if (h !== casa) h.classList.remove("active");
      });

      casa.classList.toggle("active");
      if(casa.classList.contains("active")){
        casa.scrollIntoView({behavior:"smooth", block:"center"});
      }
    });
  });

  // ===== Quiz =====
  const quiz = document.getElementById("quiz");
  const submitBtn = document.getElementById("submitBtn");
  const resultDiv = document.getElementById("result");

  const questions = [
    "Diante de algo desconhecido você:",
    "Você se sente mais realizado quando:",
    "Em um grupo você prefere:",
    "Seu maior impulso natural é:",
    "O erro para você é:",
    "Você se identifica mais com:",
    "Você prefere:",
    "Quando há conflito você:",
    "O que mais te define:",
    "O que mais te desafia:"
  ];

  const options = [
    ["Observa padrões antes de agir.","Se deixa envolver pela experiência.","Busca entender como pode evoluir.","Testa imediatamente."],
    ["Cria algo inovador.","Vive algo intenso.","Percebe que mudou.","Constrói algo funcional."],
    ["Mapear o caminho.","Inspirar com visão.","Ajustar estratégias.","Colocar em prática."],
    ["Planejar.","Imaginar.","Aprimorar.","Executar."],
    ["Recalcular rota.","Parte da história.","Evolução.","Corrigir rápido."],
    ["Arquitetos do futuro.","Criaturas lendárias.","Mestres alquimistas.","Inventores e hackers."],
    ["Estratégia clara.","Liberdade criativa.","Troca inteligente.","Autonomia prática."],
    ["Analisa cenários.","Escuta intuição.","Busca equilíbrio.","Resolve na ação."],
    ["Visão.","Intensidade.","Transformação.","Criação."],
    ["Falta de planejamento.","Falta de significado.","Falta de evolução.","Falta de ação."]
  ];

  const imagens = {
    KOSMOS:"Kosmos_transparente.png",
    CHIMERA:"Chimera_transparente.png",
    ALCHEMIA:"Alchemia_transparente.png",
    MACHIVEA:"Machivea_transparente.png"
  };

  
  const textosResultado = {
    KOSMOS: "Seu perfil é movido por organização, estabilidade e clareza. Você constrói bases sólidas onde outros enxergam apenas ideias soltas. Pessoas como você trazem ordem ao caos e transformam intenções em sistemas que funcionam. Seu diferencial está na consistência. Enquanto muitos começam empolgados e desistem no meio, você mantém ritmo, método e disciplina. Você prospera em ambientes estruturados, com metas claras e processos definidos. Sua força não é o impulso é a sustentação.",
    CHIMERA: "Seu perfil combina inteligência analítica com habilidade social. Você entende padrões, percebe oportunidades e sabe como conectar pessoas e ideias. Seu maior poder é a adaptação estratégica. Você lê o ambiente, ajusta sua postura e encontra caminhos onde outros enxergam bloqueios. Você cresce quando tem desafios que exigem visão e movimento. Estagnação não combina com você. Quando você entra em um ambiente, ele se torna mais dinâmico.",
    ALCHEMIA: "Seu perfil é criativo, intuitivo e visionário. Você enxerga possibilidades onde ninguém mais percebe valor. Seu talento está em transformar ideias brutas em algo único. Liberdade é combustível para você. Ambientes rígidos drenam sua energia, mas espaços inspiradores fazem você florescer. Você não segue fórmulas prontas você cria. Quando você entra em um projeto, ele ganha identidade.",
    MACHIVEA: "Seu perfil é ambicioso, decidido e orientado a resultados. Você não gosta apenas de participar você quer influenciar, liderar e deixar marca. Desafios energizam você. Competição ativa seu melhor desempenho. Você pensa grande e age com intenção. Seu diferencial é a coragem de assumir responsabilidade e conduzir decisões. Quando você assume o comando, o ritmo acelera."
  };
if (quiz) {
    questions.forEach((q, index) => {
      const div = document.createElement("div");
      div.className = "question";

      div.innerHTML = `<strong>${index + 1}. ${q}</strong>`;

      options[index].forEach((opt, i) => {
        const letter = ["A","B","C","D"][i];
        const name = `q${index + 1}`;

        div.innerHTML += `
          <label>
            <input type="radio" name="${name}" value="${letter}">
            ${opt}
          </label>
        `;
      });

      quiz.appendChild(div);
    });
  }

  function calcular(){
    let score = {K:0, C:0, A:0, M:0};

    for(let i=1;i<=10;i++){
      const sel = document.querySelector(`input[name="q${i}"]:checked`);
      if(!sel){
        alert("Responda todas as perguntas!");
        return;
      }
      if(sel.value==="A") score.K+=2;
      if(sel.value==="B") score.C+=2;
      if(sel.value==="C") score.A+=2;
      if(sel.value==="D") score.M+=2;
    }

    const maior = Math.max(score.K, score.C, score.A, score.M);
    const vencedoras = [];
    if(score.K===maior) vencedoras.push("KOSMOS");
    if(score.C===maior) vencedoras.push("CHIMERA");
    if(score.A===maior) vencedoras.push("ALCHEMIA");
    if(score.M===maior) vencedoras.push("MACHIVEA");

    const casa = vencedoras[Math.floor(Math.random() * vencedoras.length)];

    if(resultDiv){
      resultDiv.innerHTML = `
        <img class="result-img" src="${imagens[casa]}" alt="${casa}">
        <div class="result-text">Você pertence à Casa ${casa}</div>
        <div class="result-desc">${textosResultado[casa]}</div>
      `;
      


// ===== SALVAR RESULTADO =====
const dadosResultado = {
  casa: casa,
  data: new Date().toISOString()
};
localStorage.setItem("geekverse_resultado", JSON.stringify(dadosResultado));
// Esconde o quiz após mostrar o resultado (evita espaço vazio e mantém tudo "colado")
      if(quiz) quiz.style.display = "none";
      if(submitBtn) submitBtn.style.display = "none";

      resultDiv.scrollIntoView({behavior:"smooth", block:"center"});
    }
  }

  if(submitBtn){
    submitBtn.addEventListener("click", calcular);
  }
});
