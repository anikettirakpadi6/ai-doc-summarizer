from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from app.services.document_service import extract_text
from app.services.ai_service import generate_summary
from app.schemas.summary import SummaryResponse

router = APIRouter()


@router.post("/summarize", response_model=SummaryResponse)
async def summarize_document(
    file: UploadFile = File(...), summary_length: str = Form("medium")
):
    try:
        if not file.filename:
            raise HTTPException(status_code=400, detail="Missing file name!")

        file_bytes = await file.read()

        document_text = extract_text(file_bytes, file.filename)

        if not document_text.strip():
            raise HTTPException(
                status_code=400, detail="Uploaded document contains no readable text"
            )

        summary = generate_summary(document_text, summary_length)

        return SummaryResponse(filename=file.filename, summary=summary)

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Failed to summarize document: {str(error)}")
