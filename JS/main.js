document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".header-principal");

  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        header.classList.add("rolando");
      } else if (window.scrollY < 20) {
        header.classList.remove("rolando");
      }
    });
  }
});

// Carrossel de slides da formatura
const slides = document.querySelectorAll(".carrossel-formatura .slide");
const indicadores = document.querySelectorAll(".carrossel-formatura .indicador");
const btnAnterior = document.querySelector(".carrossel-formatura .btn-anterior");
const btnProximo = document.querySelector(".carrossel-formatura .btn-proximo");

let slideAtual = 0;

function mostrarSlide(indice) {
  if (!slides.length) return;

  if (indice >= slides.length) {
    slideAtual = 0;
  } else if (indice < 0) {
    slideAtual = slides.length - 1;
  } else {
    slideAtual = indice;
  }

  slides.forEach((slide) => slide.classList.remove("ativo"));
  indicadores.forEach((indicador) => indicador.classList.remove("ativo"));

  slides[slideAtual].classList.add("ativo");

  if (indicadores[slideAtual]) {
    indicadores[slideAtual].classList.add("ativo");
  }
}

if (btnProximo) {
  btnProximo.addEventListener("click", () => {
    mostrarSlide(slideAtual + 1);
  });
}

if (btnAnterior) {
  btnAnterior.addEventListener("click", () => {
    mostrarSlide(slideAtual - 1);
  });
}

indicadores.forEach((indicador, index) => {
  indicador.addEventListener("click", () => {
    mostrarSlide(index);
  });
});

// Arrastar com o dedo ou mouse (Swipe) no carrossel da formatura
const carrosselFormatura = document.querySelector(".carrossel-formatura");

if (carrosselFormatura) {
  let inicioX = 0;
  let inicioY = 0;
  let arrastando = false;

  carrosselFormatura.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  carrosselFormatura.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, .indicador")) return;
    inicioX = e.clientX;
    inicioY = e.clientY;
    arrastando = true;
  });

  window.addEventListener("pointerup", (e) => {
    if (!arrastando) return;
    arrastando = false;

    const diffX = inicioX - e.clientX;
    const diffY = inicioY - e.clientY;

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        mostrarSlide(slideAtual + 1);
      } else {
        mostrarSlide(slideAtual - 1);
      }
    }
  });

  carrosselFormatura.addEventListener("pointercancel", () => {
    arrastando = false;
  });
}

// Botão de Acessibilidade e Fontes
const toggleBtn = document.getElementById("toggle-acessibilidade");
const menuContainer = document.getElementById("menu-acessibilidade");
const increaseBtn = document.getElementById("btn-aumentar-fonte");
const decreaseBtn = document.getElementById("btn-diminuir-fonte");
const btnContraste = document.getElementById("btn-alto-contraste");
const btnCinza = document.getElementById("btn-escala-cinza");
const btnLinks = document.getElementById("btn-sublinhar-links");
const btnDislexia = document.getElementById("btn-dislexia");
const btnResetAcess = document.getElementById("btn-resetar-acessibilidade");

const elementosTexto = document.querySelectorAll(
  "body > *:not(.menu-acessibilidade) p, body > *:not(.menu-acessibilidade) h1, body > *:not(.menu-acessibilidade) h2, body > *:not(.menu-acessibilidade) h3, body > *:not(.menu-acessibilidade) h4, body > *:not(.menu-acessibilidade) a, body > *:not(.menu-acessibilidade) span, body > *:not(.menu-acessibilidade) li"
);

let ajusteTamanho = 0;
const maxAjuste = 6;
const minAjuste = -2;
const step = 2;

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
        const tamanhoAtual = window.getComputedStyle(el).fontSize;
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
        const tamanhoAtual = window.getComputedStyle(el).fontSize;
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
if (btnDislexia) {
  btnDislexia.addEventListener("click", () => {
    document.body.classList.toggle("acess-dislexia");
    btnDislexia.classList.toggle("ativo");
  });
}
if (btnResetAcess) {
  btnResetAcess.addEventListener("click", () => {
    ajusteTamanho = 0;
    elementosTexto.forEach((el) => {
      el.style.fontSize = "";
    });
    document.body.classList.remove("acess-contraste", "acess-links", "acess-dislexia");
    document.documentElement.classList.remove("acess-cinza");
    [btnContraste, btnCinza, btnLinks, btnDislexia].forEach(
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
    if (infoTurnoCarga) infoTurnoCarga.textContent = dados.carga || "Noite • 80h";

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
    menuToggle.classList.toggle("active");
    navList.classList.toggle("active");
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navList.classList.remove("active");
    });
  });
}

// Animação de entrada ao rolar a página
const elementosAnimados = document.querySelectorAll(
  "section h2, section p, .card, .curso-card, .card-conquistas, .carrossel-formatura"
);

const observadorScroll = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada, index) => {
      if (entrada.isIntersecting) {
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

function tocarVideoDiretor(card) {
  const video = document.getElementById("video-diretor");
  if (!video || card.classList.contains("tocando")) return;

  card.classList.add("tocando");
  video.controls = true;
  video.play();
}

// Controles do mosaico de conquistas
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

  if (deslocamentoMosaico >= larguraCiclo) {
    deslocamentoMosaico -= larguraCiclo;
  } else if (deslocamentoMosaico < 0) {
    deslocamentoMosaico += larguraCiclo;
  }

  track.classList.add("passo-suave");
  track.style.transform = `translateX(-${deslocamentoMosaico}px)`;
}

// Barra de progresso de leitura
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

// Checklist interativo de documentos (EJA)
const CHAVE_CHECKLIST_EJA = "adelino_checklist_docs_v1";
const checksEja = document.querySelectorAll(".eja-doc-check");
const contadorEja = document.getElementById("eja-progresso-contador");
const barraEja = document.getElementById("eja-barra-progresso");
const btnLimparEja = document.getElementById("btn-limpar-checklist-eja");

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

    if (btnLimparEja) {
      btnLimparEja.disabled = marcados === 0;
    }
  }

  function salvarChecklistEja() {
    try {
      const estado = Array.from(checksEja).map((cb) => cb.checked);
      localStorage.setItem(CHAVE_CHECKLIST_EJA, JSON.stringify(estado));
    } catch (e) {}
  }

  function carregarChecklistEja() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE_CHECKLIST_EJA) || "[]");
      checksEja.forEach((cb, index) => {
        cb.checked = Boolean(salvo[index]);
      });
    } catch (e) {}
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

  if (btnLimparEja) {
    btnLimparEja.addEventListener("click", () => {
      checksEja.forEach((cb) => {
        cb.checked = false;
      });
      atualizarVisualChecklistEja();
      salvarChecklistEja();
    });
  }
}

// Status automático da secretaria
function atualizarStatusSecretaria() {
  const elStatus = document.getElementById("status-secretaria");
  if (!elStatus) return;

  const texto = elStatus.querySelector(".status-texto");
  const agora = new Date();
  const diaSemana = agora.getDay();
  const horaDecimal = agora.getHours() + agora.getMinutes() / 60;

  const diaUtil = diaSemana >= 1 && diaSemana <= 5;
  const dentroDoHorario = horaDecimal >= 8 && horaDecimal < 21;

  elStatus.classList.remove("aberto", "fechado");

  if (diaUtil && dentroDoHorario) {
    elStatus.classList.add("aberto");
    if (texto) {
      texto.textContent = "Secretaria aberta agora • Atendimento até 21h";
    }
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

// Carrossel do mural de vídeos
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("listaVideosMural");
  if (!track) return;

  const itens = Array.from(track.querySelectorAll(".card-video-mural"));
  const btnAnt = document.getElementById("btnAntVideoMural");
  const btnProx = document.getElementById("btnProxVideoMural");
  const contador = document.getElementById("contadorVideosMural");

  if (!itens.length) return;

  let indiceAtual = 1;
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

  function trocarVideoComTransicao(direcao) {
    const frameCentral = track.querySelector(
      ".card-video-mural.central .video-frame"
    );

    if (!frameCentral) {
      atualizarCarrossel();
      return;
    }

    clearTimeout(timerTransicaoVideo);
    const classeSaida = direcao >= 0 ? "saindo-esq" : "saindo-dir";
    frameCentral.classList.remove("saindo-esq", "saindo-dir");
    frameCentral.classList.add(classeSaida);

    timerTransicaoVideo = setTimeout(() => {
      atualizarCarrossel();
      frameCentral.classList.remove("saindo-esq", "saindo-dir");
    }, 150);
  }

  if (btnProx) {
    btnProx.addEventListener("click", () => {
      indiceAtual = (indiceAtual + 1) % itens.length;
      trocarVideoComTransicao(1);
    });
  }

  if (btnAnt) {
    btnAnt.addEventListener("click", () => {
      indiceAtual = (indiceAtual - 1 + itens.length) % itens.length;
      trocarVideoComTransicao(-1);
    });
  }

  track.addEventListener("click", (e) => {
    const cardLateral = e.target.closest(".card-video-mural.lateral");
    if (cardLateral) {
      const indexOriginal = itens.indexOf(cardLateral);
      if (indexOriginal !== -1) {
        const direcao = indexOriginal > indiceAtual ? 1 : -1;
        indiceAtual = indexOriginal;
        trocarVideoComTransicao(direcao);
      }
    }
  });

  let toqueInicioX = 0;

  track.addEventListener(
    "touchstart",
    (e) => {
      toqueInicioX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    (e) => {
      const diferenca = toqueInicioX - e.changedTouches[0].screenX;
      if (Math.abs(diferenca) > 40) {
        if (diferenca > 0) {
          indiceAtual = (indiceAtual + 1) % itens.length;
          trocarVideoComTransicao(1);
        } else {
          indiceAtual = (indiceAtual - 1 + itens.length) % itens.length;
          trocarVideoComTransicao(-1);
        }
      }
    },
    { passive: true }
  );

  itens.forEach((item) => {
    const video = item.querySelector("video");
    if (video) {
      video.addEventListener("contextmenu", (e) => e.preventDefault());
    }
  });

  atualizarCarrossel();
});

// --- STATUS DAS INSCRIÇÕES (CURSOS) ---
const inscricoesAbertas = false; // Mude para true quando abrirem
const avisoInscricao = document.getElementById("statusInscricao");

if (avisoInscricao) {
  const textoAviso = avisoInscricao.querySelector(".aviso-texto");
  avisoInscricao.classList.remove("abertas", "fechadas");

  if (inscricoesAbertas) {
    avisoInscricao.classList.add("abertas");
    if (textoAviso) {
      textoAviso.textContent = "Inscrições ABERTAS • Consulte as turmas disponíveis";
    }
  } else {
    avisoInscricao.classList.add("fechadas");
    if (textoAviso) {
      textoAviso.textContent = "Inscrições encerradas no momento • Previsão: Fevereiro de 2027";
    }
  }
} 

// --- MODO ESCURO (DARK MODE) ---
const btnModoEscuro = document.getElementById("btn-modo-escuro");
const CHAVE_TEMA = "adelino_tema_escuro";

function aplicarTemaEscuro(ativo) {
  document.body.classList.toggle("dark-mode", ativo);
  if (btnModoEscuro) {
    btnModoEscuro.textContent = ativo ? "☀️" : "🌙";
    btnModoEscuro.setAttribute(
      "aria-label",
      ativo ? "Ativar modo claro" : "Ativar modo escuro"
    );
  }
}

try {
  if (localStorage.getItem(CHAVE_TEMA) === "true") {
    aplicarTemaEscuro(true);
  }
} catch (e) {}

if (btnModoEscuro) {
  btnModoEscuro.addEventListener("click", () => {
    const vaiAtivar = !document.body.classList.contains("dark-mode");
    aplicarTemaEscuro(vaiAtivar);
    try {
      localStorage.setItem(CHAVE_TEMA, String(vaiAtivar));
    } catch (e) {}
  });
}