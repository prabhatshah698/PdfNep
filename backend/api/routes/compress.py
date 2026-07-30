from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import Form

from services.compression_service import (
    compress_pdf_service,
)

router = APIRouter()


@router.post("/pdf-compressor")
async def compress_pdf(
    file: UploadFile = File(...),
    quality: str = Form("ebook"),
):
    return await compress_pdf_service(
        file,
        quality,
    )
