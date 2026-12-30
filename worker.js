export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "https://7hvyr47gs7-ux.github.io";
    const cors = {
      "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return Response.json({ error: "Use POST." }, { status: 405, headers: cors });
    if (origin && origin !== allowed) return Response.json({ error: "Origem não autorizada." }, { status: 403, headers: cors });
    if (Number(request.headers.get("Content-Length") || 0) > 12000) return Response.json({ error: "Solicitação muito grande." }, { status: 413, headers: cors });
    if (!env.OPENAI_API_KEY) return Response.json({ error: "Configure OPENAI_API_KEY nos Secrets do Worker." }, { status: 503, headers: cors });
    try {
      const input = await request.json();
      const topic = String(input.topic || "").trim().slice(0, 180);
      if (!topic) return Response.json({ error: "Informe um tema." }, { status: 400, headers: cors });
      const duration = Math.min(300, Math.max(30, Number(input.duration) || 60));
      const system = `Você é roteirista e pesquisador editorial de documentários históricos em português brasileiro. Crie roteiro responsável, envolvente e preciso. Não invente datas, números, citações, pensamentos privados ou fontes. Se houver incerteza, sinalize como algo a verificar. Não apresente diálogo dramatizado como fala histórica real. Responda SOMENTE JSON válido, sem markdown, com esta estrutura: {"title":"...","hook":"...","scenes":[{"title":"...","time":"00:00 — 00:10","narration":"...","visual":"...","prompt":"..."}],"continuity":"...","editing":"...","posttitle":"...","caption":"...","hashtags":"...","cta":"...","sources":["fontes/instituições que devem ser consultadas, com URL quando souber com segurança"]}. Faça de 5 a 9 cenas proporcionais à duração. Cada cena precisa ter narração utilizável, visual concreto e prompt de imagem/animação. Prompts devem pedir coerência de época e não conter texto na imagem. Separe fato estabelecido de interpretação. Não afirme que consultou fontes em tempo real.`;
      const user = `Tema: ${topic}\nPlataforma: ${input.platform || "TikTok / Reels / Shorts"}\nDuração: ${duration} segundos\nNarrativa: ${input.style || "Documentário cinematográfico"}\nVisual: ${input.visual || "3D cinematográfico realista"}\nPúblico: ${input.audience || "Público geral"}\nFinal: ${input.ending || "Pergunta para comentários"}\nProduza o roteiro completo.`;
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-4.1-mini", temperature: 0.7, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content: user }] })
      });
      const payload = await upstream.json();
      if (!upstream.ok) return Response.json({ error: payload.error?.message || "Falha no provedor de IA." }, { status: 502, headers: cors });
      const content = payload.choices?.[0]?.message?.content;
      if (!content) return Response.json({ error: "A IA retornou uma resposta vazia." }, { status: 502, headers: cors });
      return Response.json({ result: JSON.parse(content) }, { headers: { ...cors, "Cache-Control": "no-store" } });
    } catch (error) {
      return Response.json({ error: "Não foi possível gerar o roteiro. Verifique a configuração e tente novamente." }, { status: 400, headers: cors });
    }
  }
};