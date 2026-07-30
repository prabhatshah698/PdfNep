import os
import uuid

from fastapi import UploadFile
from fastapi.responses import FileResponse

from pypdf import PdfReader, PdfWriter

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
)


async def protect_pdf_service(
    file: UploadFile,
    password: str,
):
    # ==========================
    # Save uploaded PDF
    # ==========================

    uid = str(uuid.uuid4())

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{uid}.pdf",
    )

    with open(input_path, "wb") as f:
        f.write(await file.read())

    # ==========================
    # Read PDF
    # ==========================

    reader = PdfReader(input_path)

    writer = PdfWriter()

    for page in reader.pages:
        writer.add_page(page)

    # ==========================
    # Encrypt PDF
    # ==========================

    writer.encrypt(
        user_password=password,
        owner_password=password,
        use_128bit=True,
    )

    # ==========================
    # Save protected PDF
    # ==========================

    output_path = os.path.join(
        PDF_DIR,
        f"{uid}_protected.pdf",
    )

    with open(output_path, "wb") as output_file:
        writer.write(output_file)

    # ==========================
    # Return PDF
    # ==========================

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="protected.pdf",
    )