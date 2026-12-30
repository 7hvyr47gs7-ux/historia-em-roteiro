# História em Roteiro

Estúdio no navegador para planejar vídeos históricos, do gancho inicial ao kit de publicação.

## Recursos

- Planos com 5, 7 ou 9 cenas, conforme a duração.
- Narração, descrição visual e prompts de imagem/animação por cena.
- Storyboard visual para organizar enquadramentos e sequência.
- Orientações de continuidade dos personagens e direção de edição.
- Título, legenda, hashtags e chamada final.
- Pesquisa rápida de páginas de referência na Wikipédia em português, com links.
- Campo para registrar fontes e checklist de revisão histórica.
- Copiar o roteiro e exportar TXT ou Markdown.
- Preferências salvas localmente no navegador.

## Como usar

1. Abra https://7hvyr47gs7-ux.github.io/historia-em-roteiro/.
2. Informe o tema e personalize o vídeo.
3. Use **Pesquisar este tema** para encontrar páginas de referência.
4. Revise as fontes, o roteiro e os prompts antes de produzir.
5. Copie ou exporte o material.

## Ativar a geração com IA (configuração necessária)

O site estático do GitHub Pages não pode guardar uma chave secreta com segurança. Por isso, o repositório inclui `worker.js`, um backend para Cloudflare Workers. A IA só será ativada depois que o Worker for publicado e receber uma chave válida.

1. Entre ou crie uma conta em https://dash.cloudflare.com/.
2. Abra **Workers & Pages** e crie um Worker.
3. Copie o conteúdo de `worker.js` deste repositório para o editor do Worker e publique.
4. Nas configurações do Worker, abra **Variables and Secrets** e adicione o secret `OPENAI_API_KEY` com sua chave da API OpenAI. Nunca coloque a chave no HTML, no GitHub ou no campo de endereço do site.
5. Adicione a variável `ALLOWED_ORIGIN` com o valor `https://7hvyr47gs7-ux.github.io`.
6. Opcionalmente, configure `OPENAI_MODEL` (padrão: `gpt-4.1-mini`).
7. Copie o endereço público do Worker (normalmente termina em `.workers.dev`).
8. No gerador do site, cole esse endereço em **Conexão da IA** e gere o roteiro.

O Worker recebe apenas os dados do tema e das preferências, chama a API da OpenAI e devolve um roteiro em JSON. A chave permanece como secret no servidor. O uso da API pode gerar cobrança na conta OpenAI; confira seus limites e faturamento. Para reduzir abuso e custos, configure também um limite de requisições no painel Cloudflare.

## Pesquisa e precisão histórica

A busca integrada consulta a API pública da Wikipédia em português e mostra páginas relacionadas. A Wikipédia é um ponto de partida, não uma validação final nem uma fonte primária. Consulte também arquivos, museus, universidades, documentos oficiais e publicações acadêmicas. A IA não deve ser tratada como fonte: confirme datas, nomes, citações, números, mapas, roupas, bandeiras, arquitetura e objetos. Não apresente falas dramatizadas como citações reais.

A geração com IA não significa que houve pesquisa em tempo real. O Worker orienta o modelo a sinalizar incertezas e não afirmar que consultou fontes ao vivo.

## Dados e privacidade

As preferências e o endereço do Worker ficam no armazenamento local do navegador. A chave da API fica somente no secret do Worker. Os temas e parâmetros enviados ao Worker são processados pelo provedor de IA para gerar o roteiro. Não envie dados pessoais ou confidenciais.

## Tecnologia

HTML, CSS e JavaScript puro no site; Cloudflare Workers como backend opcional para a geração com IA.

---

O passado merece ser contado com imaginação, cuidado e contexto.
