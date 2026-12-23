/* =====================================================================
   AUTÓPSIA DA VENDA — CONFIGURAÇÕES COMERCIAIS
   ---------------------------------------------------------------------
   ÚNICO arquivo para preço, prazo, checkout, contatos, links legais e
   tracking. Campos vazios não aparecem na página (o checkout vazio
   mostra um aviso [PENDENTE] abaixo do botão).
   ===================================================================== */
window.AUTOPSIA_CONFIG = {

  /* PREÇO — número em reais. 97 -> "R$ 97,00" (todos os pontos da página). */
  preco: 97,

  /* Data-limite do preço de lançamento, como aparece no texto da oferta. */
  prazoLancamento: "30/12",

  /* CHECKOUT — URL completa. UTMs / fbclid / gclid / src / sck da visita
     são anexados automaticamente.                                      */
  checkoutUrl: "https://pay.kiwify.com.br/t8FR9ZJ",

  instagram: {
    handle: "@caioxwolf",
    url: "https://www.instagram.com/caioxwolf/"
  },

  /* Rodapé: aparecem só se preenchidos. */
  suporte: {
    email: "",    // [PENDENTE]
    whatsapp: ""  // [PENDENTE] só números, com DDI. ex.: "5511999999999"
  },
  legal: {
    termosUrl: "",       // [PENDENTE] Termos de uso
    privacidadeUrl: "",  // [PENDENTE] Política de privacidade
    documento: ""        // [PENDENTE] ex.: CNPJ/CPF do vendedor, se exigido
  },

  /* TRACKING — só com IDs reais. Vazio = nada é carregado. */
  tracking: {
    metaPixelId: "1940808966913828",
    ga4MeasurementId: "",
    gtmId: ""
  },

  parametrosPreservados: ["fbclid", "gclid", "ttclid", "src", "sck", "xcod", "ref"]
};
