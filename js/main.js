
document.querySelectorAll(".channel-card").forEach(card => {
    card.addEventListener("click", () => {
        loadChannel(card.dataset.channel);
    });
});

document.getElementById("reconnect-button")
    .addEventListener("click", reconnectChannel);

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("pt-BR", {
            hour12: false
        });
}

updateClock();
setInterval(updateClock, 1000);
