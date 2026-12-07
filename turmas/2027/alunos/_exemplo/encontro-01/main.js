// Ticket #1 — Como cliente, quero ver uma saudação com meu nome ao clicar no botão.
const campoNome = document.querySelector('#nome');
const botao = document.querySelector('#saudar');
const saudacao = document.querySelector('#saudacao');

botao.addEventListener('click', () => {
  const nome = campoNome.value.trim();
  saudacao.textContent = nome ? `Olá, ${nome}! Bem-vindo(a) à Friburgo Dev Jr.` : 'Digite seu nome, por favor.';
});
