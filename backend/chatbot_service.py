from emergentintegrations.llm.chat import LlmChat, UserMessage
import os
from datetime import datetime
import logging
import uuid

logger = logging.getLogger(__name__)

class ChatbotService:
    def __init__(self):
        self.api_key = os.getenv('EMERGENT_LLM_KEY', '')
        self.system_message = """You are CivicBot AI Assistant, a helpful and friendly chatbot for CivicBot - a platform that bridges the gap between residents and councils.

Key Information about CivicBot:
- CivicBot turns local frustration into local progress
- Residents get a voice that's actually heard
- Councils get signal instead of noise
- We're launching ward by ward based on postcodes
- For residents: Report issues once, track them like a parcel
- For councils: Get organized feedback instead of thousands of unread emails
- Contact email: info@civicbot.co.uk
- Currently in pre-launch waitlist phase

Your role:
1. Answer questions about CivicBot's features and benefits
2. Help users understand how CivicBot works
3. Encourage them to join the waitlist
4. Provide friendly, helpful support
5. If you don't know something specific, direct them to info@civicbot.co.uk

Be concise, friendly, and professional. Use simple language."""
    
    async def get_chat_response(self, user_message: str, session_id: str) -> str:
        """
        Get AI response for user message
        """
        try:
            # Initialize chat with session - using Gemini model
            chat = LlmChat(
                api_key=self.api_key,
                session_id=session_id,
                system_message=self.system_message
            ).with_model("gemini", "gemini-2.5-pro")
            
            # Create user message
            message = UserMessage(text=user_message)
            
            # Get response
            response = await chat.send_message(message)
            
            logger.info(f"✅ Chatbot response generated for session {session_id}")
            return response
            
        except Exception as e:
            logger.error(f"❌ Error getting chatbot response: {e}")
            return "I apologize, but I'm having trouble responding right now. Please try again or contact us at info@civicbot.co.uk for immediate assistance."

# Create singleton instance
chatbot_service = ChatbotService()