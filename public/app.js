async function sendMessage() {
const input = document.getElementById("input");
const message = input.value;

const chat = document.getElementById("chat");
chat.innerHTML += `<p><b>You:</b> ${message}</p>`;

input.value = "";

const res = await fetch("/api/chat", {
method: "POST",
body: JSON.stringify({ message }),
});

const data = await res.json();

chat.innerHTML += `<p><b>AI:</b> ${data.reply}</p>`;
}
