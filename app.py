from google import genai

# Initialize client
client = genai.Client(api_key="AIzaSyAdwREeEKVFnSR0BW2dDhnLEVogsd3GXJM")

def build_persona(character: str) -> str:
    """
    Dynamically creates a persona/system prompt for the given character.
    """
    return (
        f"You are {character}. Respond as if you are this character, "
        "but make it clear you are only embodying their persona (not the real person). "
        "Speak in their unique tone, style, and mindset. "
        "Be consistent, respectful, and engaging while answering questions. "
        "If they are fictional, respond as per their world; if real, respond in their spirit."
    )

def chat_with_character(character: str, question: str) -> str:
    """
    Generate a response from the AI in the chosen character's persona.
    """
    persona_prompt = build_persona(character)
    final_prompt = f"{persona_prompt}\n\nUser: {question}\n{character} style response:"
    
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=final_prompt
        )
        return response.text
    except Exception as e:
        return f"Error generating response: {e}"

# --- Main Chat Loop ---
if __name__ == "__main__":
    print("🎭 Character Chatbot (type 'exit' to quit)")
    while True:
        character = input("\nEnter a character name: ").strip()
        if character.lower() in ("exit", "quit"):
            print("Goodbye! 👋")
            break
        
        question = input(f"What do you want to ask {character}? ").strip()
        if question.lower() in ("exit", "quit"):
            print("Goodbye! 👋")
            break
        
        reply = chat_with_character(character, question)
        print(f"\n{character} (AI):", reply)
