const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyUpiDdzT4phPQ3Gx33gYz59wZ9Bqxxnxu6jZur7IKZOCjSMwoDxsQjhtzSfXoGGR3R/exec";

const form = document.getElementById("lead-form");
const submitButton = document.getElementById("submit-button");
const formStatus = document.getElementById("form-status");
const successCard = document.getElementById("success-card");

function getUtm(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name) || "";
}

function getValue(formData, key) {
  return String(formData.get(key) || "").trim();
}

function buildObservacoes(formData) {
  const extras = [
    ["instagram", getValue(formData, "instagram")],
    ["funcionarios", getValue(formData, "funcionarios")],
    ["instagram_empresa", getValue(formData, "empresaInstagram")],
    ["site", getValue(formData, "site")],
    ["networking", getValue(formData, "networking")],
    ["planejamento", getValue(formData, "planejamento")],
    ["implementar_planejamento", getValue(formData, "implementar")],
    ["dificuldades", getValue(formData, "dificuldades")],
    ["mentor", getValue(formData, "mentor")],
    ["maior_dor", getValue(formData, "dor")],
    ["grupo_whatsapp", getValue(formData, "grupoWhats")],
    ["segue_instagram_b4t", getValue(formData, "segueIg")],
  ].filter(([, value]) => value);

  return extras.map(([label, value]) => `${label}: ${value}`).join(" | ");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitButton.disabled = true;
  submitButton.textContent = "Enviando...";
  formStatus.classList.remove("error");
  formStatus.textContent = "Enviando sua inscricao...";

  const formData = new FormData(form);
  const payload = {
    data_inscricao: new Date().toISOString(),
    nome: getValue(formData, "nome"),
    email: getValue(formData, "email"),
    telefone: getValue(formData, "whatsapp"),
    empresa: getValue(formData, "empresa"),
    cargo: getValue(formData, "profissao"),
    cidade: getValue(formData, "cidade"),
    estado: "",
    origem: "github-pages",
    utm_source: getUtm("utm_source"),
    utm_medium: getUtm("utm_medium"),
    utm_campaign: getUtm("utm_campaign"),
    utm_content: getUtm("utm_content"),
    utm_term: getUtm("utm_term"),
    ip: "",
    consentimento_lgpd: "true",
    observacoes: buildObservacoes(formData),
  };

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=UTF-8",
      },
      body: JSON.stringify(payload),
    });

    form.reset();
    form.classList.add("hidden");
    successCard.classList.remove("hidden");
    formStatus.textContent = "";
    successCard.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    console.error(error);
    formStatus.classList.add("error");
    formStatus.textContent =
      "Nao foi possivel concluir agora. Tente novamente em instantes.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Finalizar inscricao";
  }
});
