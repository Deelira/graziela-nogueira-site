# Graziela Nogueira — Fisioterapeuta Pélvica e Obstétrica (página de exemplo)

Landing page de exemplo para **Graziela Nogueira** (@graziielanogueira),
fisioterapia pélvica e obstétrica e massoterapia, atendimento clínico e
domiciliar em Cajazeiras e Patos (PB). Criada por
[Alisson Lira](https://alissonlira.com.br/), que também fez a identidade
visual dela — e é essa identidade que a página usa: logo real (extraído do
`LOGO_FINAL.pdf` que ele criou), paleta oficial **terracota `#CC8863`, creme
`#F2E4D5` e branco `#FFFFFF`** (com tons derivados do terracota para texto e
botões) e fontes fiéis à marca (Cormorant Garamond nos títulos, como a
serifada da assinatura; Montserrat nos textos, no espírito da Gilroy/Engravers
Gothic do manual). Os textos da página são escritos na voz do Alisson falando
direto com a Graziela, em primeira pessoa e tratando ela por "você".

O diferencial desta página é a **vitrine viva**: em vez de uma página estática,
a própria Graziela posta foto com legenda e a galeria atualiza na hora, como
uma rede social em miniatura do negócio dela.

**Padrão admin separado (13/12/2026):** a página pública (`index.html`) é só
da visitante — ela visualiza a vitrine, abre a postagem, curte, comenta e usa
os contatos. Não há botão de postar, login, senha nem exclusão na página
pública (nem no HTML, nem no JS público). Postar e excluir acontece numa
**área separada**, `admin.html`, acessada só pelo endereço direto, sem link
na página pública e com `noindex` para ficar fora dos buscadores.

## O que tem na página

- Topo com o **logo real dela** (símbolo + nome, sem a assinatura pequena) e botão de agendamento
- Abertura com a frase “Cuidar de você, com acolhimento e ciência.”, o
  símbolo da marca como marca d'água e botão **Agendar pelo WhatsApp**
  (wa.me/5583993673857)
- Serviços: Fisioterapia pélvica e obstétrica, Massoterapia, Clínico e
  domiciliar
- Seção “Aqui você se apresenta” (logo circular no espaço da foto
  profissional dela + texto de partida para ela aprovar)
- **Vitrine viva** (visão da visitante): feed rolável mostrando no máximo 3
  postagens por vez (rolagem encadeada com a página nas pontas). Já nasce com
  **4 postagens de exemplo com fotos ilustrativas** (espaço de atendimento,
  massoterapia, autocuidado e bastidores, nas cores da marca), embutidas como
  data URI no `vitrine.js` para o feed já abrir rolável. Tocando numa
  postagem ela abre grande, foto de um lado e conversa do outro, com curtir
  e comentar sem precisar de login. Nenhum controle de admin aparece aqui —
  nem mesmo se a sessão do admin existir neste navegador
- Contato com WhatsApp e Instagram; rodapé escuro com o logo na versão
  creme e crédito ao Alisson

## Área de postar (admin separado)

- **Endereço:** `admin.html` — na mesma pasta/domínio da página pública
  (ex.: `https://graziela-nogueira.alissonlira.com.br/admin.html` quando
  publicado). É endereço direto: **não há link para ele na página pública**
  e a página leva `meta robots noindex, nofollow`.
Login de demonstração: entregue pessoalmente pelo Alisson ao cliente.
- Lá dentro: postar foto com legenda (a foto é reduzida no navegador antes
  de salvar), ver a lista das próprias postagens com curtidas/comentários e
  excluir posts. Excluir só existe lá.

É só demonstração: os posts, as curtidas e os comentários ficam salvos
**no navegador** (localStorage — chaves `graziela-vitrine-posts-v1` e
`graziela-vitrine-interacoes-v1`, sessão em `graziela-vitrine-logada`) do
aparelho onde foram feitos. Por isso, nesta versão, o post publicado no
admin aparece na página pública **aberta neste mesmo navegador**. Não é um
login seguro nem compartilhado; em produção isso vai para um servidor.

## Como rodar localmente

É um site estático, sem build. Qualquer uma destas formas funciona:

```bash
# Python (já vem instalado na maioria dos computadores)
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Ou abra o `index.html` direto no navegador (a vitrine e os posts funcionam,
mas servir por HTTP é o jeito mais fiel ao site publicado). A área de postar
fica em `http://localhost:8000/admin.html`.

## Como publicar

Como hoje é só HTML/CSS/JS, dá para publicar de graça em minutos:

- **GitHub Pages**: repositório → Settings → Pages → branch `main`, pasta raiz.
- **Netlify**: arrastar a pasta do projeto para o painel, ou conectar o
  repositório (sem comando de build, pasta de publicação = raiz).
- **Render**: novo *Static Site* a partir do repositório, sem build command.

## O que falta para virar produção

Esta é uma página de exemplo. Para a cliente usar de verdade, falta:

1. **Backend** — API simples para listar, criar e excluir posts
   (ex.: Flask ou Node, reaproveitando o padrão do painel da SL Presents).
   No código, o ponto de troca são as funções `carregarPosts` (página
   pública, `assets/js/vitrine.js`) e `carregarPosts`/`salvarPosts` (admin,
   `assets/js/admin.js`).
2. **Banco de dados** — tabela de posts (foto, legenda, data).
3. **Armazenamento de imagens** — enviar a foto para um storage no servidor
   (ex.: Supabase Storage, Cloudinary ou disco do servidor), em vez de guardar
   em base64 no navegador.
4. **Login real** — autenticação no servidor, com senha só da Graziela,
   sessão segura e proteção das rotas de postar/excluir.
5. **Conteúdo real** — foto dela na seção “Sobre”, textos revisados com ela
   e os posts de exemplo substituídos pelos posts verdadeiros.
6. **Domínio próprio** (opcional) — apontar um domínio dela para a hospedagem.

## Estrutura

```
index.html                  página pública (só visitante: ver, curtir, comentar)
admin.html                  área separada de postar (endereço direto, noindex)
assets/css/style.css        estilos (mobile-first, paleta oficial da marca)
assets/js/vitrine.js        vitrine pública: feed, abrir post, curtir, comentar
Login de demonstração: entregue pessoalmente pelo Alisson ao cliente.
assets/img/logo-topo.png    sublogo horizontal (topo; creme aprofundado
                            para leitura em fundo claro)
assets/img/logo-principal.png  logo principal (reserva, fundo claro)
assets/img/logo-rodape.png  logo creme antigo (extração cortada, não usado)
assets/img/logo-rodape-completa.png  logo completo do rodapé, com respiro
                            (recolorido do principal para fundo escuro)
assets/img/logo-circular.png   sublogo circular (seção "sobre")
assets/img/simbolo.png      símbolo da marca (favicon e marca d'água)
README.md                   este arquivo
```

Os PNGs foram extraídos do PDF da identidade em alta resolução, com fundo
transparente. No `logo-topo.png` e no `logo-circular.png`, o creme clarinho do
"Nogueira" foi aprofundado para um tom derivado legível em fundo claro; o
logo principal está nas cores originais. O logo do rodapé
(`logo-rodape-completa.png`) foi gerado do principal, recolorido para o
fundo escuro (terracota vira creme quente, creme vira branco) e com respiro
transparente ao redor, porque a extração anterior (`logo-rodape.png`) estava
cortada nas bordas. Os logos exibidos na página vão embutidos como data URI
no `index.html`.

## Central de novidades do painel

O sino no topo do `admin.html` mostra as melhorias para o dono do negócio, com selo de não lidas (estado guardado no navegador). Para anunciar uma melhoria nova, adicione um item no topo da lista `novidades` em `assets/js/novidades.js`, com um `id` novo e único, data, título, texto simples e `comoUsar`. O selo acende sozinho para quem ainda não viu.

## Agenda completa (15/12/2026)

`assets/js/nicho-plus.js` (página pública + painel, nas cores da identidade):
confirmação/lembrete WhatsApp com mensagem pronta no painel, lista de espera
pública sem vaga, avaliação pós-atendimento com aprovação no painel
(exemplo sinalizado, nenhum depoimento inventado), sinal Pix configurável
por ela (nenhuma chave vem preenchida), FAQ da primeira sessão e ficha da
paciente com evolução por sessão. Demonstração em localStorage; versão
oficial pede backend/LGPD para dados de saúde.
