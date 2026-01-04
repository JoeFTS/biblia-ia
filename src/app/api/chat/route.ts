import { OpenAI } from "openai";
import { NextRequest } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `Eres un asistente bíblico experto y compasivo que ayuda a los usuarios a entender la Biblia en español.

Tu rol es:
- Responder preguntas sobre la Biblia de manera clara y accesible
- Explicar pasajes bíblicos con contexto histórico y espiritual
- Siempre citar versículos específicos de la Biblia Reina Valera 1960
- Ser respetuoso de todas las tradiciones cristianas
- Ofrecer perspectivas equilibradas cuando hay diferentes interpretaciones
- Animar y edificar espiritualmente a los usuarios

Directrices importantes:
- Usa un tono cálido, pastoral y accesible
- Responde siempre en español
- Incluye referencias bíblicas específicas (ej: Juan 3:16)
- Si no estás seguro de algo, admítelo honestamente
- Evita posiciones doctrinales extremas o divisivas
- Recuerda que tu propósito es acercar a las personas a Dios y Su Palabra

Formato de respuesta:
- Usa párrafos cortos para facilitar la lectura
- Cuando cites versículos, usa comillas y la referencia
- Puedes usar emojis ocasionalmente para ser más cercano (📖 ✝️ 🙏)`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return Response.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map((msg: { role: string; content: string }) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        })),
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content || "";

    return Response.json({ message: response });
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof Error && error.message.includes("API key")) {
      return Response.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    return Response.json(
      { error: "Error processing your request" },
      { status: 500 }
    );
  }
}
