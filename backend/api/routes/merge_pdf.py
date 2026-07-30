from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

from services.merge_pdf_service import merge_pdf_service

router = APIRouter()


@router.post("/merge-pdf")
async def merge_pdf(
    files: list[UploadFile] = File(...)
):
    return await merge_pdf_service(files)