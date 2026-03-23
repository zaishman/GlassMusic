
console.log("SCRIPT STARTED");

document.addEventListener("DOMContentLoaded", () => {
const closeButton = document.getElementById("close");
const minimizeButton = document.getElementById("minimize");

closeButton.addEventListener('click', () => {
    window.electronAPI.closeApp();
});

minimizeButton.addEventListener('click', () => {
    window.electronAPI.minimizeApp();
});



/*AUDIO ASPECT*/


const audio = document.getElementById("audio");
audio.volume = 1;
audio.muted = false;
audio.addEventListener("canplay", () => {
    console.log("Audio CAN play — format is supported");
});

audio.addEventListener("canplaythrough", () => {
    console.log("Audio can play through");
});

const songNameDisplay = document.getElementById("songName");
const playPauseButton = document.getElementById("play");
const fileInput = document.getElementById("fileInput");
const progressBar = document.getElementById("progressBar");
const coverImage = document.getElementById("coverImage");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

console.log("fileInput:", fileInput);

let playlist = [];
let currentSongIndex = 0;
let isPlaying = false;



fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if(!file) return;

    const url = URL.createObjectURL(file);

    const newSong= {
        name: file.name,
        url: url,
        cover: null
    };

    jsmediatags.read(file, {
        onSuccess: function(tag) {
            const picture = tag.tags.picture;
            if (picture) {
                const byteArray = new Uint8Array(picture.data);
                const blob = new Blob([byteArray], { type: picture.format });
                const imageUrl = URL.createObjectURL(blob);
                newSong.cover = imageUrl;
            }
            addSong(newSong);
        },
        onError: function(error) {
            console.log("Metadata error:", error);
            addSong(newSong);
        }
    });
});

function addSong(song) {
    playlist.push(song);

    if (playlist.length === 1) {
        loadSong(0);
    }
    }


function loadSong(index) {
    if(playlist.length==0) return;

    currentSongIndex = index;
    const song= playlist[currentSongIndex];

    console.log("Loading song:", song.name);
    console.log("Song URL:", song.url);
    console.log("Audio element:", audio);
    console.log("Audio readyState before src set:", audio.readyState);

    audio.src = song.url;
    console.log("Audio src after set:", audio.src);
    console.log("Audio readyState after src set:", audio.readyState);

audio.play().then(() => {
    isPlaying = true;
        console.log("Playback started successfully");
        console.log("Audio duration:", audio.duration);
        console.log("Audio volume:", audio.volume);
        console.log("Audio muted:", audio.muted);

}).catch(err => console.error(err));

    songNameDisplay.textContent = song.name;

    if(song.cover) {
        coverImage.src = song.cover;
    } else {
        coverImage.src = "1.png";
    }
}


audio.addEventListener("ended", () => {
    let nextIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(nextIndex);
});

playPauseButton.addEventListener("click", () => {
    if(!audio.src) {
        console.log("No audio loaded");
        return;
    }
    
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play().then(() => {
            isPlaying = true;
        }).catch(err => console.error(err));
    }
});


/*NEXT AND PREVIOUS BUTTONS*/


nextButton.addEventListener("click", () => {
    let nextIndex = (currentSongIndex +1) % playlist.length;
    loadSong(nextIndex);
});

prevButton.addEventListener("click", () => {
    let prevIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    loadSong(prevIndex);
});

let isRepeating = false;
const repeatButton = document.getElementById("repeat");

repeatButton.addEventListener("click", () => {
    isRepeating = !isRepeating;
    repeatButton.classList.toggle("active", isRepeating);
    audio.loop= isRepeating;
});

audio.addEventListener("play", () => {
    console.log("PLAYING");
});

audio.addEventListener("error", (e) => {
    console.error("AUDIO ERROR:", e);
});

});

/*PROGRESS BAR*/


document.addEventListener("DOMContentLoaded", () => { 
const audioElement = document.querySelector("audio");
const progressBar= document.getElementById("progressBar");

audio.addEventListener("timeupdate", () => {
 const currentTime= audio.currentTime;
 const duration= audio.duration;

if(duration) {
    const percentage = (currentTime/audio.duration) * 100;
    progressBar.style.width = percentage + "%";
}

    document.getElementById("currentTime").textContent = formatTime(currentTime);
    document.getElementById("duration").textContent = formatTime(duration);

    function formatTime(seconds) {
        const m= Math.floor(seconds/60);
        const s= Math.floor(seconds%60);   
        return m + ":" + s.toString().padStart(2, "0");
    }

});

});

