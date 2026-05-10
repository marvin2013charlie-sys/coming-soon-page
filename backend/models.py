from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, Literal

class WaitlistSignup(BaseModel):
    email: EmailStr
    role: Literal["resident", "council", "curious"]

class WaitlistEntry(BaseModel):
    email: str
    role: str
    created_at: datetime
    email_sent: bool = False
    email_sent_at: Optional[datetime] = None

class SignupResponse(BaseModel):
    success: bool
    message: str
    email: str