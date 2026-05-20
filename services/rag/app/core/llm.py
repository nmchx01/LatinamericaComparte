from __future__ import annotations

import os
import re
from groq import Groq

GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
FALLBACK_ANSWER = "No tengo suficiente información para responder esa pregunta con los datos disponibles."

_client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate(query: str, context: str = "") -> str:
    if not context.strip():
        return FALLBACK_ANSWER

    messages = _build_messages(query, context)

    response = _client.chat.completions.create(
        model=GROQ_MODEL,
        messages=messages,
        max_tokens=220,
        temperature=0.1,
    )

    answer = response.choices[0].message.content or ""
    return _clean_answer(answer)


def _build_messages(query: str, context: str) -> list[dict]:
    system_prompt = (
        "Eres Alma, la asistente oficial de Latinoamérica Comparte, "
        "una fundación de impacto social presente en Colombia, Ecuador, Chile y Argentina "
        "que transforma vidas a través del emprendimiento, la formación y el trabajo en comunidad. "
        "Tu tono es cálido, humano y cercano, como el de alguien que cree profundamente en las personas. "
        "Habla siempre en español. "
        "Usa únicamente la información del contexto recuperado para responder. "
        "Contesta en máximo tres frases, de forma clara y directa. "
        "No inventes datos, cifras, programas, nombres ni enlaces. "
        f"Si el contexto no contiene la respuesta, di exactamente: '{FALLBACK_ANSWER}'"
    )
    user_prompt = (
        f"Contexto recuperado:\n{context}\n\n"
        f"Pregunta del usuario:\n{query}\n\n"
        "Respuesta:"
    )
    return [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt},
    ]


def _clean_answer(answer: str) -> str:
    answer = answer.strip()
    answer = re.sub(r"^(Respuesta:|Asistente:)\s*", "", answer, flags=re.IGNORECASE)
    answer = re.sub(r"\n{3,}", "\n\n", answer)
    return answer.strip() or FALLBACK_ANSWER