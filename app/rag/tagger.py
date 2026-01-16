import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

llm = ChatGroq(
   model="llama-3.1-8b-instant",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY")
)


def tag_insurance_entities(text: str):
    prompt = _get_tagging_prompt(text)
    response = llm.invoke(prompt)
    return response.content

async def tag_insurance_entities_async(text: str):
    prompt = _get_tagging_prompt(text)
    response = await llm.ainvoke(prompt)
    return response.content

def _get_tagging_prompt(text: str):
    return f"""
You are an insurance NLP expert.

Extract and tag IMPORTANT insurance-related entities from the text.
Use ONLY the following tag types:
- BENEFIT
- POLICY_TERM
- MONEY
- ROLE
- CONDITION
- PLAN_NAME

Return the output strictly in the following JSON format:
{{
  "BENEFIT": ["list of extracted strings"],
  "POLICY_TERM": ["list of extracted strings"],
  "MONEY": ["list of extracted strings"],
  "ROLE": ["list of extracted strings"],
  "CONDITION": ["list of extracted strings"],
  "PLAN_NAME": ["list of extracted strings"]
}}

Return empty lists if no entities are found for a category. Do not include any other keys.

Text:
{text}
"""

