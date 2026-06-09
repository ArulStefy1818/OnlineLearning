document.addEventListener("DOMContentLoaded", () => {

    const email = localStorage.getItem("userEmail");

    if(email){
        document.getElementById("userEmail").textContent = email;
    }else{
        document.getElementById("userEmail").textContent = "student@gmail.com";
    }

});

// ================= CERTIFICATE BUTTON ACTIONS =================

// VIEW BUTTON
document.querySelectorAll(".cert-btn:not(.download):not(.disabled)").forEach(btn => {
    btn.addEventListener("click", function () {
        const card = this.closest(".certificate-card");
        const title = card.querySelector("h4").innerText;

        // Simple preview popup
        const popup = document.createElement("div");
        popup.classList.add("cert-popup");

        popup.innerHTML = `
            <div class="cert-popup-content">
                <h2>${title}</h2>
                <p>🎓 This is your certificate preview</p>
                <button id="closePopup">Close</button>
            </div>
        `;

        document.body.appendChild(popup);

        document.getElementById("closePopup").addEventListener("click", () => {
            popup.remove();
        });
    });
});


// DOWNLOAD BUTTON
// ================= SIMPLE CERTIFICATE DOWNLOAD =================

document.querySelectorAll(".cert-btn.download").forEach(btn => {
    btn.addEventListener("click", function () {

        const card = this.closest(".certificate-card");
        const title = card.querySelector("h4").innerText;

        const content = `
Certificate of Completion

Course: ${title}
Status: Completed

Congratulations on your achievement!
        `;

        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = title.replace(/\s+/g, "_") + "_certificate.txt";

        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
});