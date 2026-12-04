const form = document.querySelector("#contact-form");
const endpoint = document.querySelector("main").dataset.contactEndpoint;

if (form && endpoint) {
  const button = form.querySelector("button");
  const status = document.querySelector("#contact-status");

  form.action = endpoint;
  button.disabled = false;
  status.textContent = "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = "Sending…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Submission failed");

      form.reset();
      status.textContent = "Thanks for your message.";
    } catch {
      status.textContent = "Your message couldn’t be sent. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
}
