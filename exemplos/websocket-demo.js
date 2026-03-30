/**
 * Exemplo de WebSocket no Frontend — Notificação de Estoque em Tempo Real
 * 
 * Diferença do HTTP: aqui o SERVIDOR avisa o cliente automaticamente,
 * sem o cliente precisar ficar perguntando (sem polling).
 */

// Abre conexão persistente com o servidor
const socket = new WebSocket('wss://minhaloja.com/ws/estoque');

// Quando a conexão é estabelecida
socket.addEventListener('open', () => {
  console.log('WebSocket conectado! Ouvindo atualizações de estoque...');
});

// Quando o SERVIDOR envia uma mensagem (ex: estoque mudou)
socket.addEventListener('message', (event) => {
  const dados = JSON.parse(event.data);

  // Exemplo de dado recebido:
  // { produtoId: "tenis-air-zoom-001", estoque: 3, alerta: "Últimas unidades!" }

  if (dados.alerta) {
    // Exibe notificação visual para o usuário
    const banner = document.getElementById('estoque-banner');
    banner.textContent = `⚠️ ${dados.alerta} — ${dados.estoque} unidades restantes.`;
    banner.style.display = 'block';
  }
});

// Quando ocorre um erro
socket.addEventListener('error', (erro) => {
  console.error('Erro no WebSocket:', erro);
});

// Quando a conexão é encerrada (reconecta após 3 segundos)
socket.addEventListener('close', () => {
  console.warn('Conexão encerrada. Reconectando em 3s...');
  setTimeout(() => location.reload(), 3000);
});
