const contactForm = document.forms.namedItem("contato-avalkor");
const submitButton = contactForm.querySelector('button[type="submit"]');
const formStatus = contactForm.querySelector('[role="status"]');
const messageFields = contactForm.querySelectorAll("#nome, #email, #mensagem");

function showStatus(state, message) {
  formStatus.dataset.state = state;
  formStatus.textContent = message;
}

function setSending(isSending) {
  submitButton.disabled = isSending;
  messageFields.forEach((field) => { field.readOnly = isSending; });
}

async function postContact(message) {
  const response = await fetch("/", {
    method: "POST",
    body: message,
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Envio recusado");
}

async function sendContact(message) {
  try {
    await postContact(message);
    contactForm.reset();
    showStatus("success", "Mensagem enviada. Obrigado pelo contato!");
  } catch {
    showStatus("error", "Não foi possível enviar a mensagem. Tente novamente.");
  } finally {
    setSending(false);
  }
}

function handleSubmit(event) {
  event.preventDefault();
  if (submitButton.disabled) return;
  const message = new URLSearchParams(new FormData(contactForm));
  setSending(true);
  showStatus("pending", "Enviando sua mensagem…");
  void sendContact(message);
}

if (window.location.protocol !== "file:") {
  contactForm.addEventListener("submit", handleSubmit);
} else {
  submitButton.disabled = true;
}
