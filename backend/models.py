from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, Literal

class WaitlistSignup(BaseModel):
    email: EmailStr
    role: Literal["resident", "council", "curious"]
    postcode: str

class WaitlistEntry(BaseModel):
    email: str
    role: str
    postcode: str
    council_name: Optional[str] = None
    council_area: Optional[str] = None
    created_at: datetime
    email_sent: bool = False
    email_sent_at: Optional[datetime] = None

class SignupResponse(BaseModel):
    success: bool
    message: str
    email: str
    council_name: Optional[str] = None
    council_area: Optional[str] = None
    postcode: str