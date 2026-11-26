# Site — Amanda Machado, psicóloga (Setor Bueno, Goiânia/GO)

Site one-page estático (HTML, CSS e JS puros, sem build), pronto para o GitHub Pages.

```
index.html          página única (SEO, Open Graph, schema.org)
css/styles.css      estilos mobile-first
js/main.js          WhatsApp, menu, animações, mapa sob demanda, aviso LGPD
assets/             imagens (as atuais são provisórias)
robots.txt, sitemap.xml, .nojekyll
```

## 1. Antes de publicar: preencher dados

Procure por `PREENCHER` em todos os arquivos e substitua (com domínio próprio, troque também `iltonferreira.github.io/amanda-machado-psicologa`):

| Onde | O quê |
|---|---|
| `js/main.js` → `WA_NUMBER` | WhatsApp só com dígitos (ex.: `5562999998888`). Todos os botões usam este número. |
| `js/main.js` → `WA_MESSAGE` | Mensagem pré-preenchida (opcional). |
| `js/main.js` → `MAP_QUERY` | Endereço completo, para o mapa apontar ao consultório. |
| `index.html` (hero, Sobre mim, rodapé) | Número do CRP. |
| `index.html` → Sobre mim | Formação, abordagem e por que escolheu a psicologia. |
| `index.html` → Consultório | Endereço, como chegar e estacionamento. |
| `index.html` → FAQ | Prazo de cancelamento. |
| `index.html` → Contato | WhatsApp, Instagram e endereço. |
| `index.html` → `<script type="application/ld+json">` | Rua, CEP, telefone, Instagram, URL. |
| `index.html`, `robots.txt`, `sitemap.xml` | URL final do site (`iltonferreira.github.io/...` ou domínio próprio). |

**Confirmar com a cliente** (já estão no texto, mas precisam ser validados): duração de 50 minutos, frequência semanal/quinzenal, atendimento online, público adulto, atendimento particular com recibo para reembolso, e a lista de temas.

## 2. Fotos

Substitua os SVGs provisórios por fotos reais (WebP ou JPG, comprimidas):

- `assets/foto-amanda.*` — retrato vertical 4:5 (ex.: 800×1000)
- `assets/foto-consultorio.*` e `assets/foto-consultorio-2.*` — 3:2 (ex.: 1200×800)
- `assets/og-image.jpg` — 1200×630, imagem que aparece ao compartilhar o link no WhatsApp e nas redes

Ao trocar a extensão, atualize o `src` das `<img>` e mantenha `width`/`height` e os textos `alt`.

## 3. Publicar no GitHub Pages

1. Crie um repositório (ex.: `amanda-machado-psicologa`) e envie o conteúdo desta pasta para a raiz dele.
2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. O site fica em `https://iltonferreira.github.io/amanda-machado-psicologa/`.
4. Domínio próprio (opcional): em **Settings → Pages → Custom domain**, informe o domínio, crie o registro DNS indicado pelo GitHub e marque **Enforce HTTPS**. Depois, atualize as URLs do item 1.

Para testar localmente:

```bash
python3 -m http.server 8080
```

## 4. Depois de publicar

- Google Search Console: verificar o site e enviar o `sitemap.xml`.
- Perfil da Empresa no Google (Maps): adicionar o link do site.
- Testar os dados estruturados em https://search.google.com/test/rich-results.
- Rodar o Lighthouse (Chrome DevTools) no modo móvel.

## Notas técnicas

- **Ética (CFP):** CRP visível no topo, em "Sobre mim" e no rodapé; sem depoimentos; sem promessas de resultado; valores tratados como "consulte".
- **LGPD:** o site não usa cookies de rastreamento. O aviso grava apenas a escolha do visitante no `localStorage`. O mapa do Google só carrega após o clique. Se adicionar Google Analytics/Meta Pixel, troque o aviso por um com "Aceitar/Recusar", carregue os scripts só após o aceite e publique uma Política de Privacidade.
- **Fontes:** Cormorant Garamond (títulos) e Nunito Sans (textos), via Google Fonts com `display=swap`. Para mais privacidade e desempenho, hospede-as em `assets/fonts/`.
- **Acessibilidade:** link "Pular para o conteúdo", foco visível, menu com `aria-expanded`, contraste AA e suporte a `prefers-reduced-motion`.
- **Conversões:** cada botão de WhatsApp envia o evento `whatsapp_click` com a origem (`hero`, `final`, `flutuante`…) para o `dataLayer`, caso o Google Tag Manager seja instalado.
