from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
)

from services.protect_pdf_service import (
    protect_pdf_service,
)

router = APIRouter()


@router.post("/protect-pdf")
async def protect_pdf(

    file: UploadFile = File(...),

    password: str = Form(...),

):

    return await protect_pdf_service(

        file,

        password,

    )