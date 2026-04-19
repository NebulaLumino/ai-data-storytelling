import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { description, metrics } = await request.json();
  if (!description && !metrics) {
    return Response.json({ error: "Description or metrics are required" }, { status: 400 });
  }

  const systemPrompt = `You are an expert data storyteller. Return ONLY valid JSON with this exact structure: {
  "title": "string",
  "executiveSummary": "string",
  "narrativeArc": {
    "opening": "string",
    "risingAction": ["point1", "point2", "point3"],
    "climax": "string",
    "fallingAction": ["point1", "point2"],
    "resolution": "string"
  },
  "keyFindings": [{"title": "string", "description": "string", "significance": "string", "confidence": "high|medium|low"}],
  "metricsStory": [{"metric": "string", "value": "string", "context": "string", "trend": "up|down|stable"}],
  "recommendations": ["rec1", "rec2", "rec3"],
  "audienceGuidance": "string",
  "dataSources": ["source1", "source2"],
  "limitations": ["lim1", "lim2"]
}`;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: `Create a compelling data story from:\n\nDescription: ${description || "N/A"}\nMetrics: ${metrics || "N/A"}` },
  ];

  const apiKey = process.env.OPENAI_API_KEY;
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: "deepseek-chat", messages, temperature: 0.4 }),
  });

  if (!response.ok) {
    return Response.json({ error: await response.text() }, { status: response.status });
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "";
  try {
    return Response.json(JSON.parse(content));
  } catch {
    return Response.json({ raw: content });
  }
}
