/* js/80-config.js */
/* =========================================================================
   Assistente JurÃ­dico â€” 80-config.js
   âš™ï¸ Chave da IA (Gemini grÃ¡tis + Groq de reserva), voz, seus dados e regras
   do escritÃ³rio (a IA segue sempre). Tudo fica sÃ³ neste aparelho.
   ========================================================================= */
(function (J) {
  'use strict';
  let painel;
  const $ = (s) => J.$(s, painel);

  function montar(el) {
    painel = el;
    const c = J.ia.cfg(), v = J.voz.cfg(), p = J.pref.get('perfil', {});
    el.innerHTML =
      '<div class="cartao"><h2>ðŸ¤– Qual IA usar</h2><select id="cf-provedor"><option value="gemini">âœ¨ Gemini (grÃ¡tis com chave; faz ðŸŒ pesquisa) â€” recomendado</option><option value="monica">ðŸŸ£ Monica (a chave de API comprada em platform.monica.im)</option><option value="perplexity">ðŸ”Ž Perplexity (pesquisa e traz as FONTES â€” bom para o jurÃ­dico)</option><option value="openrouter">ðŸ”€ OpenRouter (uma chave, centenas de IAs; tem grÃ¡tis)</option><option value="claude">ðŸŸ  Claude (Anthropic â€” pago, muito bom em texto jurÃ­dico)</option><option value="openai">ðŸŸ¢ OpenAI / ChatGPT (pago)</option><option value="groq">âš¡ Groq (grÃ¡tis, rÃ¡pida)</option><option value="ollama">ðŸ¦™ Ollama (no seu computador â€” grÃ¡tis, sem internet)</option><option value="compat">ðŸ”Œ Outra IA compatÃ­vel (endereÃ§o prÃ³prio)</option></select>' +
      '<p class="peq mut" style="margin:6px 0 0">As chaves ficam <b>sÃ³ neste aparelho</b>. Nunca mande chave para ninguÃ©m (nem para a IA).</p>' +
      '<div id="cf-outra" hidden style="margin-top:10px"></div>' +
      '<label class="peq" style="display:block;margin-top:8px"><input type="checkbox" id="cf-reserva2"> se a IA escolhida falhar, usar o Gemini (ou a Groq) de reserva</label>' +
      '<label class="peq" style="display:block;margin-top:6px"><input type="checkbox" id="cf-revezar"> ðŸ” <b>Revezamento:</b> se a IA escolhida falhar (limite, sem crÃ©dito), passar sozinho para a prÃ³xima que tem chave</label>' +
      '<label class="peq" style="display:block;margin-top:4px">Ordem do revezamento (a primeira Ã© a mais barata):<input type="text" id="cf-ordem" placeholder="gemini, groq, claude, openrouter, openai, monica" style="width:100%"></label>' +
      '<div id="cf-ollama" hidden style="margin-top:10px"><p class="peq mut">Precisa do Ollama instalado e ligado no computador (a lhama ðŸ¦™ perto do relÃ³gio). Funciona no programa .exe.</p>' +
      '<details class="peq"><summary>ðŸ“± Usar o Ollama do celular (Termux)</summary><p>No Termux, ligue o Ollama assim (deixa o app conversar com ele):</p><div class="linha"><code style="flex:1;word-break:break-all">OLLAMA_ORIGINS="*" ollama serve</code><button class="bt mini" id="cf-ol-cp">ðŸ“‹</button></div><p class="mut">Deixe o Termux aberto e toque em ðŸ§ª Testar o Ollama aqui embaixo. Se o Android fechar o Termux, rode antes: <code>termux-wake-lock</code></p></details>' +
      '<label class="campo" for="cf-ol-modelo">Modelo (o "cÃ©rebro")</label><div class="linha"><select id="cf-ol-modelo" class="cresce"></select><button class="bt mini" id="cf-ol-ver">ðŸ”„ Ver os do computador</button></div>' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-ol-testar">ðŸ§ª Testar o Ollama</button><button class="bt" id="cf-ol-diag">ðŸ©º DiagnÃ³stico</button></div><div id="cf-ol-msg" class="peq" style="margin-top:6px"></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>ðŸ§° Arrumar tudo (celular e PC)</h2><p class="peq">Um programinha sÃ³ que <b>verifica o que foi apagado e instala o que falta</b> (Ollama, Python, voz Francisco/edge-tts, Node, pnpm, uv, ttyd), <b>testa cada modelo do Ollama</b>, liga o Ollama e a voz, e salva o <b>relatorio-arrumar-tudo.txt</b> na pasta Downloads. NÃ£o apaga nada.</p>' +
      '<p class="peq">ðŸ“± <b>Celular:</b> baixe e digite no Termux: <code>bash ~/storage/downloads/arrumar-tudo-termux.sh</code></p><p class="peq">ðŸ’» <b>PC:</b> baixe e dÃª dois cliques no <b>arrumar-tudo-pc.bat</b>.</p>' +
      '<div class="linha"><button class="bt forte" id="cf-at-rodar">â–¶ Executar agora</button></div><div id="cf-at-msg" class="peq" style="margin-top:6px"></div><pre id="cf-at-saida" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre><div class="linha" hidden><input id="cf-at-ent" class="cresce" placeholder="digite aqui (ex.: CONFIRMO)"><button class="bt mini" id="cf-at-env">Enviar â†µ</button></div>' +
      '<details style="margin-top:6px"><summary class="peq">â¬‡ Baixar o programinha (se preferir rodar na mÃ£o)</summary><div class="linha"><button class="bt" id="cf-at-sh">â¬‡ Celular (Termux)</button><button class="bt" id="cf-at-bat">â¬‡ PC</button></div></details></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>ðŸ§¹ Faxina (celular e PC)</h2><p class="peq">Mostra o que mais ocupa espaÃ§o, acha <b>arquivos repetidos</b> (fica 1 cÃ³pia de cada) e <b>instaladores velhos</b> (fica o mais novo), e limpa cache. <b>SÃ³ apaga se vocÃª digitar CONFIRMO.</b> A lista do que saiu fica no <b>relatorio-faxina.txt</b> em Downloads.</p>' +
      '<div class="linha"><button class="bt forte" id="cf-fx-rodar">â–¶ Executar a faxina</button><button class="bt" id="cf-fx-app">ðŸ“¦ Quanto este app ocupa</button></div><div id="cf-fx-msg" class="peq" style="margin-top:6px"></div>' + '<pre id="cf-fx-saida" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre><div class="linha" hidden><input id="cf-fx-ent" class="cresce" placeholder="digite aqui (ex.: CONFIRMO)"><button class="bt mini" id="cf-fx-env">Enviar â†µ</button></div>' +
      '<details style="margin-top:6px"><summary class="peq">â¬‡ Baixar a faxina (para rodar na mÃ£o)</summary><div class="linha"><button class="bt" id="cf-fx-sh">â¬‡ Celular: bash ~/storage/downloads/faxina-termux.sh</button><button class="bt" id="cf-fx-bat">â¬‡ PC</button></div></details></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>ðŸ’» Faxina do computador (sem .bat)</h2><p class="peq">Funciona <b>dentro do programa do SK para PC</b>: ver espaÃ§o, achar repetidos, quarentena (nada Ã© apagado), devolver, limpar temporÃ¡rios, backup para o HD. SÃ³ apaga de vez com <b>CONFIRMO</b>. DÃ¡ para controlar tudo <b>pelo celular</b> no mesmo Wi-Fi.</p>' +
      '<div id="cf-pc-local"><div class="linha"><button class="bt forte" data-fx="analisar">ðŸ“Š Ver o espaÃ§o</button><button class="bt" data-fx="repetidos">ðŸ” Achar repetidos</button><button class="bt" data-fx="quarentena">ðŸ“¦ Mandar p/ quarentena</button><button class="bt" data-fx="devolver">â†© Devolver tudo</button><button class="bt" data-fx="temporarios">ðŸ§¹ TemporÃ¡rios</button><button class="bt" id="cf-pc-bk">ðŸ’¾ Backup</button></div>' +
      '<div class="linha"><input id="cf-pc-conf" class="cresce" placeholder="digite CONFIRMO para apagar de vez"><button class="bt" data-fx="esvaziar">ðŸ—‘ Esvaziar quarentena</button></div>' +
      '<div class="linha"><button class="bt" id="cf-pc-cel">ðŸ“± Controlar pelo celular</button></div></div>' +
      '<div id="cf-pc-remoto" hidden><p class="peq">ðŸ“± No PC, abra o programa do SK e aperte <b>ðŸ“± Controlar pelo celular</b>. Ele mostra o endereÃ§o e o cÃ³digo. Escreva o endereÃ§o aqui:</p><div class="linha"><input id="cf-pc-ip" class="cresce" placeholder="ex.: 192.168.0.10"><button class="bt forte" id="cf-pc-abrir">Abrir o painel do PC</button></div></div>' +
      '<pre id="cf-pc-out" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre></div>' +
      '<details style="margin-top:8px"><summary class="peq">ðŸ”§ SÃ³ consertar o Ollama (versÃ£o curta)</summary>' +
      '<p class="peq">ðŸ“± <b>Celular:</b> baixe e rode no Termux: <code>bash ~/storage/downloads/consertar-ollama-termux.sh</code></p>' +
      '<p class="peq">ðŸ’» <b>PC:</b> baixe e dÃª dois cliques no <b>consertar-ollama-pc.bat</b>.</p>' +
      '<p class="peq">Os dois salvam o <b>relatorio-ollama.txt</b> na pasta Downloads: se continuar com erro, mande para o Claude.</p>' +
      '<div class="linha"><button class="bt" id="cf-ol-sh">â¬‡ Para o celular (Termux)</button><button class="bt" id="cf-ol-bat">â¬‡ Para o PC</button></div></details>' +
      '<details style="margin-top:8px"><summary class="peq">ðŸ“š Baixar um modelo (jÃ¡ explicado)</summary><div id="cf-ol-cat" class="lista" style="margin-top:6px"></div></details></div></div>' +
      '<div class="cartao" id="cf-cartao-chave"><h2>ðŸ”‘ Chave da IA (Gemini)</h2>' +
      '<p class="peq mut">Gemini: grÃ¡tis em <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> (comeÃ§a com AIzaâ€¦ ou AQ.â€¦). A chave fica sÃ³ neste aparelho. Nunca mande a chave para ninguÃ©m.</p>' +
      '<label class="campo" for="cf-chave">Chave do Gemini</label><div class="linha"><input type="password" id="cf-chave" class="cresce" autocomplete="off" spellcheck="false" placeholder="AIzaâ€¦ ou AQ.â€¦"><button class="bt mini" id="cf-ver">ðŸ‘</button></div>' +
      '<label class="campo" for="cf-modelo">Modelo</label><div class="linha"><select id="cf-modelo" class="cresce"><option value="">AutomÃ¡tico (o melhor que estiver ligado)</option></select><button class="bt mini" id="cf-buscar">â†» Buscar modelos</button></div>' +
      '<details style="margin-top:10px"><summary class="peq">Reserva: Groq (grÃ¡tis) â€” usada quando o Gemini estiver no limite</summary>' +
      '<p class="peq mut">Chave grÃ¡tis em <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a> (comeÃ§a com gsk_).</p><input type="password" id="cf-groq" autocomplete="off" spellcheck="false" placeholder="gsk_â€¦">' +
      '<label class="peq"><input type="checkbox" id="cf-reserva"> trocar sozinho para a Groq quando o Gemini falhar</label></details>' +
      '<div class="linha" style="margin-top:10px"><button class="bt forte" id="cf-salvar">ðŸ’¾ Salvar chave</button><button class="bt" id="cf-testar">ðŸ§ª Testar</button><span id="cf-teste" class="peq"></span></div></div>' +

      '<div class="cartao"><h2>ðŸŒ Pesquisa na internet (para qualquer IA)</h2><p class="peq mut">O Gemini pesquisa sozinho. Para o ðŸ¦™ Ollama, a Groq, o Claude e as outras pesquisarem, escolha um serviÃ§o de busca e cole a chave dele (todos tÃªm uso grÃ¡tis). Depois Ã© sÃ³ marcar ðŸŒ no âš¡ Processar ou na ðŸ’¬ Conversa. Dica: escreva no "Seu pedido" o que pesquisar.</p>' +
      '<label class="campo" for="cf-bs-tipo">ServiÃ§o de busca</label><select id="cf-bs-tipo"><option value="">â€” nenhum â€”</option>' + Object.entries(J.internet.BUSCAS).map(([k, b]) => '<option value="' + k + '">' + J.esc(b.nome) + '</option>').join('') + '</select>' +
      '<label class="campo" for="cf-bs-chave">Chave da busca <a id="cf-bs-link" target="_blank" rel="noopener" class="peq"></a></label><input type="password" id="cf-bs-chave" autocomplete="off" spellcheck="false">' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-bs-salvar">ðŸ’¾ Salvar</button><button class="bt" id="cf-bs-testar">ðŸ§ª Testar</button><span id="cf-bs-msg" class="peq"></span></div></div>' +
      '<div class="cartao"><h2>ðŸ”Š Voz</h2><p class="peq mut">A do Gemini Ã© a mais natural, mas gasta o limite da chave. A do aparelho Ã© grÃ¡tis: no PC, abra no navegador Edge para ter as vozes â­ naturais (Francisco, Antonio, Francisca); no celular, as vozes sÃ£o mais simples.</p>' +
      '<label class="campo" for="cf-motor">De onde vem a voz</label><select id="cf-motor"><option value="francisco">ðŸ—£ Francisco (grÃ¡tis â€” a voz do jurÃ­dico antigo; precisa do servidor de voz ligado)</option><option value="navegador">Voz do aparelho (grÃ¡tis) â€” no Edge do PC tem o Francisco natural</option><option value="gemini">Gemini (gasta o limite da chave)</option></select>' +
      '<div id="cf-vz-fr" hidden><p class="peq">Ã‰ a mesma voz do jurÃ­dico antigo, de graÃ§a e sem chave. Ela Ã© feita por um programinha que fica ligado no <b>Termux</b> (celular) ou no <b>PC</b>:</p><ol class="peq"><li>Uma vez sÃ³, no Termux: <code>pkg install python</code> e depois <code>pip install edge-tts</code>. No PC: instale o Python (python.org, marque "Add to PATH") e rode <code>pip install edge-tts</code>.</li><li>Baixe o programinha: <button class="bt mini" id="cf-fr-baixar">â¬‡ voz-francisco.py</button></li><li>Ligue: <code>python voz-francisco.py</code> (na pasta onde ele estÃ¡) e deixe aberto.</li></ol>' +
      '<label class="campo" for="cf-fr-voz">Qual voz</label><div class="linha"><select id="cf-fr-voz" class="cresce"><option>pt-BR-FranciscoNeural</option><option>pt-BR-AntonioNeural</option><option>pt-BR-FranciscaNeural</option><option>pt-BR-ThalitaNeural</option></select><button class="bt mini" id="cf-fr-ver">ðŸ”„ Ver todas</button></div><p class="peq" id="cf-fr-msg"></p><p class="peq mut">Se o programinha estiver desligado, o app lÃª com a voz do aparelho e avisa.</p></div>' +
      '<div id="cf-vz-gemini"><label class="campo" for="cf-voz">Voz do Gemini</label><select id="cf-voz">' + J.voz.VOZES.map((x) => '<option value="' + x.id + '">' + x.nome + '</option>').join('') + '</select></div>' +
      '<div id="cf-vz-nav" hidden><label class="campo" for="cf-voz-nav">Voz natural do navegador</label><select id="cf-voz-nav"></select><p class="peq mut" id="cf-sem-nat"></p></div>' +
      '<div class="linha" style="margin-top:10px"><button class="bt" id="cf-ouvir">â–¶ Ouvir um exemplo</button></div></div>' +

      '<div class="cartao"><h2>â˜ï¸ Google Drive (direto)</h2>' +
      '<p class="peq mut">Com isto, todo botÃ£o <b>ðŸ“¤ Mandar ao Drive</b> (Word, backup, regrasâ€¦) manda <b>direto</b> para a pasta <b>"Assistente JurÃ­dico"</b> do seu Drive â€” no celular e no computador. O app sÃ³ vÃª os arquivos que ele mesmo criou: nÃ£o mexe no resto do seu Drive.</p>' +
      '<label class="campo" for="cf-dr-id">ID do cliente do Google (Client ID)</label><input type="text" id="cf-dr-id" spellcheck="false" autocomplete="off" placeholder="1234567890-abcâ€¦.apps.googleusercontent.com">' +
      '<label class="peq" style="display:block;margin-top:6px"><input type="checkbox" id="cf-dr-usar"> usar o Drive direto nos botÃµes ðŸ“¤ (desmarcado = jeito antigo, pelo "Compartilhar")</label>' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-dr-salvar">ðŸ’¾ Salvar</button><button class="bt" id="cf-dr-testar">ðŸ”Œ Conectar e testar</button><span id="cf-dr-msg" class="peq"></span></div>' +
      '<details style="margin-top:10px"><summary class="peq"><b>Como conseguir o ID do cliente (uma vez sÃ³, grÃ¡tis)</b></summary><ol class="peq">' +
      '<li>No computador, entre em <b>console.cloud.google.com</b> com a sua conta Google.</li>' +
      '<li>LÃ¡ em cima: <b>Selecionar projeto â†’ Novo projeto</b> â†’ nome "Assistente Juridico" â†’ <b>Criar</b>.</li>' +
      '<li>Menu â˜° â†’ <b>APIs e serviÃ§os â†’ Biblioteca</b> â†’ procure <b>Google Drive API</b> â†’ <b>Ativar</b>.</li>' +
      '<li>Menu â˜° â†’ <b>APIs e serviÃ§os â†’ Tela de permissÃ£o OAuth</b> (ou "Google Auth Platform") â†’ tipo <b>Externo</b> â†’ preencha o nome do app e o seu e-mail â†’ em <b>UsuÃ¡rios de teste</b>, adicione <b>o seu prÃ³prio e-mail</b>.</li>' +
      '<li>Menu â˜° â†’ <b>APIs e serviÃ§os â†’ Credenciais â†’ Criar credenciais â†’ ID do cliente OAuth</b> â†’ tipo <b>Aplicativo da Web</b>.</li>' +
      '<li>Em <b>Origens JavaScript autorizadas</b>, clique em <b>Adicionar URI</b> e cole: <code id="cf-dr-origem"></code> <button class="bt mini" id="cf-dr-cp">ðŸ“‹</button><br>Se vocÃª usa o app em mais de um lugar, adicione todos: o programa .exe Ã© <code>http://127.0.0.1:7720</code> e <code>http://localhost:7720</code>; o APK Ã© <code>https://localhost</code>; o site Ã© o endereÃ§o dele (ex.: <code>https://seunome.github.io</code>).</li>' +
      '<li><b>Criar</b> â†’ copie o <b>ID do cliente</b> (termina em <code>.apps.googleusercontent.com</code>) e cole aqui em cima â†’ ðŸ’¾ Salvar â†’ ðŸ”Œ Conectar e testar.</li>' +
      '<li>Na 1Âª vez o Google mostra "app nÃ£o verificado": toque em <b>AvanÃ§ado â†’ Acessar (nÃ£o seguro)</b>. Ã‰ o seu prÃ³prio app, na sua conta.</li>' +
      '</ol><p class="peq mut">O ID do cliente nÃ£o Ã© senha (pode ficar no app). Ele sÃ³ funciona nos endereÃ§os que vocÃª autorizou. NÃ£o funciona abrindo o arquivo direto do computador (file://).</p></details></div>' +

      '<div class="cartao"><h2>ðŸ‘¤ Seus dados (vÃ£o nas peÃ§as)</h2>' +
      '<div class="linha"><div class="cresce"><label class="campo" for="cf-nome">Nome do advogado</label><input type="text" id="cf-nome"></div><div style="width:130px"><label class="campo" for="cf-oab">OAB nÂº</label><input type="text" id="cf-oab"></div><div style="width:80px"><label class="campo" for="cf-uf">UF</label><input type="text" id="cf-uf" maxlength="2"></div></div>' +
      '<label class="campo" for="cf-regras">Regras do escritÃ³rio (a IA segue sempre)</label><textarea id="cf-regras" style="min-height:110px" placeholder="Ex.: sempre pedir justiÃ§a gratuita; usar &quot;ExcelentÃ­ssimo&quot; por extenso; citar a Lei 8.213/91 pelo nÃºmero do artigoâ€¦"></textarea>' +
      '<label class="campo" for="cf-cab">ðŸ“„ Papel timbrado: cabeÃ§alho do Word (cada linha Ã© uma linha)</label><textarea id="cf-cab" style="min-height:70px" placeholder="Ex.: MAIKON DA ROCHA CALDEIRA Â· ADVOGADO Â· OAB/MG ___"></textarea>' +
      '<label class="campo" for="cf-rod">ðŸ“„ RodapÃ© do Word</label><textarea id="cf-rod" style="min-height:60px" placeholder="Ex.: Telefone/WhatsApp ___ Â· e-mail ___ Â· endereÃ§o ___"></textarea>' +
      '<p class="peq mut">Saem em toda pÃ¡gina do Word (â¬‡ .docx), centralizados, em letra menor. Em branco = sem timbrado.</p>' +
      '<div class="cartao" style="margin:10px 0"><h3>ðŸ“„ Meu modelo do Word (igual Ã  Replit)</h3><p class="peq mut">Importe o SEU Word com cabeÃ§alho, rodapÃ© e logotipo jÃ¡ prontos. Ao baixar uma peÃ§a (â¬‡ .docx), o texto entra no meio dele. Dica: escreva <b>{{TEXTO}}</b> numa linha do modelo para escolher onde o texto entra (o que estiver depois, como a assinatura, continua).</p>' +
      '<div id="cf-timbrados"></div><button class="bt" id="cf-tb-importar">ðŸ“¥ Importar meu .docx</button><input type="file" id="cf-tb-arq" accept=".docx" hidden></div>' +
      '<button class="bt forte" id="cf-perfil" style="margin-top:8px">ðŸ’¾ Salvar meus dados</button></div>' +

      '<div class="cartao" id="cf-nuvem"></div>' +
      '<div class="cartao"><h2>ðŸ“² Instalar e levar para outro aparelho</h2><ul class="peq">' +
      '<li><b>Celular (Chrome):</b> abra o endereÃ§o do site â†’ menu â‹® â†’ <b>Instalar app</b>.</li>' +
      '<li><b>APK:</b> no Mini SK, importe o zip deste app â†’ ðŸ“¦ APK.</li>' +
      '<li><b>Passar tudo para outro aparelho:</b> ðŸ“ Documentos â†’ ðŸ’¾ Backup de tudo â†’ no outro aparelho, ðŸ“¥ Restaurar.</li></ul>' +
      '<p class="peq mut">VersÃ£o ' + J.versao + '</p><button class="bt mini perigo" id="cf-zerar">ðŸ—‘ Apagar tudo deste aparelho</button></div>';

    // â”€â”€ qual IA â”€â”€
    const CAT = [['phi4-mini', '2,5 GB', 'Da Microsoft. Fala portuguÃªs bem. O melhor para comeÃ§ar.'], ['qwen2.5:3b', '1,9 GB', 'Muito bom em portuguÃªs e rÃ¡pido.'], ['gemma3:4b', '3,3 GB', 'Do Google. Bom em portuguÃªs; precisa de 8 GB de memÃ³ria.'], ['gemma3:1b', '0,8 GB', 'Bem leve, para PC fraco. Respostas simples.']];
    $('#cf-provedor').value = c.provedor || 'gemini';
    // â”€â”€ as outras IAs: um quadrinho com chave + modelo para a escolhida â”€â”€
    const OUTRAS = {
      openrouter: { chave: 'orChave', modelo: 'orModelo', ph: 'sk-or-â€¦', link: 'https://openrouter.ai/keys', site: 'openrouter.ai/keys', dica: 'Uma chave sÃ³ dÃ¡ acesso a centenas de IAs (Claude, GPT, Llama, DeepSeekâ€¦). Os modelos que terminam em <b>:free</b> sÃ£o grÃ¡tis. "openrouter/auto" escolhe sozinho.', lista: true },
      claude: { chave: 'clChave', modelo: 'clModelo', ph: 'sk-ant-â€¦', link: 'https://console.anthropic.com/settings/keys', site: 'console.anthropic.com', dica: 'Pago (precisa pÃ´r crÃ©dito). Modelos: claude-haiku-4-5-20251001 (rÃ¡pido e barato), claude-sonnet-4-5 (mais caprichado).' },
      openai: { chave: 'oaChave', modelo: 'oaModelo', ph: 'sk-â€¦', link: 'https://platform.openai.com/api-keys', site: 'platform.openai.com/api-keys', dica: 'Pago. Modelo bom e barato: gpt-4o-mini.' },
      groq: { chave: 'groqChave', modelo: 'groqModelo', ph: 'gsk_â€¦', link: 'https://console.groq.com/keys', site: 'console.groq.com/keys', dica: 'GrÃ¡tis e muito rÃ¡pida. Modelo: llama-3.3-70b-versatile.' },
      monica: { chave: 'moChave', modelo: 'moModelo', ph: 'a chave da Monica', link: 'https://platform.monica.im', site: 'platform.monica.im', dica: 'A chave de API da Monica (o saldo de API Ã© separado da assinatura do app). Toque em ðŸ“š para ver os modelos que a sua chave tem (Claude, GPT, Gemini, Grokâ€¦). Se nÃ£o listar, use <b>gpt-4o</b>.', listaGen: 'https://openapi.monica.im/v1' },
      perplexity: { chave: 'ppChave', modelo: 'ppModelo', ph: 'pplx-â€¦', link: 'https://www.perplexity.ai/settings/api', site: 'perplexity.ai/settings/api', dica: 'Pago (crÃ©dito de API, separado da assinatura). Pesquisa na internet e devolve as <b>fontes</b> (links) para vocÃª conferir. Modelos: sonar (barato), sonar-pro (melhor). No navegador pode ser bloqueado: no APK e no programa do PC vai direto; para testar aqui, marque o ðŸ”€ proxy grÃ¡tis.' },
      compat: { chave: 'cpChave', modelo: 'cpModelo', ph: '(se precisar)', dica: 'Qualquer IA que fale "do jeito OpenAI" (LM Studio, DeepSeek, Mistral, Togetherâ€¦). Cole o endereÃ§o que termina em <b>/v1</b>.', url: true },
    };
    function pintarOutra() {
      const prov = $('#cf-provedor').value, o = OUTRAS[prov], box = $('#cf-outra'), n = J.ia.cfg();
      box.hidden = !o; if (!o) return;
      box.innerHTML = '<p class="peq mut">' + o.dica + (o.link ? ' Chave em <a href="' + o.link + '" target="_blank" rel="noopener">' + o.site + '</a>.' : '') + '</p>' +
        (o.url ? '<label class="campo" for="cf-o-url">EndereÃ§o (termina em /v1)</label><input type="text" id="cf-o-url" spellcheck="false" placeholder="http://127.0.0.1:1234/v1" value="' + J.esc(n.cpUrl || '') + '">' : '') +
        '<label class="campo" for="cf-o-chave">Chave</label><div class="linha"><input type="password" id="cf-o-chave" class="cresce" autocomplete="off" spellcheck="false" placeholder="' + o.ph + '" value="' + J.esc(n[o.chave] || '') + '"><button class="bt mini" id="cf-o-ver">ðŸ‘</button></div>' +
        '<label class="campo" for="cf-o-modelo">Modelo</label><div class="linha"><input type="text" id="cf-o-modelo" class="cresce" spellcheck="false" list="cf-o-lista" value="' + J.esc(n[o.modelo] || '') + '">' + ((o.lista || o.listaGen) ? '<button class="bt mini" id="cf-o-buscar">' + (o.listaGen ? 'ðŸ“š Ver os modelos' : 'ðŸ“š Ver os grÃ¡tis') + '</button>' : '') + '</div><datalist id="cf-o-lista"></datalist>' +
        '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-o-salvar">ðŸ’¾ Salvar</button><button class="bt" id="cf-o-testar">ðŸ§ª Testar</button><span id="cf-o-msg" class="peq"></span></div>' +
        (/^(monica|openai|compat|perplexity)$/.test(prov) ? '<label class="peq" style="display:block;margin-top:8px"><input type="checkbox" id="cf-o-proxy"' + (J.pref.get('proxyGratis', false) ? ' checked' : '') + '> ðŸ”€ <b>Proxy grÃ¡tis</b> se o navegador bloquear (CORS). âš ï¸ A chave passa pelo corsproxy.io, de terceiros: use para testar e depois troque a chave. No APK e no programa do PC nÃ£o precisa.</label>' : '');
      const px = $('#cf-o-proxy'); if (px) px.onchange = () => { J.pref.set('proxyGratis', px.checked); J.aviso(px.checked ? 'ðŸ”€ Proxy ligado. Depois de testar, troque a chave no painel da IA.' : 'Proxy desligado.', 'ok'); };
      const salvarO = () => { const c2 = J.ia.cfg(); c2[o.chave] = $('#cf-o-chave').value.trim(); c2[o.modelo] = $('#cf-o-modelo').value.trim(); if (o.url) c2.cpUrl = $('#cf-o-url').value.trim(); J.ia.salvar(c2); };
      $('#cf-o-ver').onclick = () => { const i = $('#cf-o-chave'); i.type = i.type === 'password' ? 'text' : 'password'; };
      $('#cf-o-salvar').onclick = () => { salvarO(); J.aviso('ðŸ’¾ Salvo.', 'ok'); };
      $('#cf-o-testar').onclick = async () => { salvarO(); const m = $('#cf-o-msg'); m.textContent = 'Testandoâ€¦'; try { const r = await J.ia.testar(); m.textContent = 'âœ… Respondeu: ' + r.slice(0, 60); } catch (e) { m.textContent = 'âŒ ' + e.message; } };
      if (o.listaGen) $('#cf-o-buscar').onclick = async () => { const m = $('#cf-o-msg'); salvarO(); m.textContent = 'Buscandoâ€¦'; try { const r = await fetch(o.listaGen + '/models', { headers: { Authorization: 'Bearer ' + $('#cf-o-chave').value.trim() } }); const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error((d.error && (d.error.message || d.error)) || 'erro ' + r.status); const l = (d.data || d.models || []).map((x) => x.id || x.name).filter(Boolean).sort(); $('#cf-o-lista').innerHTML = l.map((x) => '<option value="' + J.esc(x) + '">').join(''); m.textContent = 'âœ… ' + l.length + ' modelo(s). Toque no campo Modelo para escolher.'; } catch (e) { m.textContent = 'âš  NÃ£o listou (' + e.message + '). Use gpt-4o e toque em ðŸ§ª Testar.'; } };
      if (o.lista) $('#cf-o-buscar').onclick = async () => { const m = $('#cf-o-msg'); m.textContent = 'Buscandoâ€¦'; try { const l = await J.ia.modelosOpenRouter(true); $('#cf-o-lista').innerHTML = l.map((x) => '<option value="' + J.esc(x.id) + '">' + J.esc(x.nome) + '</option>').join(''); m.textContent = 'âœ… ' + l.length + ' modelos grÃ¡tis. Toque no campo "Modelo" para escolher.'; $('#cf-o-modelo').focus(); } catch (e) { m.textContent = 'âŒ ' + e.message; } };
    }
    $('#cf-reserva2').checked = c.reserva !== false;
    $('#cf-reserva2').onchange = (e) => { const n = J.ia.cfg(); n.reserva = e.target.checked; J.ia.salvar(n); };
    $('#cf-revezar').checked = c.revezar !== false;
    $('#cf-revezar').onchange = (e) => { const n = J.ia.cfg(); n.revezar = e.target.checked; J.ia.salvar(n); };
    $('#cf-ordem').value = (Array.isArray(c.ordem) && c.ordem.length ? c.ordem : ['gemini', 'groq', 'claude', 'openrouter', 'openai', 'monica']).join(', ');
    $('#cf-ordem').onchange = (e) => { const n = J.ia.cfg(); n.ordem = e.target.value.split(/[,;\s]+/).map((x) => x.trim().toLowerCase()).filter(Boolean); J.ia.salvar(n); J.aviso('ðŸ” Ordem guardada.', 'ok'); };
    const pintarProv = () => { const ol = $('#cf-provedor').value === 'ollama'; $('#cf-ollama').hidden = !ol; pintarOutra(); };
    $('#cf-provedor').onchange = () => { const n = J.ia.cfg(); n.provedor = $('#cf-provedor').value; J.ia.salvar(n); pintarProv(); J.aviso('Agora a IA Ã©: ' + (J.ia.NOMES[n.provedor] || n.provedor), 'ok'); };
    pintarProv();
    // â”€â”€ Drive â”€â”€
    const dr = J.drive.cfg();
    $('#cf-dr-id').value = dr.clientId || ''; $('#cf-dr-usar').checked = dr.usar !== false;
    $('#cf-dr-origem').textContent = /^https?:/.test(location.protocol) ? location.origin : 'http://127.0.0.1:7720';
    $('#cf-dr-cp').onclick = () => J.copiar($('#cf-dr-origem').textContent);
    const salvarDr = () => { const d = J.drive.cfg(); const novo = $('#cf-dr-id').value.trim(); if (novo !== d.clientId) d.pastaId = ''; d.clientId = novo; d.usar = $('#cf-dr-usar').checked; J.drive.salvar(d); };
    $('#cf-dr-salvar').onclick = () => { salvarDr(); J.aviso('ðŸ’¾ Drive salvo.', 'ok'); };
    $('#cf-dr-usar').onchange = salvarDr;
    $('#cf-dr-testar').onclick = async () => { salvarDr(); const m = $('#cf-dr-msg'); m.textContent = 'Abrindo o Googleâ€¦'; try { await J.drive.conectar(); const l = await J.drive.listar(); m.textContent = 'âœ… Conectado. Pasta "' + J.drive.PASTA + '" com ' + l.length + ' arquivo(s).'; } catch (e) { m.textContent = 'âŒ ' + e.message; } };
    $('#cf-ol-cp').onclick = () => J.copiar('OLLAMA_ORIGINS="*" ollama serve');
    const selOl = $('#cf-ol-modelo');
    const preencherOl = (lista) => { const atual = J.ia.cfg().ollamaModelo || 'phi4-mini'; const nomes = Array.from(new Set([atual].concat(lista || []))); selOl.innerHTML = nomes.map((m) => '<option>' + J.esc(m) + '</option>').join(''); selOl.value = atual; };
    preencherOl([]);
    selOl.onchange = () => { const n = J.ia.cfg(); n.ollamaModelo = selOl.value; J.ia.salvar(n); };
    const olMsg = (t) => ($('#cf-ol-msg').innerHTML = t);
    $('#cf-ol-ver').onclick = async () => { try { const i = await J.ia.ollamaInfo(); preencherOl(i.modelos); olMsg('âœ… Ollama ligado. ' + i.modelos.length + ' modelo(s) no computador.'); pintarCat(i.modelos); } catch { olMsg('âŒ O Ollama estÃ¡ desligado. Abra <b>Ollama</b> no menu Iniciar do Windows e tente de novo.'); } };
    // ðŸ©º diagnÃ³stico do Ollama: versÃ£o, modelos, o que estÃ¡ carregado e um teste mÃ­nimo mostrando o erro de verdade
    $('#cf-ol-diag').onclick = async () => {
      const O = J.ia.OLLAMA, l = []; const mostra = () => olMsg(l.join('<br>'));
      const pega = async (u, op) => { const r = await fetch(O + u, Object.assign({ signal: AbortSignal.timeout(op && op.method ? 180000 : 5000) }, op || {})); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { ok: r.ok, status: r.status, j, t }; };
      try { const v = await pega('/api/version'); l.push('âœ… Ollama ligado â€” versÃ£o <b>' + J.esc((v.j && v.j.version) || '?') + '</b>'); }
      catch (e) { l.push('âŒ Ollama desligado ou bloqueado (' + J.esc(e.message) + '). PC: abra o Ollama. Celular: rode o conserto do Termux.'); return mostra(); }
      mostra();
      const tg = await pega('/api/tags'); const mods = ((tg.j && tg.j.models) || []).map((m) => m.name + ' (' + ((m.size || 0) / 1e9).toFixed(1) + ' GB)');
      l.push('ðŸ“¦ Modelos: ' + (mods.length ? J.esc(mods.join(', ')) : 'nenhum')); mostra();
      const ps = await pega('/api/ps'); const car = ((ps.j && ps.j.models) || []).map((m) => m.name); l.push('ðŸ§  Carregados agora: ' + (car.length ? J.esc(car.join(', ')) : 'nenhum')); mostra();
      const esc = J.ia.cfg().ollamaModelo || ''; l.push('âš™ï¸ Modelo escolhido no jurÃ­dico: <b>' + J.esc(esc || '(nenhum)') + '</b>');
      const lista = ((tg.j && tg.j.models) || []).slice().sort((a, b) => (a.size || 0) - (b.size || 0)).map((m) => m.name);
      if (!lista.length) { l.push('âš ï¸ Sem modelo para testar.'); return mostra(); }
      l.push('ðŸ§ª Testando cada modelo do jeito da versÃ£o antiga (1 por vez):'); mostra();
      let bom = '';
      for (const m of lista) {
        l.push('â³ ' + J.esc(m) + 'â€¦'); mostra();
        const g = await pega('/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'Responda sÃ³: ok' }] }) }).catch((e) => ({ ok: false, t: e.message }));
        l.pop();
        if (g.ok) { if (!bom) bom = m; l.push('âœ… ' + J.esc(m) + ' FUNCIONA <button class="bt mini" data-olusar="' + J.esc(m) + '">usar este</button>'); }
        else l.push('âŒ ' + J.esc(m) + ': <code>' + J.esc(String((g.j && g.j.error && (g.j.error.message || g.j.error)) || g.t || '').slice(0, 160)) + '</code>');
        mostra();
      }
      l.push(bom ? 'ðŸ‘‰ Resultado: o Ollama estÃ¡ bom. O que falha Ã© sÃ³ o modelo com âŒ. Aperte <b>usar este</b> num modelo com âœ….' : 'ðŸ‘‰ Nenhum modelo carregou: aÃ­ Ã© o prÃ³prio Ollama (atualizaÃ§Ã£o ou memÃ³ria). Use o ðŸ”§ Consertar abaixo e mande o relatÃ³rio.');
      mostra();
      document.querySelectorAll('[data-olusar]').forEach((b) => { b.onclick = () => { const n = J.ia.cfg(); n.ollamaModelo = b.dataset.olusar; J.ia.salvar(n); const s = $('#cf-ol-modelo'); if (s) { if (![...s.options].some((o) => o.value === n.ollamaModelo)) s.add(new Option(n.ollamaModelo, n.ollamaModelo)); s.value = n.ollamaModelo; } J.aviso('ðŸ¦™ Agora o jurÃ­dico usa o ' + n.ollamaModelo + '.', 'ok'); }; });
    };
    // â–¶ 27/11-U: Executar agora â€” PC: o programa abre a janela preta e roda; celular: manda para o Termux (ttyd) e mostra a saÃ­da aqui
    async function rodarProg(arqSh, qual, alvo) {
      const $m = (q) => $(q.replace('cf-at', alvo));
      const msg = (t) => ($m('#cf-at-msg').innerHTML = t), saida = $m('#cf-at-saida');
      const PCx = window.miniskPC || null;
      if (PCx && PCx.arrumarTudo) { const r = await PCx.arrumarTudo(qual); return msg(r === 'ok' ? 'âœ… Abriu uma janela preta fazendo o serviÃ§o. Leia o que ela mostra e espere aparecer PRONTO.' : J.esc(r)); }
      if (!/Android/i.test(navigator.userAgent)) return msg('ðŸ’» No computador, o â–¶ Executar sÃ³ funciona dentro do <b>programa do SK para PC</b>. Aqui no navegador, baixe o programinha do PC (logo abaixo) e dÃª dois cliques.');
      const L1 = 'pkg install -y ttyd', L2 = 'ttyd -W -i 127.0.0.1 -p 7681 bash';
      const ensina = (porque) => msg('âŒ ' + porque + '<br>FaÃ§a <b>uma vez</b> no Termux e volte aqui para apertar â–¶ de novo:<br>1) <code>' + L1 + '</code> <button class="bt mini" data-cp="1">ðŸ“‹</button><br>2) <code>' + L2 + '</code> <button class="bt mini" data-cp="2">ðŸ“‹</button><br>(deixe o Termux aberto por trÃ¡s)');
      let texto; try { texto = await fetch('ollama/' + arqSh).then((r) => r.text()); } catch (e) { return msg('âŒ NÃ£o achei o programinha dentro do app.'); }
      const b64 = btoa(unescape(encodeURIComponent(texto)));
      msg('â³ Chamando o Termuxâ€¦'); saida.hidden = false; saida.textContent = '';
      let ws, abriu = false; const enc = new TextEncoder(), dec = new TextDecoder();
      try { ws = new WebSocket('ws://127.0.0.1:7681/ws', ['tty']); } catch (e) { ensina('O Termux nÃ£o respondeu.'); bindCp(); return; }
      ws.binaryType = 'arraybuffer';
      const manda = (t) => ws.send(enc.encode('0' + t));
      ws.onopen = async () => {
        abriu = true; ws.send(enc.encode(JSON.stringify({ AuthToken: '', columns: 90, rows: 40 })));
        msg('âœ… Ligado no Termux. Rodandoâ€¦ (pode demorar uns minutos; nÃ£o feche o Termux). Se ele pedir para digitar algo, use a caixinha abaixo.');
        const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
        manda('stty -echo; : > ~/.arrumar.b64\r'); await espera(300);
        for (let i = 0; i < b64.length; i += 1500) { manda("echo '" + b64.slice(i, i + 1500) + "' >> ~/.arrumar.b64\r"); await espera(40); }
        manda('base64 -d ~/.arrumar.b64 > ~/' + arqSh + '; stty echo; clear; bash ~/' + arqSh + '\r');
      };
      const ent = $m('#cf-at-ent'), env = $m('#cf-at-env'); if (ent) { ent.parentNode.hidden = false; env.onclick = () => { if (ws && ws.readyState === 1) { manda(ent.value + '\r'); ent.value = ''; } }; ent.onkeydown = (e) => { if (e.key === 'Enter') env.click(); }; }
      ws.onmessage = (ev) => {
        const u = new Uint8Array(ev.data); if (!u.length || u[0] !== 48) return;
        saida.textContent += dec.decode(u.subarray(1), { stream: true }).replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').replace(/\r/g, '');
        if (saida.textContent.length > 60000) saida.textContent = saida.textContent.slice(-50000);
        saida.scrollTop = saida.scrollHeight;
        if (/PRONTO\./.test(saida.textContent)) msg('âœ… Terminou! O relatÃ³rio ficou na pasta Downloads.');
      };
      ws.onerror = () => { if (!abriu) { saida.hidden = true; ensina('O Termux nÃ£o respondeu (o ttyd nÃ£o estÃ¡ ligado).'); bindCp(); } };
      ws.onclose = () => { if (abriu && !/PRONTO/.test(saida.textContent)) msg('âš ï¸ A ligaÃ§Ã£o com o Termux caiu. Veja o que apareceu abaixo.'); };
      function bindCp() { document.querySelectorAll('#' + alvo + '-msg [data-cp]').forEach((b) => { b.onclick = () => { navigator.clipboard.writeText(b.dataset.cp === '1' ? L1 : L2).then(() => J.aviso('ðŸ“‹ Copiado.', 'ok')).catch(() => {}); }; }); }
    }
    // ðŸ’» 27/11-X: Faxina do computador (Node, dentro do programa do PC) â€” e pelo celular, no painel do Wi-Fi
    (() => {
      const PCx = window.miniskPC || null, out = $('#cf-pc-out');
      const mostra = (v) => { out.hidden = false; out.textContent = typeof v === 'string' ? v : v.lista ? 'Achei ' + v.n + ' arquivo(s), ' + v.total + ':\n' + v.lista.map((x) => 'â€¢ ' + x.arquivo + ' (' + x.tamanho + ') â€” ' + x.motivo).join('\n') + (v.n ? '\n\nðŸ‘‰ Aperte ðŸ“¦ Mandar p/ quarentena (nada Ã© apagado).' : '') : v.pastas ? 'Livre no disco: ' + v.livre + '\nNa quarentena: ' + v.quarentena + '\n' + v.pastas.map((x) => 'â€¢ ' + x.nome + ': ' + x.tamanho + ' (' + x.arquivos + ' arquivos)').join('\n') : JSON.stringify(v, null, 1); };
      if (!(PCx && PCx.faxina)) { $('#cf-pc-local').hidden = true; $('#cf-pc-remoto').hidden = false; try { $('#cf-pc-ip').value = localStorage.getItem('sk-pc-ip') || ''; } catch (e) {}
        $('#cf-pc-abrir').onclick = () => { const ip = $('#cf-pc-ip').value.trim().replace(/^https?:\/\//, '').replace(/:\d+.*$/, ''); if (!ip) return J.aviso('Escreva o endereÃ§o do PC.', 'erro'); try { localStorage.setItem('sk-pc-ip', ip); } catch (e) {} window.open('http://' + ip + ':7799/', '_blank'); };
        return; }
      document.querySelectorAll('[data-fx]').forEach((b) => { b.onclick = async () => { out.hidden = false; out.textContent = 'â³ Trabalhandoâ€¦ (achar repetidos pode demorar uns minutos)'; const a = b.dataset.fx; mostra(await PCx.faxina(a, a === 'esvaziar' ? $('#cf-pc-conf').value.trim() : '')); }; });
      $('#cf-pc-bk').onclick = async () => { out.hidden = false; out.textContent = 'â³ Escolha a pasta do backupâ€¦'; mostra(await PCx.faxinaBackup()); };
      let lig = false;
      $('#cf-pc-cel').onclick = async () => { lig = !lig; const r = await PCx.faxinaCelular(lig); $('#cf-pc-cel').textContent = r.ligado ? 'â¹ Parar o controle pelo celular' : 'ðŸ“± Controlar pelo celular'; mostra(r.ligado ? 'ðŸ“± No celular (mesmo Wi-Fi), abra no navegador:\n' + (r.ips || []).map((i) => '   http://' + i + ':7799').join('\n') + '\n\nCÃ³digo: ' + r.codigo + '\n\n(no jurÃ­dico do celular: âš™ï¸ Config â†’ Ollama â†’ ðŸ’» Faxina do computador â†’ escreva o endereÃ§o)\nSe o Windows perguntar sobre o firewall, clique em Permitir.' : 'Controle pelo celular desligado.'); };
    })();
    $('#cf-at-rodar').onclick = () => rodarProg('arrumar-tudo-termux.sh', 'arrumar', 'cf-at');
    $('#cf-fx-rodar').onclick = () => rodarProg('faxina-termux.sh', 'faxina', 'cf-fx');
    $('#cf-fx-sh').onclick = () => fetch('ollama/faxina-termux.sh').then((r) => r.blob()).then((b) => J.baixar('faxina-termux.sh', b));
    $('#cf-fx-bat').onclick = () => fetch('ollama/faxina-pc.bat').then((r) => r.blob()).then((b) => J.baixar('faxina-pc.bat', b));
    $('#cf-fx-app').onclick = async () => { try { const e = await navigator.storage.estimate(); $('#cf-fx-msg').innerHTML = 'ðŸ“¦ Este app ocupa <b>' + Math.round((e.usage || 0) / 1048576) + ' MB</b> no aparelho (banco, rascunhos, Ã¡udios e imagens).'; } catch (x) { $('#cf-fx-msg').textContent = 'Este navegador nÃ£o mostra.'; } };
    $('#cf-at-sh').onclick = () => fetch('ollama/arrumar-tudo-termux.sh').then((r) => r.blob()).then((b) => J.baixar('arrumar-tudo-termux.sh', b)).catch(() => J.aviso('NÃ£o achei o arquivo.', 'erro'));
    $('#cf-at-bat').onclick = () => fetch('ollama/arrumar-tudo-pc.bat').then((r) => r.blob()).then((b) => J.baixar('arrumar-tudo-pc.bat', b)).catch(() => J.aviso('NÃ£o achei o arquivo.', 'erro'));
    $('#cf-ol-sh').onclick = () => fetch('ollama/consertar-ollama-termux.sh').then((r) => r.blob()).then((b) => J.baixar('consertar-ollama-termux.sh', b)).catch(() => J.aviso('NÃ£o achei o arquivo.', 'erro'));
    $('#cf-ol-bat').onclick = () => fetch('ollama/consertar-ollama-pc.bat').then((r) => r.blob()).then((b) => J.baixar('consertar-ollama-pc.bat', b)).catch(() => J.aviso('NÃ£o achei o arquivo.', 'erro'));
    $('#cf-ol-testar').onclick = async () => {
      let i; try { i = await J.ia.ollamaInfo(); } catch { return olMsg('âŒ 1/2 Â· O Ollama estÃ¡ desligado (ou nÃ£o instalado). Abra <b>Ollama</b> no menu Iniciar (a lhama ðŸ¦™ aparece perto do relÃ³gio) e teste de novo.'); }
      preencherOl(i.modelos); pintarCat(i.modelos);
      if (!i.modelos.length) return olMsg('âœ… Ollama ligado, mas sem nenhum modelo. Abra ðŸ“š Baixar um modelo, logo abaixo.');
      let m = J.ia.cfg().ollamaModelo; if (!i.modelos.some((x) => x === m || x === m + ':latest')) { m = i.modelos.find((x) => /phi4|qwen|gemma/.test(x)) || i.modelos[0]; const n = J.ia.cfg(); n.ollamaModelo = m; J.ia.salvar(n); preencherOl(i.modelos); }
      const t0 = Date.now(); const rel = setInterval(() => olMsg('âœ… 1/2 Â· Ollama ligado. â³ 2/2 Â· Perguntando ao ' + J.esc(m) + 'â€¦ ' + Math.round((Date.now() - t0) / 1000) + ' s (a 1Âª vez demora: ele carrega na memÃ³ria)'), 1000);
      try { const n0 = J.ia.cfg(); const prov = n0.provedor; n0.provedor = 'ollama'; J.pref.set('ia', n0); const r = await J.ia.gerar({ mensagens: [{ role: 'user', content: 'Em uma frase curta, em portuguÃªs: vocÃª estÃ¡ funcionando?' }], sistema: 'Responda em portuguÃªs do Brasil, curto.' }); n0.provedor = prov; J.pref.set('ia', n0); clearInterval(rel); olMsg('âœ… Respondeu em ' + Math.round((Date.now() - t0) / 1000) + ' s: <i>"' + J.esc(r.trim().slice(0, 160)) + '"</i>' + (prov !== 'ollama' ? '<br>Para usar sempre: em "Qual IA usar", escolha <b>Ollama</b>.' : '')); }
      catch (e) { clearInterval(rel); const n0 = J.ia.cfg(); olMsg('âŒ ' + J.esc(e.message)); }
    };
    function pintarCat(tem) {
      tem = tem || [];
      $('#cf-ol-cat').innerHTML = CAT.map(([n, t, d]) => { const ok = tem.some((x) => x === n || x === n + ':latest'); return '<div class="item"><div class="info"><b>' + n + '</b><small>' + t + ' Â· ' + d + '</small></div><div class="bts">' + (ok ? '<button class="bt mini forte" data-ol-usar="' + n + '">Usar</button>' : '<button class="bt mini" data-ol-baixar="' + n + '">â¬‡ Baixar</button>') + '</div></div>'; }).join('');
    }
    pintarCat([]);
    $('#cf-ol-cat').onclick = async (e) => {
      const u = e.target.closest('[data-ol-usar]'); if (u) { const n = J.ia.cfg(); n.ollamaModelo = u.dataset.olUsar; J.ia.salvar(n); preencherOl([]); J.aviso('Agora o Ollama usa ' + u.dataset.olUsar + '.', 'ok'); return; }
      const b = e.target.closest('[data-ol-baixar]'); if (!b) return; const m = b.dataset.olBaixar; b.disabled = true;
      try {
        const r = await fetch(J.ia.OLLAMA + '/api/pull', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, stream: true }) });
        const leitor = r.body.getReader(); const dec = new TextDecoder(); let resto = '';
        for (;;) { const { value, done } = await leitor.read(); if (done) break; resto += dec.decode(value, { stream: true }); const ls = resto.split('\n'); resto = ls.pop(); for (const l of ls) { let j = {}; try { j = JSON.parse(l); } catch { continue; } if (j.error) throw new Error(j.error); b.textContent = j.total ? Math.round((j.completed || 0) * 100 / j.total) + '%' : 'â€¦'; } }
        const n = J.ia.cfg(); n.ollamaModelo = m; J.ia.salvar(n); J.aviso('âœ… ' + m + ' baixado e escolhido.', 'ok'); $('#cf-ol-ver').click();
      } catch (er) { J.aviso('NÃ£o baixou: ' + er.message + ' (o Ollama estÃ¡ ligado? tem espaÃ§o no disco?)', 'erro'); b.disabled = false; b.textContent = 'â¬‡ Baixar'; }
    };
    $('#cf-chave').value = c.chave; $('#cf-groq').value = c.groqChave; $('#cf-reserva').checked = c.reserva !== false;
    if (c.modelo) $('#cf-modelo').innerHTML += '<option value="' + J.esc(c.modelo) + '">' + J.esc(c.modelo) + '</option>';
    $('#cf-modelo').value = c.modelo || '';
    $('#cf-ver').onclick = () => { const i = $('#cf-chave'); i.type = i.type === 'password' ? 'text' : 'password'; };
    const guardarChave = () => { const n = J.ia.cfg(); const nova = $('#cf-chave').value.trim(); if (nova !== n.chave) n.gAuth = ''; n.chave = nova; n.groqChave = $('#cf-groq').value.trim(); n.reserva = $('#cf-reserva').checked; n.modelo = $('#cf-modelo').value; J.ia.salvar(n); };
    $('#cf-salvar').onclick = () => { guardarChave(); J.aviso('ðŸ’¾ Chave salva neste aparelho.', 'ok'); };
    $('#cf-modelo').onchange = guardarChave;
    $('#cf-testar').onclick = async () => { guardarChave(); $('#cf-teste').innerHTML = '<span class="carregando"></span>'; try { const r = await J.ia.testar(); $('#cf-teste').textContent = 'âœ… Funcionando (' + (J.ia.cfg().modelo || 'ok') + '): ' + r.slice(0, 20); } catch (e) { $('#cf-teste').textContent = 'âŒ ' + e.message; } };
    $('#cf-buscar').onclick = async () => {
      guardarChave();
      try { const ms = await J.ia.modelos(); const atual = $('#cf-modelo').value; $('#cf-modelo').innerHTML = '<option value="">AutomÃ¡tico (o melhor que estiver ligado)</option>' + ms.map((m) => '<option>' + J.esc(m) + '</option>').join(''); $('#cf-modelo').value = ms.includes(atual) ? atual : ''; J.aviso(ms.length + ' modelos encontrados.', 'ok'); }
      catch (e) { J.aviso(e.message, 'erro'); }
    };
    // ðŸŒ busca
    const bs = J.internet.cfg(); $('#cf-bs-tipo').value = bs.tipo; $('#cf-bs-chave').value = bs.chave;
    const linkBusca = () => { const b = J.internet.BUSCAS[$('#cf-bs-tipo').value]; $('#cf-bs-link').textContent = b ? '(criar em ' + b.site.replace(/^https:\/\//, '').split('/')[0] + ')' : ''; $('#cf-bs-link').href = b ? b.site : '#'; };
    $('#cf-bs-tipo').onchange = linkBusca; linkBusca();
    $('#cf-bs-salvar').onclick = () => { J.pref.set('busca', { tipo: $('#cf-bs-tipo').value, chave: $('#cf-bs-chave').value.trim() }); J.aviso('ðŸ’¾ Pesquisa salva.', 'ok'); };
    $('#cf-bs-testar').onclick = async () => { $('#cf-bs-msg').textContent = 'â³'; J.pref.set('busca', { tipo: $('#cf-bs-tipo').value, chave: $('#cf-bs-chave').value.trim() }); try { const it = await J.internet.buscar('SÃºmula 14 STJ honorÃ¡rios valor da causa'); $('#cf-bs-msg').textContent = it ? 'âœ… Funcionou: ' + it.length + ' resultados.' : 'Escolha o serviÃ§o e cole a chave.'; } catch (e) { $('#cf-bs-msg').textContent = 'âš  ' + e.message; } };
    // voz
    $('#cf-motor').value = v.motor; $('#cf-voz').value = v.voz;
    const pintarVoz = () => {
      const nav = $('#cf-motor').value === 'navegador', fr = $('#cf-motor').value === 'francisco';
      $('#cf-vz-gemini').hidden = nav || fr; $('#cf-vz-nav').hidden = !nav; $('#cf-vz-fr').hidden = !fr;
      const nat = J.voz.vozesNaturais();
      $('#cf-voz-nav').innerHTML = nat.map((x) => '<option value="' + J.esc(x.name) + '">' + (/natural|online|neural/i.test(x.name) ? 'â­ ' : '') + J.esc(x.name) + '</option>').join('');
      $('#cf-voz-nav').value = J.voz.cfg().vozNavegador || (nat[0] && nat[0].name) || '';
      $('#cf-sem-nat').textContent = !nat.length ? 'Este aparelho nÃ£o tem voz em portuguÃªs instalada. Use a do Gemini.' : nat.some((x) => /natural|online|neural/i.test(x.name)) ? 'â­ = voz natural.' : 'Aqui nÃ£o tem voz â­ natural. No PC, abra no navegador Edge para ter o Francisco.';
    };
    const guardarVoz = () => { J.pref.set('voz', { motor: $('#cf-motor').value, voz: $('#cf-voz').value, vozNavegador: $('#cf-voz-nav').value, vozFrancisco: $('#cf-fr-voz').value }); pintarVoz(); };
    { const vf = J.voz.cfg().vozFrancisco; if (![...$('#cf-fr-voz').options].some((o) => o.value === vf)) $('#cf-fr-voz').insertAdjacentHTML('beforeend', '<option>' + J.esc(vf) + '</option>'); $('#cf-fr-voz').value = vf; }
    ['#cf-motor', '#cf-voz', '#cf-voz-nav', '#cf-fr-voz'].forEach((s) => ($(s).onchange = guardarVoz));
    $('#cf-fr-baixar').onclick = async () => { try { const r = await fetch('kits/voz-francisco.py'); if (!r.ok) throw new Error(); J.baixar('voz-francisco.py', await r.blob()); } catch { J.aviso('NÃ£o achei o arquivo aqui. Abra o app pelo endereÃ§o (nÃ£o direto do arquivo) e tente de novo.', 'erro'); } };
    $('#cf-fr-ver').onclick = async () => { const m = $('#cf-fr-msg'); m.textContent = 'â³'; try { const j = await J.voz.francisco('/vozes'); const atual = $('#cf-fr-voz').value; $('#cf-fr-voz').innerHTML = j.vozes.map((v) => '<option>' + J.esc(v) + '</option>').join(''); $('#cf-fr-voz').value = j.vozes.includes(atual) ? atual : j.vozes[0]; m.textContent = 'âœ… O servidor de voz estÃ¡ ligado. ' + j.vozes.length + ' vozes em portuguÃªs.'; guardarVoz(); } catch (e) { m.textContent = 'âš  O servidor de voz nÃ£o respondeu. Ele estÃ¡ ligado? (python voz-francisco.py)'; } };
    J.on('vozes-navegador', pintarVoz); pintarVoz();
    $('#cf-ouvir').onclick = () => { if (J.voz.falando) return J.voz.parar(); J.voz.falar('OlÃ¡! Esta Ã© a voz do seu assistente jurÃ­dico. Posso ler resumos, decisÃµes e as respostas da conversa para vocÃª.'); };
    J.on('voz', (f) => { $('#cf-ouvir').textContent = f ? 'â¹ Parar' : 'â–¶ Ouvir um exemplo'; });
    // perfil
    const pintarTb = () => { const l = J.docx.timbrados(), at = J.pref.get('timbradoAtivo', ''); $('#cf-timbrados').innerHTML = l.length ? l.map((x) => '<div class="linha"><label style="flex:1"><input type="radio" name="cf-tb" value="' + J.esc(x.id) + '"' + (x.id === at ? ' checked' : '') + '> ðŸ“„ ' + J.esc(x.nome) + '</label><button class="bt mini" data-tb-teste="' + J.esc(x.id) + '">ðŸ§ª Testar</button><button class="bt mini perigo" data-tb-tirar="' + J.esc(x.id) + '">ðŸ—‘</button></div>').join('') + '<label class="peq"><input type="radio" name="cf-tb" value=""' + (!at ? ' checked' : '') + '> Sem modelo (usar o cabeÃ§alho de texto acima)</label>' : '<p class="peq mut">Nenhum modelo ainda.</p>'; };
    pintarTb();
    $('#cf-tb-importar').onclick = () => $('#cf-tb-arq').click();
    $('#cf-tb-arq').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const t = await J.docx.importarModelo(f); J.aviso('ðŸ“„ Modelo "' + t.nome + '" guardado. Toque em í ¾í·ª Testar para ver.', 'ok'); pintarTb(); } catch (er) { J.aviso('NÃ£o consegui: ' + er.message, 'erro'); } };
    $('#cf-timbrados').onchange = (e) => { if (e.target.name === 'cf-tb') { J.pref.set('timbradoAtivo', e.target.value); J.aviso(e.target.value ? 'ðŸ“„ Esse modelo vai ser usado no Word.' : 'Sem modelo: usa o cabeÃ§alho de texto.', 'ok'); } };
    $('#cf-timbrados').onclick = async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tbTirar) { const x = J.docx.timbrados().find((y) => y.id === b.dataset.tbTirar); if (x && confirm('Tirar o modelo "' + x.nome + '"? (o seu arquivo .docx original continua no celular)')) { J.pref.set('timbrados', J.docx.timbrados().filter((y) => y.id !== x.id)); if (J.pref.get('timbradoAtivo', '') === x.id) J.pref.set('timbradoAtivo', ''); pintarTb(); } }
      if (b.dataset.tbTeste) J.docx.baixar('Teste do modelo', '<h1>EXCELENTÃSSIMO SENHOR DOUTOR JUIZ FEDERAL</h1><p>Este Ã© um teste do seu modelo. O texto da peÃ§a entra aqui, com o cabeÃ§alho e o rodapÃ© do seu Word.</p><p>Nestes termos, pede deferimento.</p>', { timbrado: b.dataset.tbTeste });
    };
    $('#cf-nome').value = p.nome || ''; $('#cf-oab').value = p.oab || ''; $('#cf-uf').value = p.uf || ''; $('#cf-regras').value = p.regras || ''; $('#cf-cab').value = p.cabecalho || ''; $('#cf-rod').value = p.rodape || '';
    $('#cf-perfil').onclick = () => { J.pref.set('perfil', { nome: $('#cf-nome').value.trim(), oab: $('#cf-oab').value.trim(), uf: $('#cf-uf').value.trim().toUpperCase(), regras: $('#cf-regras').value.trim(), cabecalho: $('#cf-cab').value.trim(), rodape: $('#cf-rod').value.trim() }); J.aviso('ðŸ’¾ Seus dados foram salvos.', 'ok'); };
    if (J.nuvem) J.nuvem.pintar();
    $('#cf-zerar').onclick = async () => {
      if (!confirm('Apagar TODOS os documentos, modelos, ementas, conversas e chaves deste aparelho? FaÃ§a um backup antes.')) return;
      for (const l of J.db.LOJAS) await J.db.limpar(l);
      Object.keys(localStorage).filter((k) => k.startsWith('jur:')).forEach((k) => localStorage.removeItem(k));
      location.reload();
    };
  }
  J.registrar({ aba: 'config', montar });
})(window.J);

