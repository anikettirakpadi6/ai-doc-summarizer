import ollama


def generate_summary(document_text: str, summary_length: str = "medium") -> str:

    prompt = f"""
    You are an AI document summarizer.

    Summarize the following document.

    Summary length: {summary_length}

    Instructions:
    - Identify the main topic.
    - Highlight important information.
    - Include important figures and facts.
    - Use simple and clear language.
    - Do not invent information.
    - Use bullet points where appropriate.

    Document:
    {document_text}
    """

    response = ollama.chat(
        model="qwen3.5:0.8b", messages=[{"role": "user", "content": prompt}]
    )

    content = response.message.content
    
    if not content:
        raise ValueError("AI model returned an empty response")

    return content
