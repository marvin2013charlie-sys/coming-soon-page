from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, Literal


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str


BlogCategory = Literal["Council Innovation", "Civic Data", "Resident Voice", "Updates"]


class BlogCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    slug: Optional[str] = None
    excerpt: str = Field(min_length=10, max_length=400)
    content: str = Field(min_length=20)
    cover_image_url: Optional[str] = None
    category: BlogCategory
    published: bool = True


class BlogUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=3, max_length=200)
    slug: Optional[str] = None
    excerpt: Optional[str] = Field(default=None, min_length=10, max_length=400)
    content: Optional[str] = Field(default=None, min_length=20)
    cover_image_url: Optional[str] = None
    category: Optional[BlogCategory] = None
    published: Optional[bool] = None


class BlogResponse(BaseModel):
    id: str
    title: str
    slug: str
    excerpt: str
    content: str
    cover_image_url: Optional[str] = None
    category: str
    author: str = "CivicBot Team"
    published: bool
    created_at: datetime
    updated_at: datetime
