from fastapi import APIRouter, UploadFile, File

from services.image_service import images_to_pdf_service

router = APIRouter()


@router.post("/image-to-pdf")
async def image_to_pdf(
    files: list[UploadFile] = File(...)
):
    return await images_to_pdf_service(files)