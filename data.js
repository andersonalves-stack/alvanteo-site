/*
  Textos do montador da ALVANTEO.
  Mude aqui o que quiser: negócios, dores, soluções, itens e mensagens.
  O resto da página lê este arquivo e se ajusta sozinho.

  Nas mensagens, {negocio} e {solucao} são trocados pelo que a pessoa escolheu.
*/
window.ALVANTEO_DADOS = {
  // Mensagem dos botões gerais de WhatsApp (barra do topo, chamada final, rodapé e botão flutuante)
  mensagemGeral: "Oi! Vim pelo site da ALVANTEO e quero um orçamento.",

  // Mensagem do botão "Quero isso no meu negócio" (passo 3)
  mensagemMontador: "Oi! Vim pelo site da ALVANTEO. Tenho {negocio} e quero: {solucao}.",

  // Passo 1
  // botao: texto do botão
  // naTela: cabeçalho do celular desenhado no passo 3
  // naMensagem: como o negócio entra na frase "Tenho ..." (com o artigo certo)
  negocios: [
    { id: "barbearia", botao: "Barbearia ou salão", naTela: "Sua barbearia", naMensagem: "uma barbearia ou um salão" },
    { id: "clinica", botao: "Clínica ou consultório", naTela: "Sua clínica", naMensagem: "uma clínica ou um consultório" },
    { id: "academia", botao: "Academia ou estúdio", naTela: "Sua academia", naMensagem: "uma academia ou um estúdio" },
    { id: "oficina", botao: "Oficina", naTela: "Sua oficina", naMensagem: "uma oficina" },
    { id: "loja", botao: "Loja ou restaurante", naTela: "Sua loja", naMensagem: "uma loja ou um restaurante" },
    { id: "outro", botao: "Outro negócio", naTela: "Seu negócio", naMensagem: "um negócio" }
  ],

  // Passo 2 e cartões de "O que a gente monta"
  // dor: texto do botão do passo 2 e do cartão
  // nome: nome da solução (passo 3 e título do cartão)
  // naMensagem: como a solução entra na frase "quero: ..."
  // resultado: frase curta do cartão
  // itens: os 3 itens com ✓ do passo 3
  solucoes: [
    {
      id: "site",
      dor: "Meu cliente me procura no Google e não acha",
      nome: "Site ou página enxuta",
      naMensagem: "site ou página enxuta",
      resultado: "Quem procura o seu negócio encontra e chama no WhatsApp.",
      itens: [
        "Página rápida com seu WhatsApp e endereço",
        "Aparece no Google com o nome do seu negócio",
        "Pronta para o link da bio"
      ]
    },
    {
      id: "agenda",
      dor: "Responder 'tem horário?' o dia inteiro",
      nome: "Agenda online",
      naMensagem: "agenda online",
      resultado: "O cliente marca sozinho e você para de responder horário.",
      itens: [
        "O cliente marca sozinho pelo link",
        "Confirmação e lembrete no WhatsApp",
        "Remarcar em um toque"
      ]
    },
    {
      id: "whats",
      dor: "Responder a mesma pergunta todo dia no WhatsApp",
      nome: "WhatsApp automático",
      naMensagem: "WhatsApp automático",
      resultado: "As perguntas de sempre ganham resposta na hora, sem você.",
      itens: [
        "As perguntas repetidas respondidas sozinhas",
        "Horário, preço e endereço na hora",
        "Você só entra quando precisa"
      ]
    },
    {
      id: "sistema",
      dor: "Controlar tudo em caderno ou planilha",
      nome: "Planilha que vira painel",
      naMensagem: "planilha que vira painel",
      resultado: "O que importa do seu dia numa tela só, no celular.",
      itens: [
        "O que importa numa tela no celular",
        "Quanto entra na semana sem fazer conta",
        "Uma base só, sem 7 versões"
      ]
    },
    {
      id: "app",
      dor: "Uma tarefa chata que se repete todo dia",
      nome: "Mini-app com IA",
      naMensagem: "mini-app com IA",
      resultado: "A tarefa repetida vira uma frase que você escreve.",
      itens: [
        "Você escreve uma frase e vira registro",
        "Organizado por valor, data e categoria",
        "Feito para a rotina do seu negócio"
      ]
    }
  ]
};
