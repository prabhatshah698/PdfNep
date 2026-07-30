import os
import uuid

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from pypdf import PdfReader, PdfWriter

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
)


async def unlock_pdf_service(
    file: UploadFile,
    password: str,
):
    uid = str(uuid.uuid4())

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{uid}.pdf",
    )

    output_path = os.path.join(
        PDF_DIR,
        f"{uid}_unlocked.pdf",
    )

    # -------------------------
    # Save Uploaded PDF
    # -------------------------

    with open(input_path, "wb") as f:
        f.write(await file.read())

    try:
        reader = PdfReader(input_path)

        # -------------------------
        # Check Encryption
        # -------------------------

        if reader.is_encrypted:

            success = reader.decrypt(password)

            if success == 0:
                raise HTTPException(
                    status_code=400,
                    detail="Incorrect password."
                )

        writer = PdfWriter()

        # -------------------------
        # Copy Pages
        # -------------------------

        for page in reader.pages:
            writer.add_page(page)

        # -------------------------
        # Save Unlocked PDF
        # -------------------------

        with open(output_path, "wb") as f:
            writer.write(f)

        return FileResponse(
            output_path,
            media_type="application/pdf",
            filename="unlocked.pdf",
        )

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )