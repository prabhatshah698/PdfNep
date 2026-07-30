from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
)

from services.organize_preview_service import (
    organize_preview_service,
)

from services.organize_pdf_service import (
    organize_pdf_service,
)

router = APIRouter()

# -------------------------------
# Preview
# -------------------------------

@router.post("/organize-pdf/preview")
async def preview_pdf(

    file: UploadFile = File(...)

):

    return await organize_preview_service(
        file
    )


# -------------------------------
# Save
# -------------------------------

@router.post("/organize-pdf")
async def organize_pdf(

    file: UploadFile = File(...),

    order: str = Form(...),

    rotation: str = Form(...),

):

    return await organize_pdf_service(

        file,

        order,

        rotation,

    )