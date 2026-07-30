from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
)

from services.unlock_pdf_service import (
    unlock_pdf_service,
)

router = APIRouter()


@router.post("/unlock-pdf")
async def unlock_pdf(
    file: UploadFile = File(...),
    password: str = Form(...),
):
    return await unlock_pdf_service(
        file,
        password,
    )