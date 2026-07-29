let notes = [];

if (localStorage.getItem("notes") != null) {
    notes = JSON.parse(localStorage.getItem("notes"));
}

showNotes();

function addNote() {

    let title = document.getElementById("title").value;
    let note = document.getElementById("note").value;

    if (title == "" || note == "") {
        alert("Please fill both fields.");
        return;
    }

    notes.push({
        title: title,
        note: note
    });

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("title").value = "";
    document.getElementById("note").value = "";

    showNotes();
}

function showNotes() {

    let container = document.getElementById("notesContainer");

    container.innerHTML = "";

    for (let i = 0; i < notes.length; i++) {

        container.innerHTML +=
        "<div class='note'>" +
        "<h3>" + notes[i].title + "</h3>" +
        "<p>" + notes[i].note + "</p>" +
        "<button onclick='deleteNote(" + i + ")'>Delete</button>" +
        "</div>";
    }
}

function deleteNote(index) {

    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();
}