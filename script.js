const pianoKeys = [
  // Octave 1
  { keyName: "C",  color: "white", note: "assets/notes/28.mp3" },
  { keyName: "C#", color: "black", note: "assets/notes/29.mp3" },
  { keyName: "D",  color: "white", note: "assets/notes/30.mp3" },
  { keyName: "D#", color: "black", note: "assets/notes/31.mp3" },
  { keyName: "E",  color: "white", note: "assets/notes/32.mp3" },
  { keyName: "F",  color: "white", note: "assets/notes/33.mp3" },
  { keyName: "F#", color: "black", note: "assets/notes/34.mp3" },
  { keyName: "G",  color: "white", note: "assets/notes/35.mp3" },
  { keyName: "G#", color: "black", note: "assets/notes/36.mp3" },
  { keyName: "A",  color: "white", note: "assets/notes/37.mp3" },
  { keyName: "A#", color: "black", note: "assets/notes/38.mp3" },
  { keyName: "B",  color: "white", note: "assets/notes/39.mp3" },

  // Octave 2
  { keyName: "C",  color: "white", note: "assets/notes/40.mp3" },
  { keyName: "C#", color: "black", note: "assets/notes/41.mp3" },
  { keyName: "D",  color: "white", note: "assets/notes/42.mp3" },
  { keyName: "D#", color: "black", note: "assets/notes/43.mp3" },
  { keyName: "E",  color: "white", note: "assets/notes/44.mp3" },
  { keyName: "F",  color: "white", note: "assets/notes/45.mp3" },
  { keyName: "F#", color: "black", note: "assets/notes/46.mp3" },
  { keyName: "G",  color: "white", note: "assets/notes/47.mp3" },
  { keyName: "G#", color: "black", note: "assets/notes/48.mp3" },
  { keyName: "A",  color: "white", note: "assets/notes/49.mp3" },
  { keyName: "A#", color: "black", note: "assets/notes/50.mp3" },
  { keyName: "B",  color: "white", note: "assets/notes/51.mp3" },

  // Octave 3
  { keyName: "C",  color: "white", note: "assets/notes/52.mp3" },
  { keyName: "C#", color: "black", note: "assets/notes/53.mp3" },
  { keyName: "D",  color: "white", note: "assets/notes/54.mp3" },
  { keyName: "D#", color: "black", note: "assets/notes/55.mp3" },
  { keyName: "E",  color: "white", note: "assets/notes/56.mp3" },
  { keyName: "F",  color: "white", note: "assets/notes/57.mp3" },
  { keyName: "F#", color: "black", note: "assets/notes/58.mp3" },
  { keyName: "G",  color: "white", note: "assets/notes/59.mp3" },
  { keyName: "G#", color: "black", note: "assets/notes/60.mp3" },
  { keyName: "A",  color: "white", note: "assets/notes/61.mp3" },
  { keyName: "A#", color: "black", note: "assets/notes/62.mp3" },
  { keyName: "B",  color: "white", note: "assets/notes/63.mp3" }
];

const ul = document.querySelector('ul');
const pianoKeysDiv = document.querySelector('.piano-keys');
const volumeBar = document.querySelector('#volume');

let audio = new Audio();

let clutter = "";

pianoKeys.forEach((key, index) => {
    clutter += `
        <li data-index="${index}" class="key ${key.color === "white" ? "white" : "black"}"><span data-index="${index}">${key.keyName}</span></li>
    `;  
});

ul.innerHTML = clutter;

const li = document.querySelector('li');

pianoKeysDiv.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if(!index) return;

    const object = pianoKeys[index];

    audio.src = object.note;
    audio.play();
    
});

volumeBar.addEventListener("input", () => {
  const volume = volumeBar.value;
  
  audio.volume = volume / 100;
});