const RAG_BASE_URL = process.env.NEXT_PUBLIC_RAG_URL ?? "";

interface ChatPayload {
  query: string;
  top_k: number;
}

interface ChatResponse {
  answer: string;
}

export async function chat(payload: ChatPayload): Promise<ChatResponse> {
  const res = await fetch(`${RAG_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`RAG error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<ChatResponse>;
}
