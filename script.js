const firebaseConfig = {

  apiKey: "AIzaSyApub0CyHLkqazKwCfcN1MSGfInV7tX5H0",
  authDomain: "tree-90039.firebaseapp.com",
  databaseURL: "https://tree-90039-default-rtdb.firebaseio.com",
  projectId: "tree-90039",
  storageBucket: "tree-90039.firebasestorage.app",
  messagingSenderId: "330505163902",
  appId: "1:330505163902:web:99ab4e1427b20c64a5342f"

};


firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("cats");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
const readBox = document.getElementById("readBox");
const readCat = document.getElementById("readCat");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

const aboutWindow = document.getElementById("about");
const toggleButton = document.getElementById("toggle-about");

let tapX = 0;
let tapY = 0;
let catCount = 0;
let placing = false;


function showCat(cat) {
    const image = document.createElement("img");
    image.src = cat.picture;
    image.className = "cat";
    image.style.left = cat.x + "%";
    image.style.top = cat.y + "%";

    image.addEventListener("click", () => {
        readCat.src = cat.picture;
        readMessage.textContent = cat.message;
        readName.textContent = "from " + cat.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    catCount = catCount + 1;
    count.textContent = "Cats: " + catCount;
};

notebook.on("child_added", function (snapshot) {
    showCat(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true; 
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
};

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='cat']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value="";
    writeBox.close();
});

toggleButton.addEventListener("click", () => {
    const isMinimized = aboutWindow.classList.toggle("minimized")
    toggleButton.textContent = isMinimized ? "[-]" : "[x]";
})

formCancel.addEventListener("click", () => {
    writeBox.close();
})

closeButton.addEventListener("click", () => {
    readBox.close();
})