import fitz  # PyMuPDF
import os
import uuid
from PIL import Image

UPLOAD_DIR = "uploads/images"
os.makedirs(UPLOAD_DIR, exist_ok=True)


def rgb_to_hex(color: int):
    r = (color >> 16) & 255
    g = (color >> 8) & 255
    b = color & 255
    return f"#{r:02x}{g:02x}{b:02x}"


def extract_pdf(pdf_path: str):
    doc = fitz.open(pdf_path)

    pages = []

    for page_index, page in enumerate(doc):

        page_data = {
            "page": page_index + 1,
            "width": page.rect.width,
            "height": page.rect.height,
            "texts": [],
            "images": [],
        }

        # ==========================
        # Extract Text
        # ==========================
        text_dict = page.get_text("dict")

        for block in text_dict["blocks"]:

            if block["type"] != 0:
                continue

            for line in block["lines"]:

                for span in line["spans"]:

                    x0, y0, x1, y1 = span["bbox"]

                    page_data["texts"].append(
                        {
                            "id": str(uuid.uuid4()),
                            "text": span["text"],
                            "x": x0,
                            "y": y0,
                            "width": x1 - x0,
                            "height": y1 - y0,
                            "fontSize": span["size"],
                            "fontName": span["font"],
                            "color": rgb_to_hex(span["color"]),
                        }
                    )

        # ==========================
        # Extract Images
        # ==========================
        image_index = 0

        for img in page.get_images(full=True):

            xref = img[0]

            image = doc.extract_image(xref)

            image_bytes = image["image"]

            ext = image["ext"]

            image_name = f"{uuid.uuid4()}.{ext}"

            image_path = os.path.join(
                UPLOAD_DIR,
                image_name,
            )

            with open(image_path, "wb") as f:
                f.write(image_bytes)

            rects = page.get_image_rects(xref)

            if len(rects) == 0:
                continue

            rect = rects[0]

            page_data["images"].append(
                {
                    "id": str(uuid.uuid4()),
                    "src": f"/uploads/images/{image_name}",
                    "x": rect.x0,
                    "y": rect.y0,
                    "width": rect.width,
                    "height": rect.height,
                }
            )

            image_index += 1

        pages.append(page_data)

    doc.close()

    return {
        "pages": pages
    }