const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const errorMsg = document.getElementById("errorMsg");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* Load Notes */
document.addEventListener("DOMContentLoaded", displayNotes);

/* Add Note */
addNoteBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();

  if (text === "") {
    errorMsg.style.display = "block";
    return;
  }

  errorMsg.style.display = "none";

  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
  noteInput.value = "";
  displayNotes();
});

/* Display Notes */
function displayNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.className = "note-card";

    card.innerHTML = `
      <p>${note}</p>
      <div class="card-buttons">
        <button class="edit-btn" onclick="editNote(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
      </div>
    `;

    notesContainer.appendChild(card);
  });
}

/* Delete Note */
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

/* Edit Note */
function editNote(index) {
  const updated = prompt("Edit your note:", notes[index]);

  if (updated === null) return;

  if (updated.trim() === "") {
    alert("Note cannot be empty!");
    return;
  }

  notes[index] = updated.trim();
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}
