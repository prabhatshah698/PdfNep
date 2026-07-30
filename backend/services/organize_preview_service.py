import os
import uuid
import fitz

from fastapi import UploadFile

from core.config import (
    UPLOAD_DIR,
    THUMBNAIL_DIR,
)


API_URL = os.getenv(
    "API_URL",
    "http://127.0.0.1:8000",
)

print("API_URL =", API_URL)


async def organize_preview_service(
    file: UploadFile,
):

    uid = str(uuid.uuid4())

    pdf_path = os.path.join(
        UPLOAD_DIR,
        f"{uid}.pdf"
    )

    with open(pdf_path, "wb") as f:
        f.write(await file.read())

    doc = fitz.open(pdf_path)

    pages = []

    folder = os.path.join(
        THUMBNAIL_DIR,
        uid,
    )

    os.makedirs(folder, exist_ok=True)

    for i in range(len(doc)):

        page = doc.load_page(i)

        pix = page.get_pixmap(
            matrix=fitz.Matrix(2,2)
        )

        image_path = os.path.join(
            folder,
            f"{i+1}.png"
        )

        pix.save(image_path)

        pages.append({

            "id": str(uuid.uuid4()),

            "pageNumber": i + 1,

            "rotation": 0,

            "thumbnail": f"{API_URL}/thumbnails/{uid}/{i+1}.png"

        })

    doc.close()

    return {

        "pages": pages,

        "pdfId": uid

    }