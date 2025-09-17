// Inicializa um array vazio para armazenar sessões
let sessoes = [];

/**
 * Adicionar um sessão em uso ao cache de sessoes
 *
 * @param {number} usuario_id - Id do usuário
 * @param {string} chave_token - Token de 128 bit gerado
 * @returns {void} Sem retorno
 */
export function addSessao(usuario_id, chave_token) {
  sessoes.push({
    usuario_id,
    chave_token,
    criadoEm: Date.now()
  });
}


/**
 * Busca sessão por usuario_id
 *
 * @param {number} usuario_id - Id do usuário * 
 * @param {string} chave_token - Token a ser validado.
 * @returns {Object||null} - Se existente retorna a sessão do usuario, caso contrário null
 */
export function buscarSessao(usuario_id, chave_token) {
  return sessoes.find(s => (s.usuario_id === usuario_id && s.chave_token === chave_token));
}

// Função para limpar sessões expiradas
function limparSessoes() {
  const agora = Date.now();
  const umaHora = 60 * 60 * 1000; // 1 hora em ms

  sessoes = sessoes.filter(session => (agora - session.criadoEm) < umaHora);

  console.log(`[CLEANUP] Sessões ativas: ${sessoes.length}`);
}

// Configura execução automática a cada 1h
setInterval(limparSessoes, 60 * 60 * 1000); // 1h