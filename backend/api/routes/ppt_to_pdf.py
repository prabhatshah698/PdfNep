from fastapi import APIRouter, UploadFile, File

from services.ppt_service import ppt_to_pdf_service

router = APIRouter()


@router.post("/ppt-to-pdf/")
async def ppt_to_pdf(file: UploadFile = File(...)):
    return await ppt_to_pdf_service(file)