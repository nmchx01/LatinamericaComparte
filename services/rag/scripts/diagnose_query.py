import json
import sys
from pathlib import Path

import numpy as np

PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / "src"))

from rag.embeddings import create_embeddings, load_embedding_model
import faiss

model = load_embedding_model(
    "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2",
    local_files_only=True,
)
index = faiss.read_index(str(PROJECT_ROOT / "indexes/faiss.index"))

with open(PROJECT_ROOT / "data/processed/chunks.jsonl", encoding="utf-8") as f:
    chunks = [json.loads(line) for line in f if line.strip()]

query = "cuentame acerca de un testimonio"
vec = create_embeddings([query], model).astype("float32")
scores, indices = index.search(vec, 5)

print(f"Total chunks en index: {index.ntotal}")
print(f"Total chunks en jsonl: {len(chunks)}")
print(f"Query: {query!r}")
print()
for score, idx in zip(scores[0], indices[0]):
    if idx == -1:
        continue
    text_preview = chunks[int(idx)]["text"][:80].replace("\n", " ")
    chunk_id = chunks[int(idx)]["id"]
    print(f"Score: {score:.4f} | {chunk_id} | {text_preview}...")
