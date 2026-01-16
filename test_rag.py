import asyncio
from app.rag.qa_chain import answer_question

async def main():
    question = "Who is considered the policyholder?"
    print("\nQUESTION:")
    print(question)
    
    answer_data = await answer_question(question)
    
    print("\nANSWER:")
    print(answer_data["answer"])
    print("\nTAGS:")
    print(answer_data["tags"])

if __name__ == "__main__":
    asyncio.run(main())

