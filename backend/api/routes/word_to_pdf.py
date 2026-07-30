from fastapi import APIRouter, UploadFile, File

from services.word_service import word_to_pdf_service

router = APIRouter()


@router.post("/word-to-pdf/")
async def word_to_pdf(file: UploadFile = File(...)):
    return await word_to_pdf_service(file)