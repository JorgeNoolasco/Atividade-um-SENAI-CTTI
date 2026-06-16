// BOTÃO 1 (Azul): Mostrar uma mensagem utilizando alert().
function statusSistema() {
    alert("[INFO] Varredura completa realizada. Nenhum rootkit ou malware ativo detectado na memória.");
}

// BOTÃO 2 (Verde): Criar uma variável de texto e exibir seu conteúdo.
function alertaLogs() {
    let mensagemLog = "[LOG - DETECTADO] Tentativa de login suspeita bloqueada na porta 22 (SSH).";
    alert(mensagemLog);
}

// BOTÃO 3 (Laranja): Criar uma variável numérica e exibir seu conteúdo.
function codigoErro() {
    let codigoVulnerabilidade = 403; // Código HTTP para Acesso Negado / Proibido
    alert("[ALERTA SEGURANÇA] Violação de privilégios. Código do Erro: " + codigoVulnerabilidade);
}

// BOTÃO 4 (Roxo): Criar duas variáveis numéricas, realizar uma soma e exibir o resultado.
function totalIPsBloqueados() {
    let ipsMaliciososAsia = 154;
    let ipsMaliciososEuropa = 98;
    
    let totalBloqueados = ipsMaliciososAsia + ipsMaliciososEuropa;
    
    alert("[FIREWALL INFORMA] IPs maliciosos adicionados à blacklist na última hora: " + totalBloqueados);
}