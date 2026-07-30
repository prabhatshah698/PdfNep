import os
import uuid

from PIL import Image
import traceback
from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import UPLOAD_DIR, PDF_DIR

ALLOWED_EXTENSIONS = (
    ".jpg",
    ".jpeg",
    ".png",
    ".bmp",
    ".tiff",
    ".tif",
    ".webp",
    ".gif",
)


async def images_to_pdf_service(files: list[UploadFile]):

    if len(files) == 0:
        raise HTTPException(
            status_code=400,
            detail="Please upload at least one image."
        )

    images = []

    file_id = str(uuid.uuid4())

    output_path = os.path.join(
        PDF_DIR,
        f"{file_id}.pdf"
    )

    try:

        for file in files:

            ext = os.path.splitext(file.filename.lower())[1]

            if ext not in ALLOWED_EXTENSIONS:
                raise HTTPException(
                    status_code=400,
                    detail=f"{file.filename} is not supported."
                )

            input_path = os.path.join(
                UPLOAD_DIR,
                f"{uuid.uuid4()}{ext}"
            )

            with open(input_path, "wb") as f:
                f.write(await file.read())

            image = Image.open(input_path)

            # Convert transparent images
            if image.mode in ("RGBA", "LA", "P"):

                background = Image.new(
                    "RGB",
                    image.size,
                    (255, 255, 255)
                )

                if image.mode == "P":
                    image = image.convert("RGBA")

                background.paste(
                    image,
                    mask=image.split()[-1]
                )

                image = background

            else:
                image = image.convert("RGB")

            images.append(image)

        if not images:
            raise HTTPException(
                status_code=400,
                detail="No valid images found."
            )

        first = images[0]

        others = images[1:]

        first.save(
            output_path,
            save_all=True,
            append_images=others,
            resolution=100.0
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="converted.pdf"
    )