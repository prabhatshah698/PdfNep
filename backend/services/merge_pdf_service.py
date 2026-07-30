import os
import uuid

from pypdf import PdfWriter

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import UPLOAD_DIR, PDF_DIR


async def merge_pdf_service(files: list[UploadFile]):

    if len(files) < 2:
        raise HTTPException(
            status_code=400,
            detail="Select at least two PDF files."
        )

    writer = PdfWriter()

    uploaded_files = []

    try:

        for file in files:

            if not file.filename.lower().endswith(".pdf"):
                raise HTTPException(
                    status_code=400,
                    detail=f"{file.filename} is not a PDF."
                )

            temp_path = os.path.join(
                UPLOAD_DIR,
                f"{uuid.uuid4()}.pdf"
            )

            with open(temp_path, "wb") as f:
                f.write(await file.read())

            uploaded_files.append(temp_path)

            writer.append(temp_path)

        output_path = os.path.join(
            PDF_DIR,
            f"{uuid.uuid4()}.pdf"
        )

        with open(output_path, "wb") as output:
            writer.write(output)

        writer.close()

        return FileResponse(
            output_path,
            media_type="application/pdf",
            filename="merged.pdf"
        )

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:

        writer.close()

        for path in uploaded_files:
            if os.path.exists(path):
                os.remove(path)