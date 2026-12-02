document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".header-principal");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("rolando");
    } else if (window.scrollY < 20) {
      header.classList.remove("rolando");
    }
  });
});

// Carrossel de slides da formatura

const slides = document.querySelectorAll(".carrossel-formatura .slide");

const indicadores = document.querySelectorAll(
  ".carrossel-formatura .indicador"
);

const btnAnterior = document.querySelector(
  ".carrossel-formatura .btn-anterior"
);

const btnProximo = document.querySelector(".carrossel-formatura .btn-proximo");

let slideAtual = 0;

// Função que atualiza qual foto e qual bolinha ficam ativas

function mostrarSlide(indice) {
  // Faz o carrossel dar a volta (do último para o primeiro e vice-versa)

  if (indice >= slides.length) {
    slideAtual = 0;
  } else if (indice < 0) {
    slideAtual = slides.length - 1;
  } else {
    slideAtual = indice;
  }

  // Remove a classe 'ativo' de todos os slides e indicadores

  slides.forEach((slide) => slide.classList.remove("ativo"));

  indicadores.forEach((indicador) => indicador.classList.remove("ativo"));

  // Adiciona 'ativo' apenas no slide e indicador atuais

  slides[slideAtual].classList.add("ativo");

  if (indicadores[slideAtual]) {
    indicadores[slideAtual].classList.add("ativo");
  }
}

// Clique nos botões de seta

btnProximo.addEventListener("click", () => {
  mostrarSlide(slideAtual + 1);
});

btnAnterior.addEventListener("click", () => {
  mostrarSlide(slideAtual - 1);
});

// Clique direto nas bolinhas/indicadores lá embaixo

indicadores.forEach((indicador, index) => {
  indicador.addEventListener("click", () => {
    mostrarSlide(index);
  });
});

// Botão de Acessibilidade e Fontes (Direto nos elementos)

const toggleBtn = document.getElementById("toggle-acessibilidade");

const menuContainer = document.getElementById("menu-acessibilidade");

const increaseBtn = document.getElementById("btn-aumentar-fonte");

const decreaseBtn = document.getElementById("btn-diminuir-fonte");

const btnContraste = document.getElementById("btn-alto-contraste");

const btnCinza = document.getElementById("btn-escala-cinza");

const btnLinks = document.getElementById("btn-sublinhar-links");

const btnResetAcess = document.getElementById("btn-resetar-acessibilidade");

// Seleciona todos os textos comuns do seu site (ignorando o próprio painel)

const elementosTexto = document.querySelectorAll(
  "body > *:not(.menu-acessibilidade) p, body > *:not(.menu-acessibilidade) h1, body > *:not(.menu-acessibilidade) h2, body > *:not(.menu-acessibilidade) h3, body > *:not(.menu-acessibilidade) h4, body > *:not(.menu-acessibilidade) a, body > *:not(.menu-acessibilidade) span, body > *:not(.menu-acessibilidade) li"
);

let ajusteTamanho = 0; // Controla quanto foi aumentado/diminuído em pixels

const maxAjuste = 6; // Limite máximo para não quebrar o layout (+6px)

const minAjuste = -2; // Limite mínimo (-2px)

const step = 2; // Cada clique muda 2 pixels

if (toggleBtn && menuContainer) {
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const aberto = menuContainer.classList.toggle("ativo");
    toggleBtn.setAttribute("aria-expanded", String(aberto));
  });

  const painelAcess = menuContainer.querySelector(".painel-acessibilidade");
  if (painelAcess) {
    painelAcess.addEventListener("click", (e) => e.stopPropagation());
  }

  document.addEventListener("pointerdown", (e) => {
    if (menuContainer.classList.contains("ativo") && !menuContainer.contains(e.target)) {
      menuContainer.classList.remove("ativo");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuContainer.classList.contains("ativo")) {
      menuContainer.classList.remove("ativo");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

if (increaseBtn) {
  increaseBtn.addEventListener("click", () => {
    if (ajusteTamanho < maxAjuste) {
      ajusteTamanho += step;

      elementosTexto.forEach((el) => {
        let tamanhoAtual = window.getComputedStyle(el).fontSize;

        el.style.fontSize = parseFloat(tamanhoAtual) + step + "px";
      });
    }
  });
}

if (decreaseBtn) {
  decreaseBtn.addEventListener("click", () => {
    if (ajusteTamanho > minAjuste) {
      ajusteTamanho -= step;

      elementosTexto.forEach((el) => {
        let tamanhoAtual = window.getComputedStyle(el).fontSize;

        el.style.fontSize = parseFloat(tamanhoAtual) - step + "px";
      });
    }
  });
}

if (btnContraste) {
  btnContraste.addEventListener("click", () => {
    document.body.classList.toggle("acess-contraste");

    btnContraste.classList.toggle("ativo");
  });
}

if (btnCinza) {
  btnCinza.addEventListener("click", () => {
    document.documentElement.classList.toggle("acess-cinza");

    btnCinza.classList.toggle("ativo");
  });
}

if (btnLinks) {
  btnLinks.addEventListener("click", () => {
    document.body.classList.toggle("acess-links");

    btnLinks.classList.toggle("ativo");
  });
}

if (btnResetAcess) {
  btnResetAcess.addEventListener("click", () => {
    ajusteTamanho = 0;

    elementosTexto.forEach((el) => {
      el.style.fontSize = "";
    });

    document.body.classList.remove("acess-contraste", "acess-links");

    document.documentElement.classList.remove("acess-cinza");

    [btnContraste, btnCinza, btnLinks].forEach(
      (btn) => btn && btn.classList.remove("ativo")
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const modalBackdrop = document.getElementById("modal-curso");

  const btnFecharModal = document.getElementById("fechar-modal-curso");

  const modalTitulo = document.getElementById("modal-curso-titulo");

  const modalDescricao = document.getElementById("modal-curso-descricao");

  const modalCategoria = document.getElementById("modal-curso-categoria");

  const modalIcone = document.getElementById("modal-curso-icone");

  const infoTurnoCarga = document.getElementById("info-turno-carga");

  const modalWhatsapp = document.getElementById("modal-curso-whatsapp");

  function normalizarTexto(texto) {
    return (texto || "")

      .toLowerCase()

      .normalize("NFD")

      .replace(/[\u0300-\u036f]/g, "")

      .trim();
  }

  function abrirModalCurso(dados) {
    if (!modalBackdrop) return;

    if (modalTitulo) modalTitulo.textContent = dados.titulo || "Curso";

    if (modalDescricao) modalDescricao.textContent = dados.descricao || "";

    if (modalCategoria) modalCategoria.textContent = dados.categoria || "CURSO";

    if (infoTurnoCarga)
      infoTurnoCarga.textContent = dados.carga || "Noite • 80h";

    if (modalIcone) {
      if (dados.iconeSrc) {
        modalIcone.innerHTML = `<img src="${dados.iconeSrc}" alt="${
          dados.iconeAlt || ""
        }">`;
      } else {
        modalIcone.textContent = "✦";
      }
    }

    if (modalWhatsapp && dados.linkWhatsapp) {
      modalWhatsapp.href = dados.linkWhatsapp;
    }

    modalBackdrop.classList.add("aberto");

    modalBackdrop.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  function fecharModalCurso() {
    if (!modalBackdrop) return;

    modalBackdrop.classList.remove("aberto");

    modalBackdrop.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  // Clique nos cards e nos links "Saiba mais ->"

  document.querySelectorAll(".curso-card").forEach((card) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", (evento) => {
      const link = card.querySelector(".card-link");

      if (evento.target.closest("a")) {
        evento.preventDefault();
      }

      const titulo = card.querySelector(".card-body h3")?.textContent?.trim();

      const descricao = card.querySelector(".card-body p")?.textContent?.trim();

      const categoria = card.querySelector(".card-tag")?.textContent?.trim();

      const imgIcone = card.querySelector(".card-icon img");

      const iconeSrc = imgIcone?.getAttribute("src") || "";

      const iconeAlt = imgIcone?.getAttribute("alt") || "";

      const linkWhatsapp =
        link?.getAttribute("href") || "https://wa.me/555134831802";

      const carga = card.dataset.carga || "Noite • 80h";

      abrirModalCurso({
        titulo,

        descricao,

        categoria,

        iconeSrc,

        iconeAlt,

        linkWhatsapp,

        carga,
      });
    });
  });

  if (btnFecharModal) {
    btnFecharModal.addEventListener("click", fecharModalCurso);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (evento) => {
      if (evento.target === modalBackdrop) {
        fecharModalCurso();
      }
    });
  }

  document.addEventListener("keydown", (evento) => {
    if (
      evento.key === "Escape" &&
      modalBackdrop?.classList.contains("aberto")
    ) {
      fecharModalCurso();
    }
  });

  // Filtro por área (Todos, Tecnologia, Cultura, Idiomas, Gastronomia, Educação, Esportes)

  const botoesFiltro = document.querySelectorAll(".filtro-btn");

  const cardsCursos = document.querySelectorAll(".curso-card");

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((b) => b.classList.remove("ativo"));

      botao.classList.add("ativo");

      const filtro = normalizarTexto(botao.dataset.filtro);

      cardsCursos.forEach((card) => {
        const categoriaCard = normalizarTexto(
          card.querySelector(".card-tag")?.textContent
        );

        if (filtro === "todos" || categoriaCard === filtro) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});

// Controle do Menu Hambúrguer no Mobile

const menuToggle = document.querySelector(".menu-toggle");

const navList = document.querySelector(".navbar .nav-list");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active"); // Faz as barrinhas animarem para X

    navList.classList.toggle("active"); // Abre e fecha o menu de links
  });

  // Fecha o menu e volta o X para hambúrguer ao clicar em qualquer link

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");

      navList.classList.remove("active");
    });
  });
}

// Faz seções, títulos e cards surgirem suavemente conforme o visitante rola a página

const elementosAnimados = document.querySelectorAll(
  "section h2, section p, .card, .curso-card, .card-conquistas, .carrossel-formatura"
);

const observadorScroll = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada, index) => {
      if (entrada.isIntersecting) {
        // Pequeno atraso em cascata quando vários cards aparecem juntos

        entrada.target.style.transitionDelay = `${(index % 3) * 0.08}s`;

        entrada.target.classList.add("visivel");

        observadorScroll.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

elementosAnimados.forEach((el) => {
  el.classList.add("revelar");

  observadorScroll.observe(el);
});

// --- CHECKLIST INTERATIVO DE DOCUMENTOS (EJA) ---

// const checksEja = document.querySelectorAll(".eja-doc-check");

// const contadorEja = document.getElementById("eja-progresso-contador");

// const barraEja = document.getElementById("eja-barra-progresso");

// if (checksEja.length && contadorEja && barraEja) {
//   const totalDocs = checksEja.length;

//   function atualizarChecklistEja() {
//     let marcados = 0;

//     checksEja.forEach((checkbox) => {
//       const cardItem = checkbox.closest(".checklist-item");

//       if (checkbox.checked) {
//         marcados++;

//         if (cardItem) cardItem.classList.add("marcado");
//       } else {
//         if (cardItem) cardItem.classList.remove("marcado");
//       }
//     });

//     const porcentagem = (marcados / totalDocs) * 100;

//     barraEja.style.width = `${porcentagem}%`;

//     if (marcados === totalDocs) {
//       contadorEja.textContent = `${marcados} de ${totalDocs} separados • Tudo pronto!`;

//       barraEja.classList.add("completo");
//     } else {
//       contadorEja.textContent = `${marcados} de ${totalDocs} separados`;

//       barraEja.classList.remove("completo");
//     }
//   }

//   checksEja.forEach((checkbox) => {
//     checkbox.addEventListener("change", atualizarChecklistEja);
//   });
// }

function tocarVideoDiretor(card) {
  const video = document.getElementById("video-diretor");

  if (!video || card.classList.contains("tocando")) return;

  card.classList.add("tocando");

  video.controls = true;

  video.play();
}

// --- CONTROLES DO MOSAICO DE CONQUISTAS (VOLTAR / PAUSAR / AVANÇAR) ---

let deslocamentoMosaico = 0;

function obterLarguraCicloMosaico(track) {
  const primeiroBloco = track.querySelector(".conquistas-track-grupo");
  const estilos = window.getComputedStyle(track);
  const gap = parseFloat(estilos.gap || estilos.columnGap || 22);
  return primeiroBloco ? primeiroBloco.offsetWidth + gap : 1200;
}

function alternarMosaicoConquistas(botao) {
  const track = document.querySelector("#mosaico-conquistas .conquistas-track");

  if (!track || !botao) return;

  const estaPausado = track.classList.toggle("pausado-manual");

  const icone = botao.querySelector(".icone-controle");

  const texto = botao.querySelector(".texto-controle");

  botao.setAttribute("aria-pressed", estaPausado ? "true" : "false");

  if (estaPausado) {
    // Congela a posição exata onde a animação automática estava antes de pausar

    const matriz = new DOMMatrixReadOnly(
      window.getComputedStyle(track).transform
    );

    deslocamentoMosaico = Math.abs(matriz.m41) || deslocamentoMosaico;

    track.style.animation = "none";

    track.style.transform = `translateX(-${deslocamentoMosaico}px)`;

    if (icone) icone.textContent = "▶";

    if (texto) texto.textContent = "Retomar";
  } else {
    track.classList.remove("passo-suave");

    track.style.transform = "";

    track.style.animation = "";

    deslocamentoMosaico = 0;

    if (icone) icone.textContent = "❚❚";

    if (texto) texto.textContent = "Pausar";
  }
}

function navegarMosaicoConquistas(direcao) {
  const track = document.querySelector("#mosaico-conquistas .conquistas-track");

  const btnPausar = document.getElementById("btn-toggle-conquistas");

  if (!track) return;

  // Se estiver rodando no automático, pausa primeiro para não brigar com a animação CSS

  if (!track.classList.contains("pausado-manual")) {
    const matriz = new DOMMatrixReadOnly(
      window.getComputedStyle(track).transform
    );

    deslocamentoMosaico = Math.abs(matriz.m41) || 0;

    track.classList.add("pausado-manual");

    track.style.animation = "none";

    if (btnPausar) {
      btnPausar.setAttribute("aria-pressed", "true");

      const icone = btnPausar.querySelector(".icone-controle");

      const texto = btnPausar.querySelector(".texto-controle");

      if (icone) icone.textContent = "▶";

      if (texto) texto.textContent = "Retomar";
    }
  }

  const passo = window.innerWidth <= 768 ? 220 : 320;

  const larguraCiclo = obterLarguraCicloMosaico(track);

  deslocamentoMosaico += direcao * passo;

  // Dá a volta limpa nas extremidades do loop

  if (deslocamentoMosaico >= larguraCiclo) {
    deslocamentoMosaico -= larguraCiclo;
  } else if (deslocamentoMosaico < 0) {
    deslocamentoMosaico += larguraCiclo;
  }

  track.classList.add("passo-suave");

  track.style.transform = `translateX(-${deslocamentoMosaico}px)`;
}

// --- 1. BARRA FININHA DE PROGRESSO DE LEITURA ---

const barraProgresso = document.getElementById("barra-progresso-leitura");

function atualizarBarraProgresso() {
  if (!barraProgresso) return;

  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  const alturaTotal =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const percentual = alturaTotal > 0 ? (scrollTop / alturaTotal) * 100 : 0;

  barraProgresso.style.width = `${Math.min(100, Math.max(0, percentual))}%`;
}

window.addEventListener("scroll", atualizarBarraProgresso, { passive: true });

atualizarBarraProgresso();

// --- 2. SALVAR CHECKLIST DE DOCUMENTOS NO NAVEGADOR ---

// const CHAVE_CHECKLIST_EJA = "adelino_checklist_docs_v1";

// const checkboxesDocs = document.querySelectorAll(".eja-doc-check");

// const contadorDocs = document.getElementById("checklist-contador");

// function atualizarContadorChecklist() {
//   if (!contadorDocs || checkboxesDocs.length === 0) return;

//   const total = checkboxesDocs.length;

//   const marcados = Array.from(checkboxesDocs).filter((cb) => cb.checked).length;

//   const caixaInfo = contadorDocs.parentElement;

//   if (marcados === total) {
//     contadorDocs.textContent = `✓ Tudo pronto! Todos os ${total} documentos separados`;

//     if (caixaInfo) caixaInfo.classList.add("completo");
//   } else {
//     contadorDocs.textContent = `${marcados} de ${total} documentos separados`;

//     if (caixaInfo) caixaInfo.classList.remove("completo");
//   }
// }
// --- CHECKLIST INTERATIVO DE DOCUMENTOS (EJA) ---
const CHAVE_CHECKLIST_EJA = "adelino_checklist_docs_v1";
const checksEja = document.querySelectorAll(".eja-doc-check");
const contadorEja = document.getElementById("eja-progresso-contador");
const barraEja = document.getElementById("eja-barra-progresso");

if (checksEja.length) {
  const totalDocs = checksEja.length;

  function atualizarVisualChecklistEja() {
    let marcados = 0;

    checksEja.forEach((checkbox) => {
      const cardItem = checkbox.closest(".checklist-item");
      if (checkbox.checked) {
        marcados++;
        if (cardItem) cardItem.classList.add("marcado");
      } else {
        if (cardItem) cardItem.classList.remove("marcado");
      }
    });

    if (barraEja) {
      const porcentagem = (marcados / totalDocs) * 100;
      barraEja.style.width = `${porcentagem}%`;
      barraEja.classList.toggle("completo", marcados === totalDocs);
    }

    if (contadorEja) {
      contadorEja.textContent =
        marcados === totalDocs
          ? `${marcados} de ${totalDocs} separados • Tudo pronto!`
          : `${marcados} de ${totalDocs} separados`;
    }
  }

  function salvarChecklistEja() {
    try {
      const estado = Array.from(checksEja).map((cb) => cb.checked);
      localStorage.setItem(CHAVE_CHECKLIST_EJA, JSON.stringify(estado));
    } catch (e) {
      // Ignora caso o navegador bloqueie localStorage
    }
  }

  function carregarChecklistEja() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE_CHECKLIST_EJA) || "[]");
      checksEja.forEach((cb, index) => {
        cb.checked = Boolean(salvo[index]);
      });
    } catch (e) {
      // Ignora caso o navegador bloqueie localStorage
    }
    atualizarVisualChecklistEja();
  }

  carregarChecklistEja();

  checksEja.forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      if (typeof tocarSomDocumento === "function") {
        tocarSomDocumento(event.target.checked);
      }
      atualizarVisualChecklistEja();
      salvarChecklistEja();
    });
  });
}

function carregarChecklistSalvo() {
  if (checkboxesDocs.length === 0) return;

  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CHECKLIST_EJA) || "[]");

    checkboxesDocs.forEach((cb, index) => {
      cb.checked = Boolean(salvo[index]);
    });
  } catch (e) {
    // Ignora caso o navegador bloqueie armazenamento local
  }

  atualizarContadorChecklist();
}

function salvarChecklist() {
  try {
    const estado = Array.from(checkboxesDocs).map((cb) => cb.checked);

    localStorage.setItem(CHAVE_CHECKLIST_EJA, JSON.stringify(estado));
  } catch (e) {
    // Ignora erro de armazenamento
  }

  atualizarContadorChecklist();
}

carregarChecklistSalvo();

checkboxesDocs.forEach((checkbox) => {
  checkbox.addEventListener("change", (event) => {
    if (typeof tocarSomDocumento === "function") {
      tocarSomDocumento(event.target.checked);
    }

    salvarChecklist();
  });
});

// --- 3. STATUS AUTOMÁTICO DA SECRETARIA ---

function atualizarStatusSecretaria() {
  const elStatus = document.getElementById("status-secretaria");

  if (!elStatus) return;

  const texto = elStatus.querySelector(".status-texto");

  const agora = new Date();

  const diaSemana = agora.getDay(); // 0 = Domingo, 1 = Segunda ... 6 = Sábado

  const horaDecimal = agora.getHours() + agora.getMinutes() / 60;

  // Horário de atendimento: Segunda a Sexta (1 a 5), das 08h00 às 21h00

  const diaUtil = diaSemana >= 1 && diaSemana <= 5;

  const dentroDoHorario = horaDecimal >= 8 && horaDecimal < 21;

  elStatus.classList.remove("aberto", "fechado");

  if (diaUtil && dentroDoHorario) {
    elStatus.classList.add("aberto");

    if (texto)
      texto.textContent = "Secretaria aberta agora • Atendimento até 21h";
  } else {
    elStatus.classList.add("fechado");

    if (diaUtil && horaDecimal < 8) {
      if (texto) texto.textContent = "Secretaria fechada • Abre hoje às 08h";
    } else if (diaSemana === 5 && horaDecimal >= 21) {
      if (texto) texto.textContent = "Secretaria fechada • Abre segunda às 08h";
    } else if (diaSemana === 6 || diaSemana === 0) {
      if (texto) texto.textContent = "Secretaria fechada • Abre segunda às 08h";
    } else {
      if (texto) texto.textContent = "Secretaria fechada • Abre amanhã às 08h";
    }
  }
}

atualizarStatusSecretaria();

setInterval(atualizarStatusSecretaria, 60000);

document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("listaVideosMural");

  if (!track) return;

  const itens = Array.from(track.querySelectorAll(".card-video-mural"));

  const btnAnt = document.getElementById("btnAntVideoMural");

  const btnProx = document.getElementById("btnProxVideoMural");

  const contador = document.getElementById("contadorVideosMural");

  let indiceAtual = 1; // Começa no segundo item (índice 1)

let timerTransicaoVideo = null;

function atualizarCarrossel() {
  const prevIndex = (indiceAtual - 1 + itens.length) % itens.length;
  const nextIndex = (indiceAtual + 1) % itens.length;

  itens.forEach((item, index) => {
    const video = item.querySelector("video");
    const overlay = item.querySelector(".video-overlay-click");

    item.classList.remove("central", "lateral", "ativo", "pos-esq", "pos-dir");

    if (index === indiceAtual) {
      item.classList.add("central", "ativo");
      item.style.display = "flex";
      item.style.order = "2";
      if (overlay) overlay.style.display = "none";
      if (video) {
        if (video.readyState === 0) video.load();
        video.controls = true;
        video.setAttribute("controlsList", "nofullscreen nodownload");
      }
    } else if (index === prevIndex) {
      item.classList.add("lateral", "pos-esq");
      item.style.display = "flex";
      item.style.order = "1";
      if (overlay) overlay.style.display = "block";
      if (video) {
        video.pause();
        video.currentTime = 0;
        video.controls = false;
      }
    } else if (index === nextIndex) {
      item.classList.add("lateral", "pos-dir");
      item.style.display = "flex";
      item.style.order = "3";
      if (overlay) overlay.style.display = "block";
      if (video) {
        video.pause();
        video.currentTime = 0;
        video.controls = false;
      }
    } else {
      item.style.display = "none";
      if (overlay) overlay.style.display = "block";
      if (video) {
        video.pause();
        video.currentTime = 0;
        video.controls = false;
      }
    }
  });

  if (contador) {
    const numFormatado = String(indiceAtual + 1).padStart(2, "0");
    const totalFormatado = String(itens.length).padStart(2, "0");
    contador.textContent = `${numFormatado} / ${totalFormatado}`;
  }
}

function trocarVideoComTransicao(direcao, atualizarEstado) {
  const frameCentral = document.querySelector(".card-video-mural.central .video-frame");

  if (!frameCentral) {
    atualizarEstado();
    return;
  }

  clearTimeout(timerTransicaoVideo);
  const classeSaida = direcao >= 0 ? "saindo-esq" : "saindo-dir";
  frameCentral.classList.remove("saindo-esq", "saindo-dir");
  frameCentral.classList.add(classeSaida);

  timerTransicaoVideo = setTimeout(() => {
    atualizarEstado();
    frameCentral.classList.remove("saindo-esq", "saindo-dir");
  }, 150);
}

  // Bloqueia menu de contexto (botão direito) em todos os vídeos
  itens.forEach((item) => {
    const video = item.querySelector("video");

    if (video) {
      video.addEventListener("contextmenu", (e) => e.preventDefault());
    }
  });

  // Inicializa o carrossel
  atualizarCarrossel();
});

function trocarVideoComTransicao(direcao, atualizarEstado) {
  const frameCentral = document.querySelector(".card-video-mural.central .video-frame");

  if (!frameCentral) {
    atualizarEstado();
    return;
  }

  const classeSaida = direcao >= 0 ? "saindo-esq" : "saindo-dir";
  frameCentral.classList.remove("saindo-esq", "saindo-dir");
  frameCentral.classList.add(classeSaida);

  setTimeout(() => {
    atualizarEstado();
    frameCentral.classList.remove("saindo-esq", "saindo-dir");
  }, 150);
}