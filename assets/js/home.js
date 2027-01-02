function calculateAge(birthDateStr) {
  const birthDate = new Date(birthDateStr);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) {
    age--;
  }
  return age;
}

function copiarTexto(imgElement, texto) {
  navigator.clipboard.writeText(texto).then(() => {
    const originalSrc = "assets/icons/Copy.png";
    const checkSrc = "assets/icons/Check.png";
    if (imgElement.dataset.timeoutId) {
      clearTimeout(imgElement.dataset.timeoutId);
    }
    imgElement.src = checkSrc;
    const timeoutId = setTimeout(() => {
      imgElement.src = originalSrc;
      imgElement.dataset.timeoutId = "";
    }, 2000);
    imgElement.dataset.timeoutId = timeoutId;
  }).catch(err => {
    console.error("Error copying text: ", err);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("years").textContent = calculateAge("2004-01-05");

  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  });

  const mascot = document.getElementById("mascot-trigger");
  const mascotBubble = document.getElementById("mascot-bubble");
  if (mascot && mascotBubble) {
    const mascotIntro = { en: "Hi, I'm Bob!", pt: "Olá, eu sou o Bob!" };
    const mascotOnce = {
      en: ["I'm not an LLM, but I do hallucinate sometimes.", "Technically, I'm an octopus.", "I live at the end of Ana's site, as you can see.", "Even Ana isn't sure why I'm here.", "I like to think I have a purpose.", "I just haven't found it yet.", "Maybe this site needed a bit of life.", "Maybe that's my purpose.", "Okay, enough about me."],
      pt: ["Não sou um LLM, mas às vezes também alucino.", "Tecnicamente, sou um polvo.", "Eu vivo no fim do site da Ana, como podes ver.", "Nem a Ana tem a certeza porque estou aqui.", "Gosto de pensar que tenho um propósito.", "Só ainda não o encontrei.", "Talvez este site precisasse de um pouco de vida.", "Se calhar é esse o meu propósito.", "Ok, chega de falar de mim."]
    };
    const mascotFinal = { en: "Have a nice day!", pt: "Tem um bom dia!" };
    const onceQueue = mascotOnce.en.map((_, i) => i);
    let hasIntroduced = false;
    let currentShown = null;

    const renderShown = () => {
      if (!currentShown) return;
      if (currentShown.type === "intro") {
        mascotBubble.innerHTML = mascotIntro[currentLang] || mascotIntro.en;
      } else if (currentShown.type === "once") {
        const list = mascotOnce[currentLang] || mascotOnce.en;
        mascotBubble.innerHTML = list[currentShown.index];
      } else {
        mascotBubble.innerHTML = mascotFinal[currentLang] || mascotFinal.en;
      }
      mascotBubble.style.top = "";
      mascotBubble.style.bottom = "";
      mascotBubble.style.maxWidth = "";
      const lastContactEl = [...document.querySelectorAll("#contact p, #contact a")].pop();
      if (lastContactEl) {
        const br = mascotBubble.getBoundingClientRect();
        const lr = lastContactEl.getBoundingClientRect();
        const overlaps = !(br.right <= lr.left || br.left >= lr.right || br.bottom <= lr.top || br.top >= lr.bottom);
        if (overlaps) {
          mascotBubble.style.maxWidth = "280px";
          const mascotRect = mascot.getBoundingClientRect();
          mascotBubble.style.bottom = "auto";
          mascotBubble.style.top = (lr.bottom + 12 - mascotRect.top) + "px";
        }
      }
    };

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (mascotBubble.classList.contains("visible")) {
          renderShown();
        }
      });
    });

    let isDone = false;

    mascot.addEventListener("click", () => {
      if (isDone) return;

      if (!hasIntroduced) {
        currentShown = { type: "intro" };
        hasIntroduced = true;
      } else if (onceQueue.length > 0) {
        currentShown = { type: "once", index: onceQueue.shift() };
      } else {
        currentShown = { type: "final" };
      }
      renderShown();
      mascotBubble.classList.add("visible");

      if (currentShown.type === "final") {
        isDone = true;
        mascot.classList.add("done");
        setTimeout(() => {
          mascotBubble.classList.remove("visible");
          mascot.classList.add("walking");
        }, 3000);
      }
    });
  }

  fetch("https://repo-stars.vercel.app/api/stars?repo=a104437ana/sakura-garden")
    .then(r => r.json())
    .then(data => {
      if (typeof data.stars === "number") {
        document.getElementById("sakura-stars").textContent = data.stars;
      }
    })
    .catch(() => {});

  const formStatusMessages = {
    success: { en: "✅ Message sent successfully!", pt: "✅ Mensagem enviada com sucesso!" },
    error: { en: "⚠️ Something went wrong. Please try another contact method.", pt: "⚠️ Ocorreu um problema. Por favor, tente outro método de contacto." },
    network: { en: "❌ Network error. Please try again later.", pt: "❌ Erro de rede. Por favor, tente novamente mais tarde." }
  };
  let formStatusKind = null;
  const renderFormStatus = () => {
    if (!formStatusKind) return;
    const formStatus = document.getElementById("form-status");
    formStatus.textContent = formStatusMessages[formStatusKind][currentLang] || formStatusMessages[formStatusKind].en;
  };
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const formStatus = document.getElementById("form-status");
      if (formStatus.style.visibility === "visible") {
        renderFormStatus();
      }
    });
  });

  const meuForm = document.getElementById("meuForm");
  meuForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formStatusKind = null;
    document.getElementById("form-status").style.visibility = "hidden";
    let valido = true;

    const nome = document.getElementById("nome");
    const erroNome = document.getElementById("erro-nome");
    if (!nome.value.trim()) {
      erroNome.style.display = "inline";
      valido = false;
    } else {
      erroNome.style.display = "none";
    }

    const email = document.getElementById("email");
    const erroEmail = document.getElementById("erro-email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!email.value.trim()) {
      erroEmail.style.display = "inline";
      valido = false;
    } else if (!emailRegex.test(email.value.trim())) {
      erroEmail.style.display = "inline";
      valido = false;
    } else {
      erroEmail.style.display = "none";
    }

    const mensagem = document.getElementById("mensagem");
    const erroMensagem = document.getElementById("erro-mensagem");
    if (!mensagem.value.trim()) {
      erroMensagem.style.display = "inline";
      valido = false;
    } else {
      erroMensagem.style.display = "none";
    }

    if (!valido) {
      return;
    }

    const submitBtn = document.getElementById("submit-btn");
    const spinner = document.getElementById("form-spinner");
    const formStatus = document.getElementById("form-status");
    const form = event.target;
    const formData = new FormData(form);

    submitBtn.disabled = true;
    spinner.style.display = "inline-block";
    formStatus.style.visibility = "hidden";

    fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { Accept: "application/json" }
    })
      .then(response => {
        spinner.style.display = "none";
        submitBtn.disabled = false;
        if (response.ok) {
          formStatusKind = "success";
          formStatus.className = "form-status form-status--success";
          form.reset();
        } else {
          formStatusKind = "error";
          formStatus.className = "form-status form-status--error";
        }
        renderFormStatus();
        formStatus.style.visibility = "visible";
      })
      .catch(() => {
        spinner.style.display = "none";
        submitBtn.disabled = false;
        formStatusKind = "network";
        formStatus.className = "form-status form-status--error";
        renderFormStatus();
        formStatus.style.visibility = "visible";
      });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const imagens = Array.from(document.querySelectorAll("img.important"));
  const promessas = imagens.map(img => {
    if (img.complete && img.naturalHeight !== 0) return Promise.resolve();
    return new Promise(resolve => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  });

  Promise.all(promessas).then(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = 0;
        setTimeout(() => (loader.style.display = "none"), 600);
      });
    });
  });
});
