let notes = JSON.parse(localStorage.getItem("notes")) || [];

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");

        noteDiv.innerHTML = `
            <h4>${note.title}</h4>
            <p>${note.content}</p>
            <button class="delete-btn" onclick="deleteNote(${index})">X</button>
        `;

        notesContainer.appendChild(noteDiv);
    });
}

function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (title === "" || content === "") return;

    notes.push({
        title: title,
        content: content
    });

    noteTitle.value = "";
    noteContent.value = "";

    saveNotes();
    renderNotes();
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
}

addBtn.addEventListener("click", addNote);

renderNotes();
