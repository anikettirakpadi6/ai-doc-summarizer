from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.summarizer import router as summarizer_router

app = FastAPI(
    title="AI Document Summarizer",
    description="Upload documents and generate AI summaries",
    version="1.0.0",
)

app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:5173"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"]
)


@app.get("/")
def home():
    return {"message": "AI Document Summarizer API is running"}
  
app.include_router(summarizer_router)  
