import os
import uuid
import zipfile
import shutil

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse
from pypdf import PdfReader, PdfWriter

from core.config import UPLOAD_DIR, PDF_DIR


async def split_pdf_service(
    file: UploadFile,
    mode: str,
    ranges: str = None,
    pages: str = None,
    interval: int = None,
):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    uid = str(uuid.uuid4())

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{uid}.pdf",
    )

    with open(input_path, "wb") as f:
        f.write(await file.read())

    reader = PdfReader(input_path)

    total_pages = len(reader.pages)

    output_folder = os.path.join(
        PDF_DIR,
        uid,
    )

    os.makedirs(output_folder, exist_ok=True)

    # ============================================
    # Split Every Page
    # ============================================

    if mode == "every-page":

        for i in range(total_pages):

            writer = PdfWriter()

            writer.add_page(reader.pages[i])

            output = os.path.join(
                output_folder,
                f"page-{i+1}.pdf",
            )

            with open(output, "wb") as f:
                writer.write(f)

    # ============================================
    # Page Ranges
    # Example:
    # 1-5
    # 6-10
    # ============================================

    elif mode == "range":

        if not ranges:
            raise HTTPException(
                400,
                "Ranges are required."
            )

        parts = [
            x.strip()
            for x in ranges.split(",")
            if x.strip()
        ]

        count = 1

        for item in parts:

            start, end = item.split("-")

            start = int(start)
            end = int(end)

            writer = PdfWriter()

            for page in range(start - 1, end):
                writer.add_page(reader.pages[page])

            output = os.path.join(
                output_folder,
                f"part-{count}.pdf",
            )

            with open(output, "wb") as f:
                writer.write(f)

            count += 1

    # ============================================
    # Extract Specific Pages
    # Example:
    # 1,3,5,7
    # ============================================

    elif mode == "specific":

        if not pages:
            raise HTTPException(
                400,
                "Pages are required."
            )

        writer = PdfWriter()

        page_numbers = [
            int(x.strip())
            for x in pages.split(",")
        ]

        for p in page_numbers:
            writer.add_page(reader.pages[p - 1])

        output = os.path.join(
            output_folder,
            "selected-pages.pdf",
        )

        with open(output, "wb") as f:
            writer.write(f)

    # ============================================
    # Every N Pages
    # ============================================

    elif mode == "interval":

        if interval is None or interval <= 0:
            raise HTTPException(
                400,
                "Invalid interval."
            )

        count = 1

        for start in range(
            0,
            total_pages,
            interval,
        ):

            writer = PdfWriter()

            end = min(
                start + interval,
                total_pages,
            )

            for page in range(start, end):
                writer.add_page(reader.pages[page])

            output = os.path.join(
                output_folder,
                f"part-{count}.pdf",
            )

            with open(output, "wb") as f:
                writer.write(f)

            count += 1

    else:

        raise HTTPException(
            400,
            "Invalid split mode."
        )

    # ============================================
    # Create ZIP
    # ============================================

    zip_path = os.path.join(
        PDF_DIR,
        f"{uid}.zip",
    )

    with zipfile.ZipFile(
        zip_path,
        "w",
        zipfile.ZIP_DEFLATED,
    ) as zipf:

        for root, dirs, files in os.walk(output_folder):

            for file_name in files:

                file_path = os.path.join(
                    root,
                    file_name,
                )

                zipf.write(
                    file_path,
                    arcname=file_name,
                )

    shutil.rmtree(output_folder)

    return FileResponse(
        zip_path,
        media_type="application/zip",
        filename="split.zip",
    )