# 🧬 Receita para recriar: SK Jurídico HTML

_Gerada sem IA, lendo 75 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** SK Jurídico HTML
- **Partes de código:** 52 (1 tela, 43 logica, 0 servidor, 0 dados, 8 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** nenhuma

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-codigo.js       ← logica (era js/01-codigo.js)
js/15-jszip-min.js    ← lib/jszip.min.js (era js/02-jszip-min.js)
js/20-ia.js           ← js/10-ia.js (era js/04-ia.js)
js/25-segredos.js     ← js/lib/segredos.js (era js/05-segredos.js)
js/30-nuvem-embutida.js← js/nuvem-embutida.js (era js/06-nuvem-embutida.js)
js/35-nuvem-neon.js   ← js/lib/nuvem-neon.js (era js/07-nuvem-neon.js)
js/40-conta-neon-embutida.js← js/conta-neon-embutida.js (era js/08-conta-neon-embutida.js)
js/45-conta-neon.js   ← js/lib/conta-neon.js (era js/09-conta-neon.js)
js/50-reconhecer.js   ← js/lib/reconhecer.js (era js/10-reconhecer.js)
js/55-online.js       ← js/12-online.js (era js/11-online.js)
js/60-nuvem.js        ← js/13-nuvem.js (era js/12-nuvem.js)
js/65-entrada.js      ← js/14-entrada.js (era js/13-entrada.js)
js/70-banco.js        ← js/17-banco.js (era js/14-banco.js)
js/75-saldo-comum.js  ← js/lib/saldo-comum.js (era js/15-saldo-comum.js)
js/80-saldo.js        ← js/11-saldo.js (era js/16-saldo.js)
js/85-voz.js          ← js/12-voz.js (era js/17-voz.js)
js/90-internet.js     ← js/16-internet.js (era js/18-internet.js)
js/91-drive.js        ← js/22-drive.js (era js/19-drive.js)
js/92-importar.js     ← js/15-importar.js (era js/20-importar.js)
js/93-texto.js        ← js/18-texto.js (era js/21-texto.js)
js/94-regras.js       ← js/25-regras.js (era js/22-regras.js)
js/95-motor.js        ← js/21-motor.js (era js/23-motor.js)
js/96-processar.js    ← js/20-processar.js (era js/24-processar.js)
js/97-editor.js       ← js/30-editor.js (era js/25-editor.js)
js/98-docx.js         ← js/35-docx.js (era js/26-docx.js)
js/98-conversa.js     ← js/40-conversa.js (era js/27-conversa.js)
js/98-voz-conversa.js ← js/42-voz-conversa.js (era js/28-voz-conversa.js)
js/98-clientes.js     ← js/45-clientes.js (era js/29-clientes.js)
js/98-bd.js           ← js/19-bd.js (era js/30-bd.js)
js/98-documentos.js   ← js/50-documentos.js (era js/31-documentos.js)
js/98-github.js       ← js/52-github.js (era js/32-github.js)
js/98-biblioteca.js   ← js/55-biblioteca.js (era js/33-biblioteca.js)
js/98-restaurar.js    ← js/56-restaurar.js (era js/34-restaurar.js)
js/98-playground-replit.js← js/lib/playground-replit.js (era js/35-playground-replit.js)
js/98-codigos.js      ← js/60-codigos.js (era js/36-codigos.js)
js/98-ferramentas.js  ← js/70-ferramentas.js (era js/37-ferramentas.js)
js/98-config.js       ← js/80-config.js (era js/38-config.js)
js/98-codigo.js       ← logica (era js/40-codigo.js)
js/98-tema.js         ← js/tema.js (era js/41-tema.js)
js/98-codigo.js       ← logica (era js/42-codigo.js)
js/98-janela-pc.js    ← js/janela-pc.js (era js/43-janela-pc.js)
js/98-hub.js          ← SK-Juridico-um-arquivo-10-12-X-modular — SK-Juridico-um-arquivo-10-12- (era hub.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/01-codigo.js` | `js/10-codigo.js` | logica | desligar, rol | — |
| 2 | `js/02-jszip-min.js` | `js/15-jszip-min.js` | logica | lib/jszip.min.js | — |
| 3 | `js/03-core.js` | css/app.css | logica | js/00-core.js | — |
| 4 | `js/04-ia.js` | `js/20-ia.js` | logica | js/10-ia.js | — |
| 5 | `js/05-segredos.js` | `js/25-segredos.js` | logica | js/lib/segredos.js | — |
| 6 | `js/06-nuvem-embutida.js` | `js/30-nuvem-embutida.js` | logica | js/nuvem-embutida.js | — |
| 7 | `js/07-nuvem-neon.js` | `js/35-nuvem-neon.js` | logica | js/lib/nuvem-neon.js | — |
| 8 | `js/08-conta-neon-embutida.js` | `js/40-conta-neon-embutida.js` | logica | js/conta-neon-embutida.js | — |
| 9 | `js/09-conta-neon.js` | `js/45-conta-neon.js` | logica | js/lib/conta-neon.js | — |
| 10 | `js/10-reconhecer.js` | `js/50-reconhecer.js` | logica | js/lib/reconhecer.js | 03-estilo.css |
| 11 | `js/11-online.js` | `js/55-online.js` | logica | js/12-online.js | — |
| 12 | `js/12-nuvem.js` | `js/60-nuvem.js` | logica | js/13-nuvem.js | — |
| 13 | `js/13-entrada.js` | `js/65-entrada.js` | logica | js/14-entrada.js | — |
| 14 | `js/14-banco.js` | `js/70-banco.js` | logica | js/17-banco.js | — |
| 15 | `js/15-saldo-comum.js` | `js/75-saldo-comum.js` | logica | js/lib/saldo-comum.js | — |
| 16 | `js/16-saldo.js` | `js/80-saldo.js` | logica | js/11-saldo.js | — |
| 17 | `js/17-voz.js` | `js/85-voz.js` | logica | js/12-voz.js | — |
| 18 | `js/18-internet.js` | `js/90-internet.js` | logica | js/16-internet.js | — |
| 19 | `js/19-drive.js` | `js/91-drive.js` | logica | js/22-drive.js | — |
| 20 | `js/20-importar.js` | `js/92-importar.js` | logica | js/15-importar.js | — |
| 21 | `js/21-texto.js` | `js/93-texto.js` | logica | js/18-texto.js | — |
| 22 | `js/22-regras.js` | `js/94-regras.js` | logica | js/25-regras.js | — |
| 23 | `js/23-motor.js` | `js/95-motor.js` | logica | js/21-motor.js | — |
| 24 | `js/24-processar.js` | `js/96-processar.js` | logica | js/20-processar.js | — |
| 25 | `js/25-editor.js` | `js/97-editor.js` | logica | js/30-editor.js | 04-estilo.css |
| 26 | `js/26-docx.js` | `js/98-docx.js` | logica | js/35-docx.js | — |
| 27 | `js/27-conversa.js` | `js/98-conversa.js` | logica | js/40-conversa.js | — |
| 28 | `js/28-voz-conversa.js` | `js/98-voz-conversa.js` | logica | js/42-voz-conversa.js | — |
| 29 | `js/29-clientes.js` | `js/98-clientes.js` | logica | js/45-clientes.js | — |
| 30 | `js/30-bd.js` | `js/98-bd.js` | logica | js/19-bd.js | — |
| 31 | `js/31-documentos.js` | `js/98-documentos.js` | logica | js/50-documentos.js | — |
| 32 | `js/32-github.js` | `js/98-github.js` | logica | js/52-github.js | — |
| 33 | `js/33-biblioteca.js` | `js/98-biblioteca.js` | logica | js/55-biblioteca.js | — |
| 34 | `js/34-restaurar.js` | `js/98-restaurar.js` | logica | js/56-restaurar.js | — |
| 35 | `js/35-playground-replit.js` | `js/98-playground-replit.js` | logica | js/lib/playground-replit.js | 05-estilo.css, 06-estilo.css, 07-estilo.css, 08-estilo.css |
| 36 | `js/36-codigos.js` | `js/98-codigos.js` | logica | js/60-codigos.js | — |
| 37 | `js/37-ferramentas.js` | `js/98-ferramentas.js` | logica | js/70-ferramentas.js | — |
| 38 | `js/38-config.js` | `js/98-config.js` | logica | js/80-config.js | — |
| 39 | `js/39-app.js` | css/app.css | logica | js/99-app.js | — |
| 40 | `js/40-codigo.js` | `js/98-codigo.js` | logica | — | — |
| 41 | `js/41-tema.js` | `js/98-tema.js` | logica | js/tema.js | — |
| 42 | `js/42-codigo.js` | `js/98-codigo.js` | logica | — | — |
| 43 | `js/43-janela-pc.js` | `js/98-janela-pc.js` | logica | js/janela-pc.js | — |
| 44 | `hub.html` | `js/98-hub.js` | tela | SK-Juridico-um-arquivo-10-12-X-modular — SK-Juridico-um-arquivo-10-12-X-modular | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 45 | `css/01-estilo.css` | css/app.css | estilo | — | — |
| 46 | `css/02-estilo.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 47 | `css/03-estilo.css` | css/app.css | estilo | — | — |
| 48 | `css/04-estilo.css` | css/app.css | estilo | — | — |
| 49 | `css/05-estilo.css` | css/app.css | estilo | — | — |
| 50 | `css/06-estilo.css` | css/app.css | estilo | — | — |
| 51 | `css/07-estilo.css` | css/app.css | estilo | ' + k + ' | — |
| 52 | `css/08-estilo.css` | css/app.css | estilo | — | — |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "SK Jurídico HTML" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-codigo.js` (era `js/01-codigo.js`, 1 linhas)

```text
Crie js/10-codigo.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-jszip-min.js` (era `js/02-jszip-min.js`, 15 linhas)

```text
Crie js/15-jszip-min.js. Ele faz: lib/jszip.min.js.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-ia.js` (era `js/04-ia.js`, 280 linhas)

```text
Crie js/20-ia.js. Ele faz: js/10-ia.js.
No app original ele tinha estas funções/partes: cfg, salvar, sistemaBase, textoDeErro, gFetch, corpoGemini, gemini, groq, ollamaPedir, ollama, ollamaInfo, compat, claude, modelosOpenRouter, temChaveDe, gerar, gerarUm, modelos.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://api.anthropic.com/v1/messages, https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-segredos.js` (era `js/05-segredos.js`, 49 linhas)

```text
Crie js/25-segredos.js. Ele faz: js/lib/segredos.js.
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-nuvem-embutida.js` (era `js/06-nuvem-embutida.js`, 13 linhas)

```text
Crie js/30-nuvem-embutida.js. Ele faz: js/nuvem-embutida.js.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-nuvem-neon.js` (era `js/07-nuvem-neon.js`, 77 linhas)

```text
Crie js/35-nuvem-neon.js. Ele faz: js/lib/nuvem-neon.js.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-conta-neon-embutida.js` (era `js/08-conta-neon-embutida.js`, 18 linhas)

```text
Crie js/40-conta-neon-embutida.js. Ele faz: js/conta-neon-embutida.js.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-conta-neon.js` (era `js/09-conta-neon.js`, 248 linhas)

```text
Crie js/45-conta-neon.js. Ele faz: js/lib/conta-neon.js.
No app original ele tinha estas funções/partes: ativa, conn, sessao, guardarSessao, traduzir, sk_, chamar, token, lista, pega, grava, trazerPrefs, mandarPrefs, b64, deB64, cadeado, trazerChaves, mandarChaves.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-reconhecer.js` (era `js/10-reconhecer.js`, 128 linhas)

```text
Crie js/50-reconhecer.js. Ele faz: js/lib/reconhecer.js.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-online.js` (era `js/11-online.js`, 125 linhas)

```text
Crie js/55-online.js. Ele faz: js/12-online.js.
No app original ele tinha estas funções/partes: conta, ligado, neon, conn, limpaCache, nLista, nPega, nGrava, linhaDe, pendente, subirPendentes, liberar, subirOQueSoTemAqui, ocupa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-nuvem.js` (era `js/12-nuvem.js`, 395 linhas)

```text
Crie js/60-nuvem.js. Ele faz: js/13-nuvem.js.
No app original ele tinha estas funções/partes: MCK, lerMC, gravarMC, SQL_TABELAS, sqlCerto, temEmb, secreta, cfg, sessao, tipoNuvem, neonConn, ehNeon, logado, ligada, traduzir, auth, guardarSessao, token.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-entrada.js` (era `js/13-entrada.js`, 145 linhas)

```text
Crie js/65-entrada.js. Ele faz: js/14-entrada.js.
No app original ele tinha estas funções/partes: conferirEmail, dentro, comConta, precisa, mostrar, msg, campos, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-banco.js` (era `js/14-banco.js`, 129 linhas)

```text
Crie js/70-banco.js. Ele faz: js/17-banco.js.
No app original ele tinha estas funções/partes: data, tabelas, linkSql, abrir, conferir, verLinhas, verConteudo, perguntar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-saldo-comum.js` (era `js/15-saldo-comum.js`, 100 linhas)

```text
Crie js/75-saldo-comum.js. Ele faz: js/lib/saldo-comum.js.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-saldo.js` (era `js/16-saldo.js`, 49 linhas)

```text
Crie js/80-saldo.js. Ele faz: js/11-saldo.js.
No app original ele tinha estas funções/partes: modeloDe, tok, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-voz.js` (era `js/17-voz.js`, 230 linhas)

```text
Crie js/85-voz.js. Ele faz: js/12-voz.js.
No app original ele tinha estas funções/partes: noPC, cfg, audioFrancisco, francisco, limpar, pedacos, wav, audioGemini, parar, vozesNaturais, nat, falar, fim, usarGravador, transcrever, ditarGravando, nivel, umaFala.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-internet.js` (era `js/18-internet.js`, 53 linhas)

```text
Crie js/90-internet.js. Ele faz: js/16-internet.js.
No app original ele tinha estas funções/partes: cfg, buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-drive.js` (era `js/19-drive.js`, 89 linhas)

```text
Crie js/91-drive.js. Ele faz: js/22-drive.js.
No app original ele tinha estas funções/partes: cfg, salvar, configurado, conectar, api, pasta, enviar, listar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-importar.js` (era `js/20-importar.js`, 62 linhas)

```text
Crie js/92-importar.js. Ele faz: js/15-importar.js.
No app original ele tinha estas funções/partes: pdf, docx, rtf, htmlParaTexto, lerArquivo, escolher.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-texto.js` (era `js/21-texto.js`, 79 linhas)

```text
Crie js/93-texto.js. Ele faz: js/18-texto.js.
No app original ele tinha estas funções/partes: inline, mdParaHtml, cel, htmlParaTexto, limparHtml, andar, textoParaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-regras.js` (era `js/22-regras.js`, 162 linhas)

```text
Crie js/94-regras.js. Ele faz: js/25-regras.js.
No app original ele tinha estas funções/partes: adicionarPacote, tirarRepetidas, carregar, paraIA, textoMotor, eEditado, ligarMotor, pintarSel, mostrar, montar, exportar, pintar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-motor.js` (era `js/23-motor.js`, 74 linhas)

```text
Crie js/95-motor.js. Ele faz: js/21-motor.js.
No app original ele tinha estas funções/partes: editado, atual, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-processar.js` (era `js/24-processar.js`, 158 linhas)

```text
Crie js/96-processar.js. Ele faz: js/20-processar.js.
No app original ele tinha estas funções/partes: montar, pintarAcoes, conta, receber, tentar, executar, andamento, podar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-editor.js` (era `js/25-editor.js`, 135 linhas)

```text
Crie js/97-editor.js. Ele faz: js/30-editor.js.
No app original ele tinha estas funções/partes: montar, voltarSelecao, estilizar, marcarMudou, html, texto, nomeArquivo, paginaHtml, abrir, salvar, iaNaSelecao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-docx.js` (era `js/26-docx.js`, 198 linhas)

```text
Crie js/98-docx.js. Ele faz: js/35-docx.js.
No app original ele tinha estas funções/partes: tamanhoMeioPonto, run, runs, paragrafo, alinhamento, corpo, bloco, filhos, despeja, timbrados, gerarComModelo, gerar, parTimbre, escolher, baixar, importarModelo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-conversa.js` (era `js/27-conversa.js`, 168 linhas)

```text
Crie js/98-conversa.js. Ele faz: js/40-conversa.js.
No app original ele tinha estas funções/partes: nova, montar, pintarAssunto, definirContexto, pintarContexto, listar, pintar, guardar, enviar, escutar, alternarModoVoz, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-voz-conversa.js` (era `js/28-voz-conversa.js`, 220 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: js/42-voz-conversa.js.
No app original ele tinha estas funções/partes: ACOES_MOTOR, regrasAcoes, cfgConv, salvarCfg, contexto, sistema, abrir, pintarVozes, mostrarVoz, mini, fechar, mudar, bolha, tocou, pararRec, ouvir, enviarAgora, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-clientes.js` (era `js/29-clientes.js`, 185 linhas)

```text
Crie js/98-clientes.js. Ele faz: js/45-clientes.js.
No app original ele tinha estas funções/partes: abrirDB, req, todos, guardar, apagar, modelos, adv, dataExtenso, preencher, emHtml, montar, carregar, pintarLista, abrirFicha, lerFicha, salvarFicha, gerarDoc, ligarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-bd.js` (era `js/30-bd.js`, 321 linhas)

```text
Crie js/98-bd.js. Ele faz: js/19-bd.js.
No app original ele tinha estas funções/partes: masc, conn, ligado, criarTabelas, fila, porFila, aplicar, mandar, esvaziar, normal, clientesLocais, acharCliente, djen, datajud, b64, deB64, chaveDe, trancar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-documentos.js` (era `js/31-documentos.js`, 88 linhas)

```text
Crie js/98-documentos.js. Ele faz: js/50-documentos.js.
No app original ele tinha estas funções/partes: nomeArq, montar, casa, pintar, item, acao, backup, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-github.js` (era `js/32-github.js`, 115 linhas)

```text
Crie js/98-github.js. Ele faz: js/52-github.js.
No app original ele tinha estas funções/partes: b64, explicar, pedir, fim, repoPronto, guardarArquivo, enviar, puxar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-biblioteca.js` (era `js/33-biblioteca.js`, 89 linhas)

```text
Crie js/98-biblioteca.js. Ele faz: js/55-biblioteca.js.
No app original ele tinha estas funções/partes: montar, pintarModelos, pintarEmentas, acao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-restaurar.js` (era `js/34-restaurar.js`, 57 linhas)

```text
Crie js/98-restaurar.js. Ele faz: js/56-restaurar.js.
No app original ele tinha estas funções/partes: lerArquivo, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-playground-replit.js` (era `js/35-playground-replit.js`, 200 linhas)

```text
Crie js/98-playground-replit.js. Ele faz: js/lib/playground-replit.js.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, documento, doZip, pasta, junta, achar, abrir, aviso, guardarLocal, abas, info.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-codigos.js` (era `js/36-codigos.js`, 137 linhas)

```text
Crie js/98-codigos.js. Ele faz: js/60-codigos.js.
No app original ele tinha estas funções/partes: humano, tipoDe, chaveDe, jaTem, tirarRepetidos, ant, playground, montar, guarda, carregar, pintar, abrir, modo, rodar, fechar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-ferramentas.js` (era `js/37-ferramentas.js`, 160 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: js/70-ferramentas.js.
No app original ele tinha estas funções/partes: montar, meus, abre, nuvem, lerTexto, pintarMeus, abrirMeu, passarChave, tenta, carregarJS, por, abrir, mandarAIStudio, enviar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-config.js` (era `js/38-config.js`, 323 linhas)

```text
Crie js/98-config.js. Ele faz: js/80-config.js.
No app original ele tinha estas funções/partes: montar, pintarOutra, salvarO, pintarProv, salvarDr, preencherOl, olMsg, mostra, pega, rodarProg, msg, ensina, manda, espera, bindCp, pintarCat, guardarChave, linkBusca.
Ele chamava estes endereços: ollama/, ollama/faxina-termux.sh, ollama/faxina-pc.bat, ollama/arrumar-tudo-termux.sh, ollama/arrumar-tudo-pc.bat, ollama/consertar-ollama-termux.sh, ollama/consertar-ollama-pc.bat, kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-codigo.js` (era `js/40-codigo.js`, 5 linhas)

```text
Crie js/98-codigo.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-tema.js` (era `js/41-tema.js`, 46 linhas)

```text
Crie js/98-tema.js. Ele faz: js/tema.js.
No app original ele tinha estas funções/partes: ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-codigo.js` (era `js/42-codigo.js`, 1 linhas)

```text
Crie js/98-codigo.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-janela-pc.js` (era `js/43-janela-pc.js`, 22 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: js/janela-pc.js.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-hub.js` (era `hub.html`, 81 linhas)

```text
Crie js/98-hub.js. Ele faz: SK-Juridico-um-arquivo-10-12-X-modular — SK-Juridico-um-arquivo-10-12-X-modular.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-codigo.js, js/15-jszip-min.js, js/20-ia.js, js/25-segredos.js, js/30-nuvem-embutida.js, js/35-nuvem-neon.js, js/40-conta-neon-embutida.js, js/45-conta-neon.js, js/50-reconhecer.js, js/55-online.js, js/60-nuvem.js, js/65-entrada.js, js/70-banco.js, js/75-saldo-comum.js, js/80-saldo.js, js/85-voz.js, js/90-internet.js, js/91-drive.js, js/92-importar.js, js/93-texto.js, js/94-regras.js, js/95-motor.js, js/96-processar.js, js/97-editor.js, js/98-docx.js, js/98-conversa.js, js/98-voz-conversa.js, js/98-clientes.js, js/98-bd.js, js/98-documentos.js, js/98-github.js, js/98-biblioteca.js, js/98-restaurar.js, js/98-playground-replit.js, js/98-codigos.js, js/98-ferramentas.js, js/98-config.js, js/98-codigo.js, js/98-tema.js, js/98-codigo.js, js/98-janela-pc.js, js/98-hub.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
