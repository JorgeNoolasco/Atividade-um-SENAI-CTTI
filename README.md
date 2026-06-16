# 🔐 Incident Response - Painel de Triagem Básica

Este repositório contém a resolução da primeira atividade prática de JavaScript. Trata-se de uma interface interativa simulando um terminal básico de respostas a incidentes de segurança cibernética.

## 🛠️ Objetivos Técnicos Cumpridos

* **Estrutura de Layout:** Aplicação de **CSS Grid** configurado para **2 colunas × 2 linhas**.
* **Dimensões Estritas:** Botões estilizados com o tamanho exato de `200px × 60px` e cores correspondentes às instruções (`Azul`, `Verde`, `Laranja`, `Roxo`).
* **Micro-Interações:** Animação via CSS `transition` que amplia os botões em 10% no estado de `hover`.
* **Fundamentos de JS:** Fixação de conceitos básicos como declaração de variáveis (Texto/Números), operações aritméticas simples e gatilhos de eventos DOM via `onclick`.

## 🛡️ Lógica Temática Implementada

1.  **Status do Sistema (Botão Azul):** Dispara um alerta de texto direto simulando um status do SOC.
2.  **Logs de Eventos (Botão Verde):** Armazena uma string em uma variável e exibe um alerta de intrusão mitigada.
3.  **Código de Falha (Botão Laranja):** Inicializa uma variável numérica com um código de erro de rede e exibe o resultado.
4.  **Contador de IPs (Botão Roxo):** Declara dois valores inteiros distintos representando IPs atacantes de diferentes regiões, realiza a soma deles e exibe o relatório total.
