
const channels = {
    "001": {
        url: "",
        title: "Flower Television",
        description: "Independent visual broadcasting."
    },

    "002": {
        url: "",
        title: "Flower Ambient",
        description: "Ambient visuals and atmospheric programming."
    },

    "003": {
        url: "",
        title: "Flower Electronic",
        description: "Electronic music and visual programming."
    }
};

const video = document.getElementById("video-player");
const placeholder = document.getElementById("player-placeholder");

let hls = null;
let currentChannelId = null;

function loadChannel(id) {
    const channel = channels[id];

    if (!channel) return;

    currentChannelId = id;

    document.getElementById("current-channel").textContent = channel.title;
    document.getElementById("channel-description").textContent = channel.description;

    document.querySelectorAll(".channel-card").forEach(card => {
        card.classList.toggle("active", card.dataset.channel === id);
    });

    if (hls) {
        hls.destroy();
        hls = null;
    }

    video.pause();
    video.removeAttribute("src");
    video.load();

    if (!channel.url) {
        video.style.display = "none";
        placeholder.style.display = "block";
        placeholder.querySelector("p").textContent =
            "TRANSMISSION NOT CONFIGURED";
        return;
    }

    placeholder.style.display = "none";
    video.style.display = "block";

    if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(channel.url);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
        });

    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = channel.url;
        video.play().catch(() => {});

    } else {
        placeholder.style.display = "block";
        placeholder.querySelector("p").textContent =
            "HLS IS NOT SUPPORTED BY THIS BROWSER";
        video.style.display = "none";
    }
}

function reconnectChannel() {
    if (currentChannelId) {
        loadChannel(currentChannelId);
    }
}
