/*
  Textos do montador da ALVANTEO.
  Mude aqui o que quiser: negócios, dores, soluções, itens e mensagens.
  O resto da página lê este arquivo e se ajusta sozinho.

  Nas mensagens, {negocio} e {solucao} são trocados pelo que a pessoa escolheu.
*/
window.ALVANTEO_DADOS = {
  // Mensagem dos botões gerais de WhatsApp (barra do topo, chamada final, rodapé e botão flutuante)
  mensagemGeral: "Oi! Vi o site da ALVANTEO e quero saber da agenda para o meu negócio.",

  // Mensagem do botão "Quero isso no meu negócio" (passo 3)
  mensagemMontador: "Oi! Vim pelo site da ALVANTEO. Tenho {negocio} e quero: {solucao}.",

  // Passo 1
  // botao: texto do botão
  // naTela: cabeçalho do celular desenhado no passo 3
  // naMensagem: como o negócio entra na frase "Tenho ..." (com o artigo certo)
  negocios: [
    { id: "barbearia", botao: "Barbearia", naTela: "Sua barbearia", naMensagem: "uma barbearia" },
    { id: "salao", botao: "Salão de beleza", naTela: "Seu salão", naMensagem: "um salão de beleza" },
    { id: "estetica", botao: "Estética, cílios ou unhas", naTela: "Seu estúdio", naMensagem: "um estúdio de estética" },
    { id: "clinica", botao: "Clínica ou consultório", naTela: "Sua clínica", naMensagem: "uma clínica ou um consultório" },
    { id: "outro", botao: "Outro com horário marcado", naTela: "Seu negócio", naMensagem: "um negócio de horário marcado" }
  ],

  // Passo 2 e cartões de "O que a gente monta"
  // dor: texto do botão do passo 2 e do cartão
  // nome: nome da solução (passo 3 e título do cartão)
  // naMensagem: como a solução entra na frase "quero: ..."
  // resultado: frase curta do cartão
  // itens: os 3 itens com ✓ do passo 3
  solucoes: [
    {
      id: "agenda",
      dor: "Responder 'tem horário?' o dia inteiro",
      nome: "Agenda Completa",
      naMensagem: "a Agenda Completa",
      resultado: "O cliente marca sozinho, recebe lembrete e você vê o dia inteiro numa tela.",
      itens: [
        "O cliente marca sozinho pelo link",
        "Confirmação e lembrete no WhatsApp",
        "Painel do dia: quem vem, quem faltou, quanto entrou"
      ]
    },
    {
      id: "whats",
      dor: "Responder a mesma pergunta todo dia no WhatsApp",
      nome: "WhatsApp automático · primeiro passo",
      naMensagem: "WhatsApp automático",
      resultado: "As perguntas de sempre ganham resposta na hora, sem você.",
      itens: [
        "As perguntas repetidas respondidas sozinhas",
        "Horário, preço e endereço na hora",
        "Você só entra quando precisa"
      ]
    },
    {
      id: "site",
      dor: "Meu cliente me procura no Google e não acha",
      nome: "Site enxuto · primeiro passo",
      naMensagem: "site ou página enxuta",
      resultado: "Quem procura o seu negócio encontra e chama no WhatsApp.",
      itens: [
        "Página rápida com seu WhatsApp e endereço",
        "Aparece no Google com o nome do seu negócio",
        "Pronta para o link da bio"
      ]
    }
  ]
};
