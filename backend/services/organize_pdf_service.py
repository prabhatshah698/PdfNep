import os
import json

from fastapi.responses import FileResponse

from pypdf import (
    PdfReader,
    PdfWriter,
)

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
)


async def organize_pdf_service(

    file,

    order,

    rotation,

):

    input_path = os.path.join(
        UPLOAD_DIR,
        file.filename,
    )

    with open(input_path,"wb") as f:
        f.write(await file.read())

    reader = PdfReader(input_path)

    writer = PdfWriter()

    order = json.loads(order)

    rotation = json.loads(rotation)

    for page_no in order:

        page = reader.pages[
            page_no - 1
        ]

        angle = rotation.get(
            str(page_no),
            0
        )

        if angle:

            page.rotate(angle)

        writer.add_page(page)

    output = os.path.join(
        PDF_DIR,
        "organized.pdf"
    )

    with open(output,"wb") as f:

        writer.write(f)

    return FileResponse(

        output,

        media_type="application/pdf",

        filename="organized.pdf",

    )