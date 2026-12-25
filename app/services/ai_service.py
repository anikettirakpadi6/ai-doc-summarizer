import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("OPEN_API_KEY")

if not api_key:
    raise ValueError("Missing OPEN_API_KEY!")
  
client = OpenAI(api_key=api_key)

def generate_summary(document_text: str, summary_length: str = "medium") -> str:
    prompt = f""" 
    Summarize the document.
    
    Summary length: {summary_length}
    
    Instructions:
    - Identify the main topic.
    - Highlight important information.
    - Include important figures and facts.
    - Use simple and clear language.
    - Do not invent information.
    - Use bullet points where appropriate.

    Document: {document_text}    
    """
    
    response = client.responses.create(
      model="gpt-5-mini",
      input=prompt
    )
    
    return response.output_text  