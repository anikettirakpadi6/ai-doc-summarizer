import fitz

def extract_text(file_bytes: bytes, filename: str) -> str:
    extension = filename.lower().split(".")[-1]
    
    if extension == "pdf":
        return extract_pdf_text(file_bytes)
    elif extension == "txt":
        return file_bytes.decode("utf-8-sig")
    else:
        raise ValueError("Unsupported file format! (Use PDF or TXT)")
      
def extract_pdf_text(file_bytes: bytes) -> str:
    document = fitz.open(stream=file_bytes, filetype="pdf")
    
    extracted_text = []
    
    for page in document:
        page_text = page.get_text()
        extracted_text.append(page_text)
        
    document.close()
    
    return "\n".join(extracted_text)  