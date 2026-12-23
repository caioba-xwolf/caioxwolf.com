# Autópsia da Venda — Landing page

Carta de vendas estática (HTML + CSS + JS puro, sem build, sem fontes externas). Pronta para publicar em qualquer hospedagem.

## Arquivos

```
autopsia-da-venda/
├── index.html                 ← página completa
├── assets/css/style.css       ← visual (cores e tamanhos no topo, em :root)
├── assets/js/config.js        ← ★ ÚNICO lugar para preço, prazo, checkout, links legais e tracking
├── assets/js/main.js          ← preço, checkout com UTMs, rodapé legal, tracking opcional, ampliação
└── assets/img/
    ├── medico-raio-x-*.webp      ← abertura (versão sem título)
    ├── sinto-muito-*.webp        ← "Meus sentimentos pela sua venda"
    ├── principal-suspeito-*.webp ← "Eu também já fui inocente"
    ├── cena-do-crime-*.webp      ← "O morto não fala"
    ├── obito-comercial-*.webp    ← "Isso é o que você deveria estar fazendo..."
    ├── capa-autopsia-*.webp      ← "O que você recebe" (capa oficial)
    ├── caio-xwolf.webp           ← assinatura
    ├── cases/*.webp              ← comprovantes de negociações reais
    ├── og-autopsia-da-venda.jpg  ← imagem de compartilhamento 1200×630
    └── favicon.svg
```

## Configuração (`assets/js/config.js`)

- `preco: 97` → aparece como **R$ 97,00** na oferta e abaixo dos dois botões.
- `prazoLancamento: "30/12"` → data no texto da oferta.
- `checkoutUrl` → destino dos dois botões verdes. UTMs, `fbclid`, `gclid`, `src`, `sck`, `xcod` e `ref` da visita são guardados na sessão e anexados ao link. Enquanto estiver vazio, aparece um aviso [PENDENTE] abaixo do botão da oferta.
- `legal.termosUrl`, `legal.privacidadeUrl`, `legal.documento`, `suporte` → aparecem no rodapé só quando preenchidos.
- `tracking` (Meta Pixel, GA4, GTM) → só carregam com IDs reais. Eventos: `PageView`, `ViewContent`, `InitiateCheckout` (clique no botão). O ID do Pixel também está no `<noscript>` do `index.html`: ao trocar, mude nos dois.

## Pendências

| Item | Onde |
|---|---|
| Termos de uso e política de privacidade | `config.js` → `legal` |
| Contato de suporte | `config.js` → `suporte` |
| IDs de GA4 e GTM (o Meta Pixel já está ativo) | `config.js` → `tracking` |

## Publicação

No ar em **https://caioxwolf.com** (GitHub Pages, repositório `caioba-xwolf/caioxwolf.com`, branch `main`). Qualquer push na `main` publica em ~1 minuto. O arquivo `CNAME` mantém o domínio — não apague.

### Publicação manual (outra hospedagem)

1. Checkout já configurado (Kiwify). Preencha os links legais, se necessário.
2. Envie a pasta `autopsia-da-venda/` inteira para a hospedagem.
3. Confira a prévia no [Depurador de Compartilhamento do Facebook](https://developers.facebook.com/tools/debug/).

Testar localmente: `python -m http.server 8765 --directory autopsia-da-venda` e abrir `http://localhost:8765`.

## Regras mantidas

- Sem preço anterior, desconto, preço riscado ou cronômetro.
- Sem demonstração da ferramenta e sem conteúdo do Skillbook no código.
- Verde (#22C55E) apenas nos botões de compra; vermelho só em destaques da narrativa.
