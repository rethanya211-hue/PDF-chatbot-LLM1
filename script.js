
const pdfInput = document.getElementById("pdfFile");
const fileName = document.getElementById("fileName");
const questionInput = document.getElementById("question");
const chatBox = document.getElementById("chatBox");

// PDF Upload
function uploadPDF() {
    const file = pdfInput.files[0];

    if (!file) {
        fileName.textContent = "No PDF selected";
        return;
    }

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        pdfInput.value = "";
        return;
    }

    fileName.textContent = "Selected: " + file.name;
    addMessage("PDF selected: " + file.name, "bot");
}

// Add Chat Message
function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = "message " + type;
    message.textContent = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send Question
function sendMessage() {
    const question = questionInput.value.trim();

    if (!pdfInput.files.length) {
        alert("Please upload a PDF first!");
        return;
    }

    if (question === "") {
        alert("Please enter your question!");
        return;
    }

    addMessage(question, "user");

    addMessage(
        "Frontend is ready. Connect your Python backend to get AI answers from the PDF.",
        "bot"
    );

    questionInput.value = "";
}

// Clear Chat
function clearChat() {
    chatBox.innerHTML = "";

    addMessage(
        "Hello! Upload a PDF and ask your questions.",
        "bot"
    );
}

// Enter Key Support
questionInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
