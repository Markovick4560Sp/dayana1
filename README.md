# Dra. Dayana Póvoa | Estética Avançada (versão 2, estilo editorial)

Site one-page em HTML, CSS e JS puros. Fontes (Newsreader e Inter) e ícones servidos localmente, sem CDN.

## Publicação (GitHub + Vercel)
1. Descompacte o .zip. GitHub e Vercel não descompactam arquivos.
2. No GitHub, não use o botão "choose your files". Abra a pasta, aperte Ctrl+A e arraste tudo para a área de upload.
3. O `index.html` precisa ficar na raiz do repositório.
4. Na Vercel: Add New > Project > importe o repositório > Deploy. Se der 404, ajuste Settings > Build and Deployment > Root Directory e faça Redeploy.
5. Envie para a cliente o link oficial (`nome.vercel.app`).

## Onde editar
| O que | Arquivo | Termo de busca |
|---|---|---|
| WhatsApp | assets/js/main.js e index.html | `5598991911415` |
| Os 4 tempos do hero (textos e fotos) | assets/js/main.js | `const steps` |
| Mais procurados | index.html | `class="pcard` |
| Cuide por área | index.html | `class="bento"` |
| Lista de queixas | index.html | `id="qList"` |
| Bloco Ultraformer | index.html | `class="feature` |
| Monte sua avaliação | index.html | `class="opt"` |
| Avaliações | index.html | `class="rev` |
| Horários | index.html (`id="hours"`) e assets/js/main.js (`const g`) | |
| Cores | assets/css/style.css | `:root` |

## Receita de estilo
Pedido da cliente: seguir a referência do template Nacre (sem sorteio).
- Fundo creme, títulos em serifa (Newsreader) e texto em Inter
- Nav escura em pílula flutuante
- Hero "quatro tempos": círculos com anel de progresso, troca automática com pausa, colagem com arco central
- Cards com barra escura "Agendar", bento de áreas com etiqueta branca
- Lista de queixas em serifa que troca a foto
- Bloco de destaque estilo página de produto (Ultraformer)
- Bento "Como é ser atendida aqui" com card escuro
- "Monte sua avaliação": seleção por área com resumo lateral que gera a mensagem no WhatsApp

Ícones: Font Awesome Free (licença em assets/fonts). Fontes: SIL OFL.
