(() => {
  const STORAGE_KEY = "rian-portfolio-theme";
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Tema claro / escuro
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY, next);
  });

  /* ------------------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  const closeMenu = () => {
    navMenu?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ------------------------------------------------------------------------
     Filtro de projetos
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(/\s+/);
        const show = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Modal de detalhes técnicos
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    "api-seguranca": {
      badge: "Destaque · Back-end & Segurança",
      title: "API de Segurança — C# + Rust",
      summary:
        "API de cadastro e autenticação desenvolvida em ASP.NET Core (.NET 10) com SQLite e JWT de 15 minutos, delegando hash e verificação de senhas com Argon2id para uma biblioteca nativa em Rust via P/Invoke.",
      points: [
        "Endpoints: GET /health, POST /auth/register, POST /auth/login e GET /me (Bearer token).",
        "Validação de senhas (12 a 128 bytes UTF-8, sem caractere nulo) e normalização de e-mail.",
        "Consultas parametrizadas no SQLite e hash fictício para login de usuário inexistente.",
        "Rate limiting de 10 requisições/min por IP, até 8 requisições simultâneas e corpo máximo de 4 KiB.",
        "Guia de implantação com Docker, Caddy (HTTPS automático), banco persistente e backup.",
      ],
      codeLabel: "Executar e testar",
      code: `export Jwt__Key="$(openssl rand -base64 48)"
bash scripts/run.sh

# Testes Rust e build .NET
cargo test --locked --manifest-path native/security-core/Cargo.toml
dotnet build api/SecurityApi.csproj`,
      tags: ["C# / .NET 10", "Rust", "P/Invoke", "Argon2id", "SQLite", "JWT", "Docker"],
      repo: "https://github.com/rianolivera1738com-cmd/api-de-seguranca",
    },
    "api-https": {
      badge: "Java 21 · Zero dependências",
      title: "API HTTPS — Análise de URLs & AES-256-GCM",
      summary:
        "Servidor HTTPS em Java puro (apenas bibliotecas do JDK 21) para análise heurística de URLs suspeitas e criptografia/descriptografia autenticada com AES-256-GCM.",
      points: [
        "TLS 1.2 e TLS 1.3 com keystore PKCS12 e opção de SAN para testes na rede local.",
        "Autenticação via Bearer token (exceto GET /health) e limite de 16 KiB por requisição.",
        "POST /analyze devolve score, classificação de risco e motivos heurísticos.",
        "POST /encrypt gera nonce aleatório por chamada e retorna nonce + ciphertext + tag em Base64.",
        "POST /decrypt detecta qualquer adulteração no texto cifrado ou uso de chave incorreta.",
      ],
      codeLabel: "Exemplo de chamada",
      code: `javac -d bin src/*.java
java -cp bin App

curl --cacert certs/api-local.crt https://localhost:8080/analyze \\
  -H "Authorization: Bearer $API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://exemplo.com"}'`,
      tags: ["Java 21", "TLS 1.2/1.3", "AES-256-GCM", "PKCS12", "HTTPS"],
      repo: "https://github.com/rianolivera1738com-cmd/api-https-analise-urls-e-criptografia-aes",
    },
    "diagnostico-rede": {
      badge: "Linux · Suporte Técnico",
      title: "Diagnóstico de Rede no Linux (Bash)",
      summary:
        "Script voltado a suporte técnico e estudo de redes: lê o IPv4 local e gateway padrão, executa pings controlados e valida DNS com explicações claras em português.",
      points: [
        "Usa command -v para detectar utilitários sem quebrar etapas seguintes.",
        "Consulta IPv4 e rota padrão via iproute2 (ip -4).",
        "Executa ping com limites de tempo (-c 3 -W 2 -w 10) e explica bloqueios de ICMP.",
        "Faz fallback automático entre dig, nslookup e getent na verificação DNS.",
        "Roda sem sudo e não altera nenhuma configuração do sistema.",
      ],
      codeLabel: "Como executar no Linux",
      code: `bash -n diagnostico.sh   # verifica sintaxe
bash diagnostico.sh      # executa o diagnóstico IPv4 + DNS`,
      tags: ["Bash", "Linux", "iproute2", "DNS", "ICMP"],
      repo: "https://github.com/rianolivera1738com-cmd/diagnostico-rede-bash",
    },
    "packet-tracer": {
      badge: "Redes · Cisco Packet Tracer",
      title: "Rede de Escritório — Chamado TI #014",
      summary:
        "Simulação de rede para dois setores (Financeiro e Administrativo) usando um roteador Cisco 2911 e dois switches Cisco 2960, com registro completo de testes e diagnóstico de incidente.",
      image: "assets/topologia.png",
      imageAlt: "Topologia Cisco Packet Tracer com roteador 2911 e switches 2960",
      points: [
        "Financeiro: FIN-01 (192.168.10.10) e FIN-02 (192.168.10.20) via interface G0/0.",
        "Administrativo: ADM-01 (192.168.20.10) e ADM-02 (192.168.20.20) via interface G0/1.",
        "Incidente simulado: sem gateway, ADM-02 alcança ADM-01 (mesma sub-rede) mas falha ao pingar FIN-01 (0/2).",
        "Após restaurar o gateway 192.168.20.1, a conectividade entre setores voltou a 100%.",
      ],
      codeLabel: "Arquivos do laboratório",
      code: `Chamado_TI_014_Redes.pkt      # abrir no Cisco Packet Tracer
Chamado_TI_014_Relatorio.txt  # tabela IPv4, testes e incidente`,
      tags: ["Packet Tracer", "Cisco 2911", "Cisco 2960", "IPv4", "Troubleshooting"],
      repo: "https://github.com/rianolivera1738com-cmd/rede-escritorio-packet-tracer",
    },
    "avaliador-senha": {
      badge: "Java · Projeto Acadêmico",
      title: "Avaliador de Senhas em Java",
      summary:
        "Projeto acadêmico de ADS em Java que analisa senhas fictícias no terminal e aponta de forma objetiva quais critérios de segurança ainda faltam.",
      points: [
        "Verifica mínimo de 8 caracteres, presença de número, letra maiúscula e ausência de espaços.",
        "Exibe mensagens específicas para cada regra pendente em vez de apenas aprovar/reprovar.",
        "Pratica leitura com Scanner, manipulação de Strings e métodos com parâmetro e retorno.",
      ],
      codeLabel: "Compilar e executar",
      code: `javac -encoding UTF-8 -d out src/App.java
java -cp out App`,
      tags: ["Java", "CLI", "Lógica", "Segurança"],
      repo: "https://github.com/rianolivera1738com-cmd/AvaliadorDeSenha-Java",
    },
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalMediaWrap = document.getElementById("modal-media-wrap");
  const modalImage = document.getElementById("modal-image");
  const modalPoints = document.getElementById("modal-points");
  const modalCodeLabel = document.getElementById("modal-code-label");
  const modalCode = document.getElementById("modal-code");
  const modalTags = document.getElementById("modal-tags");
  const modalRepoLink = document.getElementById("modal-repo-link");

  let lastFocused = null;

  const openModal = (key) => {
    const data = PROJECTS[key];
    if (!data || !modal) return;

    lastFocused = document.activeElement;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    if (data.image) {
      modalImage.src = data.image;
      modalImage.alt = data.imageAlt || data.title;
      modalMediaWrap.hidden = false;
    } else {
      modalMediaWrap.hidden = true;
      modalImage.src = "";
    }

    modalPoints.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalCodeLabel.textContent = data.codeLabel;
    modalCode.textContent = data.code;

    modalTags.innerHTML = "";
    data.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      modalTags.appendChild(span);
    });

    modalRepoLink.href = data.repo;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  };

  document.querySelectorAll(".js-open-modal").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Copiar e-mail + Toast
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  const copyBtn = document.getElementById("copy-email-btn");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  };

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      showToast("E-mail copiado para a área de transferência!");
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast("E-mail copiado!");
    }
  });

  /* ------------------------------------------------------------------------
     Typing sutil no terminal do hero
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById("typed-cmd");
  const commands = [
    "git status",
    "bash diagnostico.sh",
    "dotnet build api/",
    "cargo test --locked",
    "javac -d out src/App.java",
  ];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typedEl && !prefersReduced) {
    let cmdIndex = 0;
    let charIndex = typedEl.textContent.length;
    let deleting = true;

    const tick = () => {
      const current = commands[cmdIndex];
      if (deleting) {
        charIndex--;
        typedEl.textContent = current.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          cmdIndex = (cmdIndex + 1) % commands.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 42);
      } else {
        const target = commands[cmdIndex];
        charIndex++;
        typedEl.textContent = target.slice(0, charIndex);
        if (charIndex >= target.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 75);
      }
    };

    setTimeout(tick, 1600);
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Ano atual no rodapé */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
