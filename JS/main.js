document.addEventListener("DOMContentLoaded", function () {

  const header = document.querySelector('.header-principal');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('rolando');
    }
    else if (window.scrollY < 20) {
      header.classList.remove('rolando');
    }
  });

  const container = document.querySelector('.container-diferenciais');
  if (container) {
    container.style.opacity = '0';
    container.style.transition = 'opacity 1s ease-in-out';
    setTimeout(() => {
      container.style.opacity = '1';
    }, 100);
  }

  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      alert("Você clicou no card: " + card.querySelector('h3').innerText);
    });
  });
});

// Carrossel de slides da formatura
const slides = document.querySelectorAll('.carrossel-formatura .slide');
const indicadores = document.querySelectorAll('.carrossel-formatura .indicador');
const btnAnterior = document.querySelector('.carrossel-formatura .btn-anterior');
const btnProximo = document.querySelector('.carrossel-formatura .btn-proximo');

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
  slides.forEach((slide) => slide.classList.remove('ativo'));
  indicadores.forEach((indicador) => indicador.classList.remove('ativo'));

  // Adiciona 'ativo' apenas no slide e indicador atuais
  slides[slideAtual].classList.add('ativo');
  if (indicadores[slideAtual]) {
    indicadores[slideAtual].classList.add('ativo');
  }
}

// Clique nos botões de seta
btnProximo.addEventListener('click', () => {
  mostrarSlide(slideAtual + 1);
});

btnAnterior.addEventListener('click', () => {
  mostrarSlide(slideAtual - 1);
});

// Clique direto nas bolinhas/indicadores lá embaixo
indicadores.forEach((indicador, index) => {
  indicador.addEventListener('click', () => {
    mostrarSlide(index);
  });
});

// Botão de Acessibilidade e Fontes (Direto nos elementos)
const toggleBtn = document.getElementById('toggle-acessibilidade');
const menuContainer = document.getElementById('menu-acessibilidade');
const increaseBtn = document.getElementById('btn-aumentar-fonte');
const decreaseBtn = document.getElementById('btn-diminuir-fonte');
const btnContraste = document.getElementById('btn-alto-contraste');
const btnCinza = document.getElementById('btn-escala-cinza');
const btnLinks = document.getElementById('btn-sublinhar-links');
const btnResetAcess = document.getElementById('btn-resetar-acessibilidade');

// Seleciona todos os textos comuns do seu site (ignorando o próprio painel)
const elementosTexto = document.querySelectorAll(
  'body > *:not(.menu-acessibilidade) p, body > *:not(.menu-acessibilidade) h1, body > *:not(.menu-acessibilidade) h2, body > *:not(.menu-acessibilidade) h3, body > *:not(.menu-acessibilidade) h4, body > *:not(.menu-acessibilidade) a, body > *:not(.menu-acessibilidade) span, body > *:not(.menu-acessibilidade) li'
);

let ajusteTamanho = 0; // Controla quanto foi aumentado/diminuído em pixels
const maxAjuste = 6;  // Limite máximo para não quebrar o layout (+6px)
const minAjuste = -2; // Limite mínimo (-2px)
const step = 2;       // Cada clique muda 2 pixels

if (toggleBtn && menuContainer) {
  toggleBtn.addEventListener('click', () => {
    menuContainer.classList.toggle('ativo');
  });
}

if (increaseBtn) {
  increaseBtn.addEventListener('click', () => {
    if (ajusteTamanho < maxAjuste) {
      ajusteTamanho += step;
      elementosTexto.forEach(el => {
        let tamanhoAtual = window.getComputedStyle(el).fontSize;
        el.style.fontSize = (parseFloat(tamanhoAtual) + step) + 'px';
      });
    }
  });
}

if (decreaseBtn) {
  decreaseBtn.addEventListener('click', () => {
    if (ajusteTamanho > minAjuste) {
      ajusteTamanho -= step;
      elementosTexto.forEach(el => {
        let tamanhoAtual = window.getComputedStyle(el).fontSize;
        el.style.fontSize = (parseFloat(tamanhoAtual) - step) + 'px';
      });
    }
  });
}

if (btnContraste) {
  btnContraste.addEventListener('click', () => {
    document.body.classList.toggle('acess-contraste');
    btnContraste.classList.toggle('ativo');
  });
}

if (btnCinza) {
  btnCinza.addEventListener('click', () => {
    document.documentElement.classList.toggle('acess-cinza');
    btnCinza.classList.toggle('ativo');
  });
}

if (btnLinks) {
  btnLinks.addEventListener('click', () => {
    document.body.classList.toggle('acess-links');
    btnLinks.classList.toggle('ativo');
  });
}

if (btnResetAcess) {
  btnResetAcess.addEventListener('click', () => {
    ajusteTamanho = 0;
    elementosTexto.forEach(el => {
      el.style.fontSize = '';
    });
    document.body.classList.remove('acess-contraste', 'acess-links');
    document.documentElement.classList.remove('acess-cinza');
    [btnContraste, btnCinza, btnLinks].forEach(btn => btn && btn.classList.remove('ativo'));
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const modalBackdrop = document.getElementById('modal-curso');
  const btnFecharModal = document.getElementById('fechar-modal-curso');

  const modalTitulo = document.getElementById('modal-curso-titulo');
  const modalDescricao = document.getElementById('modal-curso-descricao');
  const modalCategoria = document.getElementById('modal-curso-categoria');
  const modalIcone = document.getElementById('modal-curso-icone');
  const infoTurnoCarga = document.getElementById('info-turno-carga');
  const modalWhatsapp = document.getElementById('modal-curso-whatsapp');

  function normalizarTexto(texto) {
    return (texto || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function abrirModalCurso(dados) {
    if (!modalBackdrop) return;

    if (modalTitulo) modalTitulo.textContent = dados.titulo || 'Curso';
    if (modalDescricao) modalDescricao.textContent = dados.descricao || '';
    if (modalCategoria) modalCategoria.textContent = dados.categoria || 'CURSO';
    if (infoTurnoCarga) infoTurnoCarga.textContent = dados.carga || 'Noite • 80h';

    if (modalIcone) {
      if (dados.iconeSrc) {
        modalIcone.innerHTML = `<img src="${dados.iconeSrc}" alt="${dados.iconeAlt || ''}">`;
      } else {
        modalIcone.textContent = '✦';
      }
    }

    if (modalWhatsapp && dados.linkWhatsapp) {
      modalWhatsapp.href = dados.linkWhatsapp;
    }

    modalBackdrop.classList.add('aberto');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function fecharModalCurso() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('aberto');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Clique nos cards e nos links "Saiba mais ->"
  document.querySelectorAll('.curso-card').forEach((card) => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', (evento) => {
      const link = card.querySelector('.card-link');
      if (evento.target.closest('a')) {
        evento.preventDefault();
      }

      const titulo = card.querySelector('.card-body h3')?.textContent?.trim();
      const descricao = card.querySelector('.card-body p')?.textContent?.trim();
      const categoria = card.querySelector('.card-tag')?.textContent?.trim();
      const imgIcone = card.querySelector('.card-icon img');
      const iconeSrc = imgIcone?.getAttribute('src') || '';
      const iconeAlt = imgIcone?.getAttribute('alt') || '';
      const linkWhatsapp = link?.getAttribute('href') || 'https://wa.me/555134831802';
      const carga = card.dataset.carga || 'Noite • 80h';

      abrirModalCurso({
        titulo,
        descricao,
        categoria,
        iconeSrc,
        iconeAlt,
        linkWhatsapp,
        carga
      });
    });
  });

  if (btnFecharModal) {
    btnFecharModal.addEventListener('click', fecharModalCurso);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (evento) => {
      if (evento.target === modalBackdrop) {
        fecharModalCurso();
      }
    });
  }

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && modalBackdrop?.classList.contains('aberto')) {
      fecharModalCurso();
    }
  });

  // Filtro por área (Todos, Tecnologia, Cultura, Idiomas, Gastronomia, Educação, Esportes)
  const botoesFiltro = document.querySelectorAll('.filtro-btn');
  const cardsCursos = document.querySelectorAll('.curso-card');

  botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
      botoesFiltro.forEach((b) => b.classList.remove('ativo'));
      botao.classList.add('ativo');

      const filtro = normalizarTexto(botao.dataset.filtro);

      cardsCursos.forEach((card) => {
        const categoriaCard = normalizarTexto(card.querySelector('.card-tag')?.textContent);
        if (filtro === 'todos' || categoriaCard === filtro) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
// Controle do Menu Hambúrguer no Mobile
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.navbar .nav-list');

if (menuToggle && navList) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active'); // Faz as barrinhas animarem para X
    navList.classList.toggle('active');   // Abre e fecha o menu de links
  });

  // Fecha o menu e volta o X para hambúrguer ao clicar em qualquer link
  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navList.classList.remove('active');
    });
  });
}

// Faz seções, títulos e cards surgirem suavemente conforme o visitante rola a página
const elementosAnimados = document.querySelectorAll(
  'section h2, section p, .card, .curso-card, .card-conquistas, .carrossel-formatura'
);

const observadorScroll = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada, index) => {
    if (entrada.isIntersecting) {
      // Pequeno atraso em cascata quando vários cards aparecem juntos
      entrada.target.style.transitionDelay = `${(index % 3) * 0.08}s`;
      entrada.target.classList.add('visivel');
      observadorScroll.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

elementosAnimados.forEach((el) => {
  el.classList.add('revelar');
  observadorScroll.observe(el);
});

// --- CHECKLIST INTERATIVO DE DOCUMENTOS (EJA) ---
const checksEja = document.querySelectorAll('.eja-doc-check');
const contadorEja = document.getElementById('eja-progresso-contador');
const barraEja = document.getElementById('eja-barra-progresso');

if (checksEja.length && contadorEja && barraEja) {
  const totalDocs = checksEja.length;

  function atualizarChecklistEja() {
    let marcados = 0;

    checksEja.forEach((checkbox) => {
      const cardItem = checkbox.closest('.checklist-item');
      if (checkbox.checked) {
        marcados++;
        if (cardItem) cardItem.classList.add('marcado');
      } else {
        if (cardItem) cardItem.classList.remove('marcado');
      }
    });

    const porcentagem = (marcados / totalDocs) * 100;
    barraEja.style.width = `${porcentagem}%`;

    if (marcados === totalDocs) {
      contadorEja.textContent = `${marcados} de ${totalDocs} separados • Tudo pronto!`;
      barraEja.classList.add('completo');
    } else {
      contadorEja.textContent = `${marcados} de ${totalDocs} separados`;
      barraEja.classList.remove('completo');
    }
  }

  checksEja.forEach((checkbox) => {
    checkbox.addEventListener('change', atualizarChecklistEja);
  });
}

function tocarVideoDiretor(card) {
  const video = document.getElementById('video-diretor');
  if (!video || card.classList.contains('tocando')) return;

  card.classList.add('tocando');
  video.controls = true;
  video.play();
}
// --- CONTROLES DO MOSAICO DE CONQUISTAS (VOLTAR / PAUSAR / AVANÇAR) ---
let deslocamentoMosaico = 0;

function obterLarguraCicloMosaico(track) {
  const primeiroBloco = track.querySelector('.conquistas-mosaico');
  const estilos = window.getComputedStyle(track);
  const gap = parseFloat(estilos.gap || estilos.columnGap || 18);
  return primeiroBloco ? primeiroBloco.offsetWidth + gap : 1200;
}

function alternarMosaicoConquistas(botao) {
  const track = document.querySelector('#mosaico-conquistas .conquistas-track');
  if (!track || !botao) return;

  const estaPausado = track.classList.toggle('pausado-manual');
  const icone = botao.querySelector('.icone-controle');
  const texto = botao.querySelector('.texto-controle');

  botao.setAttribute('aria-pressed', estaPausado ? 'true' : 'false');

  if (estaPausado) {
    // Congela a posição exata onde a animação automática estava antes de pausar
    const matriz = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
    deslocamentoMosaico = Math.abs(matriz.m41) || deslocamentoMosaico;
    track.style.animation = 'none';
    track.style.transform = `translateX(-${deslocamentoMosaico}px)`;

    if (icone) icone.textContent = '▶';
    if (texto) texto.textContent = 'Retomar';
  } else {
    track.classList.remove('passo-suave');
    track.style.transform = '';
    track.style.animation = '';
    deslocamentoMosaico = 0;

    if (icone) icone.textContent = '❚❚';
    if (texto) texto.textContent = 'Pausar';
  }
}

function navegarMosaicoConquistas(direcao) {
  const track = document.querySelector('#mosaico-conquistas .conquistas-track');
  const btnPausar = document.getElementById('btn-toggle-conquistas');
  if (!track) return;

  // Se estiver rodando no automático, pausa primeiro para não brigar com a animação CSS
  if (!track.classList.contains('pausado-manual')) {
    const matriz = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
    deslocamentoMosaico = Math.abs(matriz.m41) || 0;
    track.classList.add('pausado-manual');
    track.style.animation = 'none';

    if (btnPausar) {
      btnPausar.setAttribute('aria-pressed', 'true');
      const icone = btnPausar.querySelector('.icone-controle');
      const texto = btnPausar.querySelector('.texto-controle');
      if (icone) icone.textContent = '▶';
      if (texto) texto.textContent = 'Retomar';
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

  track.classList.add('passo-suave');
  track.style.transform = `translateX(-${deslocamentoMosaico}px)`;
}