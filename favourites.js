
document.addEventListener("DOMContentLoaded", function () {

    if (!document.body.classList.contains("favourites-page")) {

        return;

    }


    /* =====================================
       01. MUSIC PLAYLIST
    ===================================== */

    const tracks = [

    {
        title: "One More Night",
        artist: "BTS — ARIRANG",
        audio: "one more night.mp3.mp3",
        cover: "arirang album cover.jpg"
    },

    {
        title: "Please",
        artist: "BTS — ARIRANG",
        audio: "please.mp3",
        cover: "arirang album cover.jpg"
    },

    {
        title: "Swim",
        artist: "BTS — ARIRANG",
        audio: "swim.mp3",
        cover: "arirang album cover.jpg"
    },

    {
        title: "Body to Body",
        artist: "BTS — ARIRANG",
        audio: "body to body.mp3",
        cover: "arirang album cover.jpg"
    }

];


    /* =====================================
       02. GET HTML ELEMENTS
    ===================================== */

    const audio = document.getElementById("fav-audio");

    const record = document.getElementById("fav-record");

    const turntable = document.getElementById("fav-turntable");

    const cover = document.getElementById("fav-cover");

    const trackTitle = document.getElementById("fav-track");

    const trackArtist = document.getElementById("fav-artist");

    const playButton = document.getElementById("fav-play");

    const previousButton = document.getElementById("fav-prev");

    const nextButton = document.getElementById("fav-next");

    const progress = document.getElementById("fav-progress");

    const currentTime = document.getElementById("fav-current");

    const durationTime = document.getElementById("fav-duration");

    const volume = document.getElementById("fav-volume");

    const status = document.getElementById("fav-status");

    const playlistButtons = document.querySelectorAll(".fav-song");

    const backToTop = document.getElementById("fav-up");

    const footerTop = document.getElementById("fav-footer-top");


    /* =====================================
       03. INITIAL SETTINGS
    ===================================== */

    let currentTrack = 0;

    let playRequest = 0;

    audio.volume = 0.5;

    volume.value = 0.5;


    /* =====================================
       04. FORMAT SONG DURATION
    ===================================== */

    function formatTime(seconds) {

        if (!Number.isFinite(seconds)) {

            return "0:00";

        }

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds = Math.floor(seconds % 60);

        return minutes + ":" +
            String(remainingSeconds).padStart(2, "0");

    }


    /* =====================================
       05. UPDATE PLAYLIST HIGHLIGHT
    ===================================== */

    function updatePlaylist() {

        playlistButtons.forEach(function (button, index) {

            const icon = button.querySelector(".fav-song-icon");

            const selected = index === currentTrack;

            button.classList.toggle("active", selected);

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

            if (icon) {

                icon.textContent = selected ? "♫" : "▶";

            }

        });

    }


    /* =====================================
       06. LOAD SELECTED SONG
    ===================================== */

    function loadTrack(index, autoPlay = false) {

        playRequest++;

        audio.pause();

        currentTrack = (index + tracks.length) % tracks.length;

        const track = tracks[currentTrack];

        audio.src = track.audio;

        trackTitle.textContent = track.title;

        trackArtist.textContent = track.artist;

        if (cover && cover.getAttribute("src") !== track.cover) {

            cover.src = track.cover;

        }

        progress.value = 0;

        currentTime.textContent = "0:00";

        durationTime.textContent = "0:00";

        status.textContent = "Ready to play.";

        updatePlaylist();

        audio.load();

        if (autoPlay) {

            playTrack();

        }

    }


    /* =====================================
       07. PLAY SONG
    ===================================== */

    async function playTrack() {

        const request = ++playRequest;

        try {

            await audio.play();

        } catch (error) {

            if (request !== playRequest) {

                return;

            }

            if (error.name === "AbortError") {

                return;

            }

            updatePausedState();

            status.textContent =
                "Unable to play. Please check " +
                tracks[currentTrack].audio;

            console.error("Audio playback error:", error);

        }

    }


    /* =====================================
       08. PAUSE SONG
    ===================================== */

    function pauseTrack() {

        playRequest++;

        audio.pause();

    }


    /* =====================================
       09. UPDATE PLAYING STATE
    ===================================== */

    function updatePlayingState() {

        record.classList.add("playing");

        turntable.classList.add("is-playing");

        playButton.textContent = "❚❚";

        playButton.setAttribute("aria-label", "Pause");

        playButton.title = "Pause";

        status.textContent = "Now playing ♫";

    }


    /* =====================================
       10. UPDATE PAUSED STATE
    ===================================== */

    function updatePausedState() {

        record.classList.remove("playing");

        turntable.classList.remove("is-playing");

        playButton.textContent = "▶";

        playButton.setAttribute("aria-label", "Play");

        playButton.title = "Play";

    }


    /* =====================================
       11. PLAY AND PAUSE BUTTON
    ===================================== */

    playButton.addEventListener("click", function () {

        if (audio.paused) {

            playTrack();

        } else {

            pauseTrack();

        }

    });


    /* =====================================
       12. PREVIOUS SONG
    ===================================== */

    previousButton.addEventListener("click", function () {

        loadTrack(currentTrack - 1, true);

    });


    /* =====================================
       13. NEXT SONG
    ===================================== */

    nextButton.addEventListener("click", function () {

        loadTrack(currentTrack + 1, true);

    });


    /* =====================================
       14. CLICKABLE PLAYLIST
    ===================================== */

    playlistButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedTrack = Number(button.dataset.track);

            if (selectedTrack === currentTrack) {

                if (audio.paused) {

                    playTrack();

                } else {

                    pauseTrack();

                }

            } else {

                loadTrack(selectedTrack, true);

            }

        });

    });


    /* =====================================
       15. SONG DURATION
    ===================================== */

    audio.addEventListener("loadedmetadata", function () {

        durationTime.textContent = formatTime(audio.duration);

    });

    audio.addEventListener("durationchange", function () {

        durationTime.textContent = formatTime(audio.duration);

    });


    /* =====================================
       16. UPDATE PROGRESS BAR
    ===================================== */

    audio.addEventListener("timeupdate", function () {

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            const percentage =
                (audio.currentTime / audio.duration) * 100;

            progress.value = percentage;

        }

        currentTime.textContent = formatTime(audio.currentTime);

    });


    /* =====================================
       17. SEEK SONG
    ===================================== */

    progress.addEventListener("input", function () {

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            audio.currentTime =
                (Number(progress.value) / 100) * audio.duration;

            currentTime.textContent = formatTime(audio.currentTime);

        }

    });


    /* =====================================
       18. VOLUME CONTROL
    ===================================== */

    volume.addEventListener("input", function () {

        audio.volume = Number(volume.value);

    });


    /* =====================================
       19. AUDIO PLAYING EVENT
    ===================================== */

    audio.addEventListener("playing", function () {

        updatePlayingState();

    });


    /* =====================================
       20. AUDIO PAUSE EVENT
    ===================================== */

    audio.addEventListener("pause", function () {

        updatePausedState();

        if (!audio.ended) {

            status.textContent = "Music paused.";

        }

    });


    /* =====================================
       21. AUDIO BUFFERING
    ===================================== */

    audio.addEventListener("waiting", function () {

        record.classList.remove("playing");

        status.textContent = "Loading audio...";

    });


    /* =====================================
       22. AUTOMATIC NEXT SONG
    ===================================== */

    audio.addEventListener("ended", function () {

        loadTrack(currentTrack + 1, true);

    });


    /* =====================================
       23. AUDIO ERROR MESSAGE
    ===================================== */

    audio.addEventListener("error", function () {

        updatePausedState();

        status.textContent =
            "Audio unavailable. Check file: " +
            tracks[currentTrack].audio;

        console.error(
            "Unable to load audio:",
            tracks[currentTrack].audio
        );

    });


    /* =====================================
       24. MISSING IMAGE PLACEHOLDERS
    ===================================== */

    const images = document.querySelectorAll(
        ".fav-record-label img, .fav-poster img, .fav-life-card img"
    );

    images.forEach(function (image) {

        function showPlaceholder() {

            if (image.hidden) {

                return;

            }

            image.hidden = true;

            image.style.display = "none";

            const placeholder = document.createElement("div");

            placeholder.className = "fav-image-placeholder";

            if (image.id === "fav-cover") {

                placeholder.textContent = "ARIRANG — BTS";

            } else {

                placeholder.textContent = "Insert image here";

            }

            image.parentElement.insertBefore(
                placeholder,
                image.nextSibling
            );

        }

        image.addEventListener("error", showPlaceholder);

        if (image.complete && image.naturalWidth === 0) {

            showPlaceholder();

        }

    });


    /* =====================================
       25. BACK TO TOP
    ===================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function scrollToTop() {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

    }

    function updateBackToTop() {

        if (backToTop) {

            backToTop.hidden = window.scrollY < 300;

        }

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    if (backToTop) {

        backToTop.addEventListener("click", scrollToTop);

    }

    if (footerTop) {

        footerTop.addEventListener("click", function (event) {

            event.preventDefault();

            scrollToTop();

        });

    }

    updateBackToTop();


    /* =====================================
       26. STOP MUSIC WHEN LEAVING PAGE
    ===================================== */

    window.addEventListener("pagehide", function () {

        audio.pause();

    });


    /* =====================================
       27. INITIALISE MUSIC PLAYER
    ===================================== */

    loadTrack(0, false);

    updatePausedState();

    console.log("My Universe Favourites is ready ✧");

});
