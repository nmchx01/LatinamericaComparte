import os
from dotenv import load_dotenv

load_dotenv(override=True)

FAISS_INDEX_PATH = os.getenv("FAISS_INDEX_PATH", "indexes/faiss.index")
TOP_K_RETRIEVAL = int(os.getenv("TOP_K_RETRIEVAL", "3"))
