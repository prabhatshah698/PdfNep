from fastapi import APIRouter, UploadFile, File, Form
from services.split_pdf_service import split_pdf_service

router = APIRouter()

@router.post("/split-pdf")
async def split_pdf(
    file: UploadFile = File(...),
    mode: str = Form(...),
    ranges: str = Form(None),
    pages: str = Form(None),
    interval: int = Form(None),
):
    return await split_pdf_service(
        file,
        mode,
        ranges,
        pages,
        interval,
    )