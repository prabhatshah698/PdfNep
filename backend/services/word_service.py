import os
import uuid
import subprocess

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import UPLOAD_DIR, PDF_DIR

# Windows LibreOffice path
SOFFICE = r"C:\Program Files\LibreOffice\program\soffice.exe"


async def word_to_pdf_service(file: UploadFile):

    if not file.filename.lower().endswith(".docx"):
        raise HTTPException(
            status_code=400,
            detail="Only DOCX files are allowed."
        )

    file_id = str(uuid.uuid4())

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{file_id}.docx"
    )

    output_path = os.path.join(
        PDF_DIR,
        f"{file_id}.pdf"
    )

    # Save uploaded file
    with open(input_path, "wb") as f:
        f.write(await file.read())

    try:

        subprocess.run(
            [
                SOFFICE,
                "--headless",
                "--nologo",
                "--nofirststartwizard",
                "--convert-to",
                "pdf",
                "--outdir",
                PDF_DIR,
                input_path,
            ],
            check=True,
            capture_output=True,
            text=True,
        )

        if not os.path.exists(output_path):
            raise HTTPException(
                status_code=500,
                detail="PDF was not created."
            )

    except subprocess.CalledProcessError as e:

        raise HTTPException(
            status_code=500,
            detail=f"LibreOffice Error:\n{e.stderr}"
        )

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="output.pdf",
    )