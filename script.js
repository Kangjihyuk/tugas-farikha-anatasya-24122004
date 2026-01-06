function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  if (input.value === "") return;

  const userMessage = input.value;

  chatBox.innerHTML += `<p><strong>Kamu:</strong> ${userMessage}</p>`;
  input.value = "";

  fetch("https://n8n-re9macilutpq.kol.sumopod.my.id/webhook/toko-busana", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: userMessage,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      chatBox.innerHTML += `<p><strong>Bot:</strong> ${data.output}</p>`;
        chatBox.scrollTop = chatBox.scrollHeight;
        console.log(chatBox)
    })
    .catch((error) => {
      chatBox.innerHTML += `<p><strong>Bot:</strong> Server sedang error 😢</p>`;
      console.error(error);
    });
}
