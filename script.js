

const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const errorMsg = document.getElementById("errorMsg");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* Display notes on page load */
document.addEventListener("DOMContentLoaded", displayNotes);

/* Add Note */
addNoteBtn.addEventListener("click", () => {
  const noteText = noteInput.value.trim();

  if (noteText === "") {
    errorMsg.classList.remove("hidden");
    return;
  }

  errorMsg.classList.add("hidden");

  notes.push(noteText);
  localStorage.setItem("notes", JSON.stringify(notes));

  noteInput.value = "";
  displayNotes();
});

/* Display Notes */
function displayNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const noteCard = document.createElement("div");
    noteCard.className =
      "bg-gray-50 p-4 rounded shadow flex flex-col justify-between";

    noteCard.innerHTML = `
      <p class="mb-3 break-words">${note}</p>
      <div class="flex justify-end gap-2">
        <button 
          onclick="editNote(${index})"
          class="bg-yellow-400 px-3 py-1 text-sm rounded hover:bg-yellow-500">
          Edit
        </button>
        <button 
          onclick="deleteNote(${index})"
          class="bg-red-500 px-3 py-1 text-sm text-white rounded hover:bg-red-600">
          Delete
        </button>
      </div>
    `;

    notesContainer.appendChild(noteCard);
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
  const updatedNote = prompt("Edit your note:", notes[index]);

  if (updatedNote === null) return;

  if (updatedNote.trim() === "") {
    alert("Note cannot be empty!");
    return;
  }

  notes[index] = updatedNote.trim();
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}
