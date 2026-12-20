
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const chatMessages = document.getElementById("chat-messages");

// Load saved messages
let messages = JSON.parse(localStorage.getItem("chatHistory")) || [];

// Get current time
function getCurrentTime() {
    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Display message
function addMessage(text, type, time) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", type);

    const messageText = document.createElement("p");
    messageText.textContent = text;

    const messageTime = document.createElement("span");
    messageTime.textContent = time;

    messageDiv.appendChild(messageText);
    messageDiv.appendChild(messageTime);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Save message
function saveMessage(text, type) {
    const time = getCurrentTime();

    const message = {
        text: text,
        type: type,
        time: time
    };

    messages.push(message);

    localStorage.setItem(
        "chatHistory",
        JSON.stringify(messages)
    );

    addMessage(text, type, time);
}

// Load previous conversation
function loadMessages() {
    messages.forEach(function(message) {
        addMessage(
            message.text,
            message.type,
            message.time
        );
    });
}

// Chatbot replies
function getBotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hey! Nice to hear from you. How are you?";
    }
    else if (text.includes("how are you")) {
        return "I'm doing great! Thanks for asking.";
    }
    else if (text.includes("name")) {
        return "I'm Alex, your chat friend!";
    }
    else if (text.includes("thank")) {
        return "You're welcome!";
    }
    else if (text.includes("bye")) {
        return "Goodbye! Talk to you soon.";
    }
    else {
        return "That's interesting! Tell me more.";
    }
}

// Send message
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (message === "") {
        return;
    }

    saveMessage(message, "sent");

    messageInput.value = "";

    setTimeout(function() {
        const reply = getBotReply(message);
        saveMessage(reply, "received");
    }, 800);

    messageInput.focus();
});

// Display saved messages
loadMessages();
