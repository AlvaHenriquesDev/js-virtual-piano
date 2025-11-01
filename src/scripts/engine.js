const pianoKeys = document.querySelectorAll(".piano-keys .key");
const volumeSlider = document.querySelector(".volume-slider input");
const keysCheck = document.querySelector(".keys-check input");


let mapedKeys = [];
let audio = new Audio();

pianoKeys.forEach((key) => {
    key.addEventListener("click", () => playTune(key.dataset.key))
    mapedKeys.push(key.dataset.key)
})

const playTune = (key) => {
    audio.src = `./src/tunes/${key}.wav`
    audio.play()

    const clickedKey = document.querySelector(`.piano-keys .key[data-key="${key}"]`);
    clickedKey.classList.add("active");
    setTimeout(() => {
        clickedKey.classList.remove("active");
    }, 150);
}

document.addEventListener("keydown", (e) => {
    if (mapedKeys.includes(e.key)) {
        playTune(e.key)
    }
})

const handleVolume = (e) => {
    audio.volume = e.target.value
}
volumeSlider.addEventListener("input", handleVolume)

const showhideKeys = () => {
    pianoKeys.forEach(key => key.classList.toggle("hide"))
}
keysCheck.addEventListener("click", showhideKeys)

