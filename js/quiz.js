// ============================================================
// CM.ESG — Quiz temático (perguntas baseadas no conteúdo do site)
// Para editar perguntas, mexa apenas na lista QUESTOES abaixo.
// Em cada pergunta: a PRIMEIRA opção é sempre a correta (o código
// embaralha as alternativas na hora de mostrar).
// ============================================================

const QUESTOES = [
    {
        tema: "Geral", secao: "o-que-e-esg", nomeSecao: "O que é ESG?",
        pergunta: "O que significa a sigla ESG?",
        opcoes: ["Environmental, Social and Governance (Ambiental, Social e Governança)", "Economy, Society and Growth", "Energy, Safety and Government", "Ecology, Services and Goals"],
        explicacao: "ESG vem do inglês Environmental, Social and Governance e avalia o quanto uma empresa é responsável com o meio ambiente, as pessoas e a própria gestão."
    },
    {
        tema: "Geral", secao: "o-que-e-esg", nomeSecao: "O que é ESG?",
        pergunta: "O ESG está alinhado a quantos Objetivos de Desenvolvimento Sustentável (ODS) da ONU?",
        opcoes: ["17", "10", "25", "30"],
        explicacao: "São 17 ODS, metas da ONU para um mundo mais justo e sustentável até 2030."
    },
    {
        tema: "Ambiental", secao: "pilares-esg", nomeSecao: "Os três pilares do ESG",
        pergunta: "Reduzir emissões de carbono e usar energia renovável fazem parte de qual pilar?",
        opcoes: ["Ambiental (E)", "Social (S)", "Governança (G)", "Nenhum deles"],
        explicacao: "O pilar Ambiental avalia como a empresa impacta o meio ambiente: clima, energia, resíduos, poluição e biodiversidade."
    },
    {
        tema: "Social", secao: "pilares-esg", nomeSecao: "Os três pilares do ESG",
        pergunta: "Qual pilar trata de diversidade, inclusão e bem-estar dos colaboradores?",
        opcoes: ["Social (S)", "Ambiental (E)", "Governança (G)", "Tecnológico (T)"],
        explicacao: "O pilar Social analisa a relação da empresa com colaboradores, clientes e comunidade, incluindo diversidade, bem-estar e privacidade de dados."
    },
    {
        tema: "Governança", secao: "pilares-esg", nomeSecao: "Os três pilares do ESG",
        pergunta: "Código de conduta, canais de denúncia e combate à corrupção pertencem a qual pilar?",
        opcoes: ["Governança (G)", "Social (S)", "Ambiental (E)", "Financeiro (F)"],
        explicacao: "A Governança trata de como a empresa é administrada: com transparência, ética e prestação de contas."
    },
    {
        tema: "Geral", secao: "comprovar-esg", nomeSecao: "Como comprovar a adoção do ESG",
        pergunta: "O que é greenwashing?",
        opcoes: ["Fingir ser sustentável sem ter provas disso", "Plantar árvores para compensar emissões", "Um relatório oficial de ESG", "Uma tecnologia de reciclagem de água"],
        explicacao: "Greenwashing é a prática de parecer sustentável apenas no discurso. Já gera investigações e processos no Brasil e na Europa."
    },
    {
        tema: "Objetivo", secao: "objetivo-esg", nomeSecao: "Objetivo do ESG",
        pergunta: "Qual é o principal objetivo do ESG nas empresas?",
        opcoes: ["Promover o desenvolvimento sustentável, unindo resultado econômico, meio ambiente e sociedade", "Aumentar o lucro a qualquer custo", "Substituir as leis trabalhistas", "Reduzir o número de funcionários"],
        explicacao: "O ESG busca crescimento com responsabilidade: resultado econômico junto com respeito ao meio ambiente e à sociedade."
    },
    {
        tema: "Na prática", secao: "esg-na-pratica", nomeSecao: "ESG na prática",
        pergunta: "Qual é o primeiro passo para aplicar o ESG na prática?",
        opcoes: ["Diagnóstico", "Monitoramento", "Divulgar resultados", "Contratar uma auditoria"],
        explicacao: "Tudo começa com o diagnóstico: ver o que a empresa já faz e o que precisa melhorar."
    },
    {
        tema: "Na prática", secao: "esg-na-pratica", nomeSecao: "ESG na prática",
        pergunta: "Nas 4 etapas do ESG na prática (diagnóstico, metas, ações e monitoramento), qual vem logo depois das metas?",
        opcoes: ["Ações", "Diagnóstico", "Monitoramento", "Certificação"],
        explicacao: "A ordem é: 1. Diagnóstico, 2. Metas, 3. Ações e 4. Monitoramento."
    },
    {
        tema: "Comprovação", secao: "comprovar-esg", nomeSecao: "Como comprovar a adoção do ESG",
        pergunta: "A partir de quantos funcionários as empresas publicam relatório semestral de transparência salarial entre homens e mulheres?",
        opcoes: ["100 ou mais", "10 ou mais", "500 ou mais", "1.000 ou mais"],
        explicacao: "Empresas com 100 ou mais funcionários publicam o relatório de transparência salarial a cada semestre."
    },
    {
        tema: "Conclusão", secao: "conclusao-esg", nomeSecao: "Conclusão",
        pergunta: "Em que cidade brasileira foi realizada a COP30, em novembro de 2025?",
        opcoes: ["Belém", "Rio de Janeiro", "Brasília", "São Paulo"],
        explicacao: "A COP30 foi em Belém, e 195 países aprovaram compromissos climáticos para a próxima década."
    },
    {
        tema: "TI", secao: "esg-ti", nomeSecao: "ESG na área de TI",
        pergunta: "Como é chamada a prática de aplicar o ESG na TI, reduzindo o impacto ambiental da tecnologia?",
        opcoes: ["Green IT (TI Verde)", "Shadow IT", "Cloud Mining", "Dark Web"],
        explicacao: "Green IT, ou TI Verde, reúne boas práticas como data centers com energia renovável e descarte correto do lixo eletrônico."
    },
    {
        tema: "TI", secao: "impacto-ti", nomeSecao: "Impacto do ESG na área de TI",
        pergunta: "Qual lei brasileira de proteção de dados virou requisito de mercado para a área de TI?",
        opcoes: ["LGPD", "CLT", "LDB", "CDC"],
        explicacao: "A LGPD, junto com normas como a ISO 27001, tornou-se requisito de mercado para dados e segurança da informação."
    },
    {
        tema: "TI", secao: "esg-ti", nomeSecao: "ESG na área de TI",
        pergunta: "Qual destes é um exemplo de prática ambiental (E) em TI?",
        opcoes: ["Data center com energia renovável e descarte correto do lixo eletrônico", "Ignorar o descarte de equipamentos antigos", "Compartilhar senhas entre a equipe", "Coletar dados dos usuários sem avisar"],
        explicacao: "No pilar Ambiental da TI entram data centers com energia renovável, nuvem eficiente, reaproveitamento de equipamentos e descarte correto."
    }
];

const NIVEIS = [
    { min: 90, emoji: "🌳", titulo: "Mestre ESG", msg: "Impressionante! Você domina o assunto e já pode ensinar ESG para outras pessoas." },
    { min: 70, emoji: "🌿", titulo: "Guardião da Sustentabilidade", msg: "Muito bem! Você entendeu a maior parte do conteúdo. Falta pouco para a nota máxima." },
    { min: 50, emoji: "🌱", titulo: "Aprendiz Verde", msg: "Bom começo! Releia os tópicos indicados abaixo e tente de novo para subir de nível." },
    { min: 0,  emoji: "🌰", titulo: "Semente ESG", msg: "Toda grande árvore começou como semente. Releia o site com calma e volte para tentar novamente!" }
];

const CHAVE_RECORDE = "cmesg_quiz_recorde";
const LETRAS = ["A", "B", "C", "D"];

const el = (id) => document.getElementById(id);
let estado = {};

function embaralhar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function lerRecorde() {
    try { return parseInt(localStorage.getItem(CHAVE_RECORDE), 10) || 0; } catch (e) { return 0; }
}
function salvarRecorde(v) {
    try { localStorage.setItem(CHAVE_RECORDE, String(v)); } catch (e) { /* sem armazenamento: ignora */ }
}

function mostrar(secao) {
    ["quiz-inicio", "quiz-jogo", "quiz-fim"].forEach((id) => { el(id).hidden = id !== secao; });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function iniciar() {
    estado = {
        ordem: embaralhar(QUESTOES),
        indice: 0, acertos: 0, pontos: 0, sequencia: 0, melhorSeq: 0,
        respondida: false, erros: []
    };
    el("quiz-pontos").textContent = "0";
    el("quiz-sequencia").hidden = true;
    mostrar("quiz-jogo");
    renderPergunta();
}

function renderPergunta() {
    const q = estado.ordem[estado.indice];
    const total = estado.ordem.length;
    estado.respondida = false;

    el("quiz-contador").textContent = `Pergunta ${estado.indice + 1} de ${total}`;
    const pct = Math.round((estado.indice / total) * 100);
    el("quiz-barra").style.width = pct + "%";
    el("quiz-barra-trilho").setAttribute("aria-valuenow", String(pct));
    el("quiz-tema").textContent = q.tema;
    el("quiz-pergunta").textContent = q.pergunta;
    el("quiz-feedback").hidden = true;
    el("btn-proxima").hidden = true;
    el("btn-proxima").textContent = estado.indice === total - 1 ? "Ver resultado" : "Próxima pergunta";

    const opcoes = embaralhar(q.opcoes.map((texto, i) => ({ texto, correta: i === 0 })));
    const caixa = el("quiz-opcoes");
    caixa.innerHTML = "";
    opcoes.forEach((op, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-opcao";
        b.dataset.correta = op.correta ? "1" : "0";
        const letra = document.createElement("span");
        letra.className = "quiz-letra";
        letra.textContent = LETRAS[i];
        const texto = document.createElement("span");
        texto.textContent = op.texto;
        b.append(letra, texto);
        b.addEventListener("click", () => responder(b));
        caixa.appendChild(b);
    });
}

function responder(botao) {
    if (estado.respondida) return;
    estado.respondida = true;
    const q = estado.ordem[estado.indice];
    const acertou = botao.dataset.correta === "1";

    document.querySelectorAll(".quiz-opcao").forEach((b) => {
        b.disabled = true;
        if (b.dataset.correta === "1") b.classList.add("correta");
        else if (b === botao) b.classList.add("errada");
        else b.classList.add("apagada");
    });

    const fb = el("quiz-feedback");
    fb.className = "quiz-feedback " + (acertou ? "acertou" : "errou");

    if (acertou) {
        estado.acertos++;
        estado.sequencia++;
        estado.melhorSeq = Math.max(estado.melhorSeq, estado.sequencia);
        const bonus = estado.sequencia >= 2 ? Math.min(estado.sequencia - 1, 4) * 25 : 0;
        estado.pontos += 100 + bonus;
        el("quiz-feedback-titulo").textContent = bonus ? `Correto! +${100 + bonus} pontos (bônus de sequência 🔥)` : "Correto! +100 pontos";
    } else {
        estado.sequencia = 0;
        estado.erros.push(q);
        el("quiz-feedback-titulo").textContent = "Quase! Não foi dessa vez.";
    }

    el("quiz-feedback-texto").textContent = q.explicacao;
    const link = el("quiz-feedback-link");
    link.href = "index.html#" + q.secao;
    link.textContent = `Reler "${q.nomeSecao}" no site →`;
    link.target = "_blank";
    link.rel = "noopener";
    fb.hidden = false;

    el("quiz-pontos").textContent = String(estado.pontos);
    const seq = el("quiz-sequencia");
    if (estado.sequencia >= 2) {
        seq.hidden = false;
        el("quiz-seq-num").textContent = String(estado.sequencia);
        seq.style.animation = "none"; void seq.offsetWidth; seq.style.animation = "";
    } else {
        seq.hidden = true;
    }

    el("btn-proxima").hidden = false;
    el("btn-proxima").focus({ preventScroll: true });
}

function proxima() {
    if (!estado.respondida) return;
    estado.indice++;
    if (estado.indice >= estado.ordem.length) finalizar();
    else renderPergunta();
}

function finalizar() {
    const total = estado.ordem.length;
    const pct = Math.round((estado.acertos / total) * 100);
    const nivel = NIVEIS.find((n) => pct >= n.min);

    el("quiz-barra").style.width = "100%";
    el("fim-emoji").textContent = nivel.emoji;
    el("fim-titulo").textContent = nivel.titulo;
    el("fim-mensagem").textContent = nivel.msg;
    el("fim-acertos").textContent = String(estado.acertos);
    el("fim-total").textContent = String(total);
    el("fim-pontos").textContent = String(estado.pontos);
    el("fim-seq").textContent = String(estado.melhorSeq);
    el("fim-percentual").textContent = pct + "%";

    const recordeAnterior = lerRecorde();
    const novoRecorde = estado.pontos > recordeAnterior;
    if (novoRecorde) salvarRecorde(estado.pontos);
    el("fim-recorde").textContent = String(Math.max(recordeAnterior, estado.pontos)) + (novoRecorde ? " (novo!)" : "");

    // anel de porcentagem animado
    const anel = el("fim-anel");
    anel.style.setProperty("--p", "0");
    mostrar("quiz-fim");
    requestAnimationFrame(() => requestAnimationFrame(() => anel.style.setProperty("--p", String(pct))));

    // temas para reler (sem repetir seção)
    const lista = el("fim-revisao-lista");
    lista.innerHTML = "";
    const vistos = new Set();
    estado.erros.forEach((q) => {
        if (vistos.has(q.secao)) return;
        vistos.add(q.secao);
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "index.html#" + q.secao;
        a.textContent = q.nomeSecao;
        li.appendChild(a);
        lista.appendChild(li);
    });
    el("fim-revisao").hidden = vistos.size === 0;

    if (pct >= 70) confete();
}

// ---------- Confete simples (canvas) ----------
function confete() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = el("quiz-confete");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cores = ["#5da377", "#2f7a52", "#a8d5ba", "#f2c14e", "#1f4d3a", "#ffffff"];
    const pecas = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.5,
        w: 6 + Math.random() * 7, h: 8 + Math.random() * 8,
        vy: 2 + Math.random() * 3.5, vx: -1.5 + Math.random() * 3,
        rot: Math.random() * Math.PI, vr: -0.15 + Math.random() * 0.3,
        cor: cores[Math.floor(Math.random() * cores.length)]
    }));
    const inicio = performance.now();
    (function quadro(agora) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pecas.forEach((p) => {
            p.x += p.vx; p.y += p.vy; p.rot += p.vr;
            ctx.save();
            ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.fillStyle = p.cor;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        if (agora - inicio < 3200) requestAnimationFrame(quadro);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })(inicio);
}

// ---------- Inicialização ----------
document.addEventListener("DOMContentLoaded", () => {
    el("total-perguntas").textContent = String(QUESTOES.length);
    const rec = lerRecorde();
    if (rec > 0) {
        el("quiz-recorde").textContent = `🏅 Seu recorde: ${rec} pontos`;
        el("quiz-recorde").hidden = false;
    }
    el("btn-comecar").addEventListener("click", iniciar);
    el("btn-proxima").addEventListener("click", proxima);
    el("btn-reiniciar").addEventListener("click", () => {
        const r = lerRecorde();
        if (r > 0) { el("quiz-recorde").textContent = `🏅 Seu recorde: ${r} pontos`; el("quiz-recorde").hidden = false; }
        iniciar();
    });

    document.addEventListener("keydown", (e) => {
        if (el("quiz-jogo").hidden) return;
        if (!estado.respondida && /^[1-4]$/.test(e.key)) {
            const b = document.querySelectorAll(".quiz-opcao")[parseInt(e.key, 10) - 1];
            if (b) b.click();
        } else if (estado.respondida && e.key === "Enter") {
            e.preventDefault();
            proxima();
        }
    });
});
