from fastapi import APIRouter, UploadFile, File
from services.excel_to_pdf_service import excel_to_pdf_service

router = APIRouter()

@router.post("/excel-to-pdf")
async def excel_to_pdf(
    file: UploadFile = File(...)
):
    return await excel_to_pdf_service(file)