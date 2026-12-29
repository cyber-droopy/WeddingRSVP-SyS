// Paste the "Web app" URL from Apps Script (Deploy > Manage deployments). It ends in /exec
const ENDPOINT = "https://script.google.com/macros/s/AKfycbyfRt4aJEHcbjSl_ZoYuD65F9piOquDRZ_FOHJgNH1SQ21P_B0ySqn6kiqnJiKIMysSeA/exec";

const form = document.querySelector(".form");
const sendButton = document.getElementById("stuur");
const statusBox = document.getElementById("form-status");

function showStatus(text, isError) {
    statusBox.textContent = text;
    statusBox.classList.toggle("error", Boolean(isError));
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    showStatus("");

    const data = new FormData(form);
    if (!data.get("email").trim() && !data.get("phone").trim()) {
        showStatus("Verskaf asseblief ten minste 'n e-pos of selfoonnommer.", true);
        return;
    }

    sendButton.disabled = true;
    sendButton.textContent = "STUUR...";

    try {
        const response = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams(data) });
        const result = await response.json();
        if (!result.ok) throw new Error(result.error || "Kon nie stuur nie.");

        const coming = data.get("attendance") === "ja";
        form.innerHTML = `<p class="thanks">${coming
            ? "Baie dankie! Ons kan nie wag om saam met jou te vier nie."
            : "Baie dankie dat jy ons laat weet het. Ons sal jou mis!"}</p>`;
    } catch (error) {
        showStatus(error.message === "Failed to fetch"
            ? "Kon nie koppel nie. Probeer asseblief weer, of stuur vir ons 'n WhatsApp."
            : error.message, true);
        sendButton.disabled = false;
        sendButton.textContent = "STUUR";
    }
});