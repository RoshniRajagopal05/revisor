
from io import BytesIO
from pathlib import Path

from pypdf import PdfReader


def extract_text(file):
    """
    Extract text from an uploaded PDF or TXT file.
    """

    extension = Path(file.name).suffix.lower()

    if extension == ".pdf":
        pdf = PdfReader(BytesIO(file.read()))

        extracted_text = []

        for page in pdf.pages:
            page_text = page.extract_text() or ""
            extracted_text.append(page_text)

        return "\n\n".join(extracted_text)

    elif extension == ".txt":
        return file.read().decode("utf-8-sig")

    else:
        raise ValueError("Only PDF and TXT files are supported.")


def clean_content(content):
    """
    Normalize text formatting while preserving its meaning.
    """

    lines = content.splitlines()

    cleaned_lines = []

    for line in lines:
        line = line.strip()

        if line:
            cleaned_lines.append(line)

    cleaned_text = "\n".join(cleaned_lines)

    return cleaned_text
