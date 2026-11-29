# Modern, optimized import path for LangChain Ollama integration
from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage

# Load local Gemma model safely
llm = ChatOllama(model="gemma:2b")

print("AIShield Chatbot Started")
print("Type 'exit' to stop")

while True:
    user_input = input("You: ")

    if user_input.lower() == "exit":
        break
        
    print("Thinking...")
    
    # Process text payload safely in-memory
    response = llm.invoke([
        HumanMessage(content=user_input)
    ])

    # Fixed syntax: cleanly prints the response content string 
    print("AI:", response.content)

# from langchain_community.chat_models.ollama import ChatOllama

# llm = ChatOllama(model="gemma:2b")

# print("Testing AI...")

# response = llm.invoke("Hello")

# print(response)