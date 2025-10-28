# 🧠 MeliBuy - Chatbot Packaging

O **MeliBuy** é um chatbot inteligente desenvolvido em **Python (Flask)** com **interface web** integrada em **HTML, CSS e JavaScript**.  
Ele foi projetado para auxiliar compradores na **consulta de fornecedores e materiais**, apresentando os **melhores preços por estado** com base em um banco de dados SQLite.

---

## 🚀 Funcionalidades principais

- 💬 Interface web interativa (chat em tempo real)  
- 🧩 Lógica conversacional com **estágios dinâmicos de diálogo**
- 🗂️ Consulta de **categorias, materiais e fornecedores**
- 📊 Retorno dos **3 fornecedores mais baratos** por material e estado
- 🔁 Possibilidade de **reiniciar consultas**
- ⚙️ Suporte a **subdivisões regionais** (ex: *Minas Gerais - Betim / Extrema*)
- 🔒 Suporte opcional a **API Key** para endpoints externos
- 🧠 Estado da conversa persistente via **sessão Flask**

---

## Fluxo Conversacional

O chatbot segue um fluxo de diálogo baseado em estados, controlado pelo dicionário chat_state armazenado na sessão Flask.
Exemplo simplificado de etapas:

Aguardando Categoria → Exibe lista de categorias

Aguardando Material → Exibe materiais da categoria escolhida

Aguardando Estado → Solicita o estado (SP, BA, MG, etc.)

Retorno de Fornecedores → Exibe top 3 preços

Finalizou Consulta → Usuário pode reiniciar ou encerrar

---

## Tecnologias Utilizadas

- Python 3.x

- Flask

- SQLite3

- HTML5 / CSS3 / JavaScript

- Fetch API (AJAX) para comunicação assíncrona
