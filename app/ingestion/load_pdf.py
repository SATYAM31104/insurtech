import fitz  # PyMuPDF
import os
import logging
from typing import Optional

logger = logging.getLogger(__name__)

def load_pdf(file_path: str) -> str:
    """
    Fast and reliable PDF text extraction with proper error handling.
    
    Args:
        file_path: Path to the PDF file
        
    Returns:
        Extracted text from the PDF
        
    Raises:
        FileNotFoundError: If the PDF file doesn't exist
        ValueError: If the file is not a valid PDF
        PermissionError: If the file cannot be read due to permissions
        Exception: For other PDF processing errors
    """
    # Validate input
    if not file_path:
        raise ValueError("File path cannot be empty")
    
    # Check if file exists
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"PDF file not found: {file_path}")
    
    # Check if file is readable
    if not os.access(file_path, os.R_OK):
        raise PermissionError(f"Cannot read PDF file: {file_path}")
    
    doc = None
    try:
        # Open PDF document
        doc = fitz.open(file_path)
        
        # Check if it's a valid PDF
        if doc.page_count == 0:
            logger.warning(f"PDF file appears to be empty: {file_path}")
            return ""
        
        text = ""
        
        # Extract text from each page
        for page_num in range(doc.page_count):
            try:
                page = doc[page_num]
                page_text = page.get_text()
                text += page_text
            except Exception as e:
                logger.warning(f"Error extracting text from page {page_num + 1}: {e}")
                continue
        
        return text
        
    except fitz.FileDataError as e:
        raise ValueError(f"Invalid or corrupted PDF file: {file_path}") from e
    except Exception as e:
        logger.error(f"Error processing PDF {file_path}: {e}")
        raise Exception(f"Failed to process PDF: {e}") from e
    finally:
        # Ensure document is properly closed
        if doc is not None:
            doc.close()

