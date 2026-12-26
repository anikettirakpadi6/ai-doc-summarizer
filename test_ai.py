from app.services.ai_service import generate_summary

document = """
Our company generated revenue of 50 lakh rupees
in 2025.

The company has 25 employees.
Customer satisfaction increased by 15%.

The company plans to expand into three new cities
next year.
"""

summary = generate_summary(document, "short")

print("AI Summary:")
print(summary)
