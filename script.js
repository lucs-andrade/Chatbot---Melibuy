document.getElementById("chat-form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const input = document.getElementById("user-input");
    const userText = input.value;
    
    //Verifica se o input está realmente habilitado antes de prosseguir
    if (input.disabled || document.querySelector("#chat-form button").disabled) {
        return; 
    }

    if (userText.trim() === "") { // Impede envio de mensagens vazias
        input.value = ""; // Limpa o campo
        return;
    }

    appendMessage("Você", userText, "user-msg");
    input.value = "";

    try { // Adiciona um bloco try-catch para capturar erros na fetch
        const response = await fetch("/chat", {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({message: userText})
        });

        if (!response.ok) { // Verifica se a resposta HTTP foi bem-sucedida (status 200-299)
            throw new Error(`Erro HTTP: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        appendMessage("Bot", data.reply, "bot-msg");

        // Desativa o campo se for finalização
        if (data.fim) {
            document.getElementById("user-input").disabled = true;
            document.getElementById("user-input").placeholder = "Consulta encerrada.";
            document.querySelector("button").disabled = true;

            setTimeout(() => {
                appendMessage("Sistema", "Se desejar iniciar uma nova conversa, atualize a página.", "bot-msg");
            }, 500);
        } else {
            // Garante que o input está habilitado se a conversa continua
            document.getElementById("user-input").disabled = false;
            document.getElementById("user-input").placeholder = "Digite sua mensagem...";
            document.querySelector("button").disabled = false;
        }
    } catch (error) {
        appendMessage("Sistema", "Ops! Houve um erro ao se comunicar com o bot. Tente novamente.", "bot-msg error-msg");
        // Reabilitar input em caso de erro para permitir nova tentativa
        document.getElementById("user-input").disabled = false;
        document.getElementById("user-input").placeholder = "Digite sua mensagem...";
        document.querySelector("button").disabled = false;
    }
});

function appendMessage(sender, text, className) {
    const chatBox = document.getElementById("chat-box");
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", className);
    msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Função para inicializar o estado do chat no carregamento da página
function initializeChatUI() {
    const userInput = document.getElementById("user-input");
    const sendButton = document.querySelector("#chat-form button");
    const chatBox = document.getElementById("chat-box");

    // Limpa o chatbox de qualquer conteúdo anterior
    chatBox.innerHTML = ''; 

    // Habilita o input e o botão de envio
    userInput.disabled = false;
    userInput.placeholder = "Digite sua mensagem...";
    sendButton.disabled = false;

    // Enviar uma mensagem vazia para o backend para obter a saudação inicial
    fetch("/chat", {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: ""}) // Envia uma mensagem vazia para iniciar
    }).then(response => {
        if (!response.ok) {
            throw new Error(`Erro HTTP na inicialização: ${response.status} ${response.statusText}`);
        }
        return response.json();
    })
      .then(data => {
          appendMessage("Bot", data.reply, "bot-msg");
          // Verifica se o bot já retornou um estado de fim
          if (data.fim) {
              userInput.disabled = true;
              userInput.placeholder = "Consulta encerrada.";
              sendButton.disabled = true;
              // console.log("DEBUG: Chat inicializado em estado finalizado (inesperado).");
          }
      })
      .catch(error => {
          appendMessage("Sistema", "Ops! Não foi possível carregar o chat. Tente novamente mais tarde.", "bot-msg error-msg");
          userInput.disabled = true; // Desabilita se houver erro grave na inicialização
          sendButton.disabled = true;
      });
}

// Chama a função de inicialização quando o DOM estiver completamente carregado
document.addEventListener("DOMContentLoaded", initializeChatUI);