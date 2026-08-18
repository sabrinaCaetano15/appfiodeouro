// 1. Registro Seguro do Service Worker PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('PWA Service Worker Ativo!', reg.scope))
      .catch(err => console.error('Falha ao registrar Service Worker:', err));
  });
}

// 2. Sistema de Troca de Telas (Navegação SPA)
function switchView(viewId, clickedButton) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  
  document.getElementById(viewId).classList.add('active');
  clickedButton.classList.add('active');
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 3. Monitor de Conectividade do Chão de Fábrica
function updateOnlineStatus() {
  const statusBadge = document.getElementById('connection-status');
  if (navigator.onLine) {
    statusBadge.textContent = "Online";
    statusBadge.className = "status-badge online";
  } else {
    statusBadge.textContent = "Modo Offline";
    statusBadge.className = "status-badge offline";
  }
}
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

// 4. Ação do Botão Atender
function ejecutarAtendimento(botao) {
  if(botao.textContent === "Atender") {
    botao.textContent = "Em Andamento";
    botao.style.backgroundColor = "#FFB300";
    botao.style.color = "#000";
  } else {
    botao.textContent = "Concluído";
    botao.style.backgroundColor = "#1b5e20";
    botao.style.color = "#fff";
    botao.disabled = true;
  }
}

// 5. Inserção Dinâmica e Feedback do Formulário
document.getElementById('cadastro-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const btnSubmit = document.getElementById('btn-enviar-form');
  const equipamento = document.getElementById('equipamento').value;
  const gravidade = document.querySelector('input[name="gravidade"]:checked').value;
  const descricao = document.getElementById('descricao').value;
  
  // Efeito Visual de Carregamento
  btnSubmit.textContent = "⏳ Salvando Ocorrência...";
  btnSubmit.disabled = true;

  setTimeout(() => {
    // Criar o elemento HTML do novo card
    const container = document.getElementById('lista-chamados');
    const novoCard = document.createElement('div');
    novoCard.className = `card ${gravidade.toLowerCase()}`;
    
    novoCard.innerHTML = `
      <div class="card-header">
        <h3>${equipamento}</h3>
        <span class="badge">${gravidade}</span>
      </div>
      <p class="card-desc">${descricao}</p>
      <div class="card-footer">
        <span>Setor: Campo Técnico</span>
        <button class="btn-action" onclick="executarAtendimento(this)">Atender</button>
      </div>
    `;
    
    // Insere no topo da lista
    container.insertBefore(novoCard, container.firstChild);
    
    // Feedback de Sucesso
    btnSubmit.textContent = "✅ Salvo com Sucesso!";
    btnSubmit.style.backgroundColor = "#1b5e20";
    
    setTimeout(() => {
      // Resetar Form e Voltar para a Home
      this.reset();
      btnSubmit.textContent = "Salvar Ocorrência";
      btnSubmit.style.backgroundColor = "#4cab50";
      btnSubmit.disabled = false;
      
      // Simula clique no botão "Chamados" da barra inferior
      document.querySelector('.bottom-nav .nav-item').click();
    }, 1200);

  }, 1000);
});
