

const sounds = ["applause","boo","gasp","tada","victory","wrong"];

const buttonsDiv = document.getElementById("buttons");

let audios = {};

sounds.forEach(sound => {

    const btn = document.createElement("button");
    btn.innerText = sound;
    btn.classList.add("btn");

    const audio = new Audio(`sounds/${sound}.mp3`);
    audios[sound] = audio;

    btn.addEventListener("click", () => {

        stopSounds();
        audio.play();

    });

    buttonsDiv.appendChild(btn);
});

const stopBtn = document.createElement("button");
stopBtn.innerText = "Stop";
stopBtn.classList.add("stop");

stopBtn.addEventListener("click", stopSounds);

buttonsDiv.appendChild(stopBtn);


function stopSounds(){
    sounds.forEach(sound=>{
        audios[sound].pause();
        audios[sound].currentTime = 0;
    });
}