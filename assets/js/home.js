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

  fetch("https://repo-stars.vercel.app/api/stars?repo=a104437ana/sakura-garden")
    .then(r => r.json())
    .then(data => {
      if (typeof data.stars === "number") {
        document.getElementById("sakura-stars").textContent = data.stars;
      }
    })
    .catch(() => {});

  const meuForm = document.getElementById("meuForm");
  meuForm.addEventListener("submit", function(event) {
    event.preventDefault();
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
          formStatus.textContent = currentLang === "pt"
            ? "✅ Mensagem enviada com sucesso!"
            : "✅ Message sent successfully!";
          formStatus.className = "form-status form-status--success";
          form.reset();
        } else {
          formStatus.textContent = currentLang === "pt"
            ? "⚠️ Ocorreu um problema. Por favor, tente outro método de contacto."
            : "⚠️ Something went wrong. Please try another contact method.";
          formStatus.className = "form-status form-status--error";
        }
        formStatus.style.visibility = "visible";
      })
      .catch(() => {
        spinner.style.display = "none";
        submitBtn.disabled = false;
        formStatus.textContent = currentLang === "pt"
          ? "❌ Erro de rede. Por favor, tente novamente mais tarde."
          : "❌ Network error. Please try again later.";
        formStatus.className = "form-status form-status--error";
        formStatus.style.visibility = "visible";
      });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  function updateClipOrigins() {
    document.querySelectorAll('.polaroid-clip').forEach(clip => {
      const flipper = clip.closest('.polaroid-wrap').querySelector('.polaroid-flipper');
      const clipRect = clip.getBoundingClientRect();
      const flipperRect = flipper.getBoundingClientRect();
      const originX = (flipperRect.left + flipperRect.width / 2) - clipRect.left;
      const originY = (flipperRect.top + flipperRect.height / 2) - clipRect.top;
      clip.style.transformOrigin = `${originX}px ${originY}px`;
    });
  }

  document.querySelectorAll('.polaroid-clip').forEach(clip => {
    clip.addEventListener('click', () => {
      clip.closest('.polaroid-wrap').classList.toggle('is-flipped');
    });
  });

  window.addEventListener('resize', updateClipOrigins);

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
        updateClipOrigins();
      });
    });
  });
});
