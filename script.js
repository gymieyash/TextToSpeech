let speeches  = [];

function loadSpeeches(){
    const saved = localStorage.getItem("speeches");
    if (saved) speeches = JSON.parse(saved);
    renderSpeeches();
}

function saveSpeeches(){
    localStorage.setItem("speeches" , JSON.stringify(speeches));
}

function renderSpeeches(){
    const list = document.getElementById("speech-list");
    list.innerHTML = "";

    speeches.slice().reverse().forEach(text => {
        const div = document.createElement("div");
        div.className = "speech-item";
        div.textContent = text;
        list.appendChild(div);
    });
}

const micBtn = document.getElementById("mic-btn");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recog = new SpeechRecognition();

recog.continuous = false;
recog.interimResults = false;
recog.lang = "en-Us";

recog.onstart = () => {
    micBtn.classList.add("active");
};

recog.onresult = (event) =>{
    const text = event.results[0][0].transcript;
    speeches.push(text);
    saveSpeeches();
    renderSpeeches();
}

recog.onend = () => {
    micBtn.classList.remove("active");
};


micBtn.addEventListener("click" , () => {
    recog.start();
})

loadSpeeches();
