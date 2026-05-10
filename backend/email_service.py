import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
import logging
import os
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.smtp_server = os.getenv('SMTP_SERVER', 'smtp.zeptomail.eu')
        self.smtp_port = int(os.getenv('SMTP_PORT', '465'))
        self.username = os.getenv('SMTP_USERNAME', 'emailapikey')
        self.password = os.getenv('SMTP_PASSWORD', '')
        self.sender_email = os.getenv('SMTP_SENDER_EMAIL', 'kishan@civicbot.co.uk')
        self.sender_name = os.getenv('SMTP_SENDER_NAME', 'CivicBot Team')
        self.use_ssl = os.getenv('SMTP_USE_SSL', 'true').lower() == 'true'
    
    def send_confirmation_email(self, recipient_email: str, role: str) -> bool:
        """
        Send waitlist confirmation email to user
        Returns True if successful, False otherwise
        """
        try:
            subject = "Welcome to CivicBot Waitlist!"
            
            # Create HTML email template
            html_content = self._create_confirmation_template(recipient_email, role)
            
            # Create plain text version
            text_content = f"""Hello,

Thank you for joining the CivicBot waitlist!

Once we will be in your area, we'll be in touch with you.

We're launching ward by ward based on postcodes, and you'll be among the first to know when CivicBot arrives in your neighbourhood.

Your Role: {role.title()}

If you have any questions, feel free to reach out to us at info@civicbot.co.uk

Best regards,
The CivicBot Team

© 2026 CivicBot. Building bridges between residents and councils."""
            
            # Create message
            message = MIMEMultipart("alternative")
            message["Subject"] = subject
            message["From"] = f"{self.sender_name} <{self.sender_email}>"
            message["To"] = recipient_email
            
            # Attach both plain text and HTML
            text_part = MIMEText(text_content, "plain")
            html_part = MIMEText(html_content, "html")
            
            message.attach(text_part)
            message.attach(html_part)
            
            # Send email
            if self.use_ssl:
                context = ssl.create_default_context()
                with smtplib.SMTP_SSL(
                    self.smtp_server,
                    self.smtp_port,
                    context=context
                ) as server:
                    server.login(self.username, self.password)
                    server.sendmail(
                        self.sender_email,
                        recipient_email,
                        message.as_string()
                    )
            else:
                context = ssl.create_default_context()
                with smtplib.SMTP(self.smtp_server, self.smtp_port) as server:
                    server.starttls(context=context)
                    server.login(self.username, self.password)
                    server.sendmail(
                        self.sender_email,
                        recipient_email,
                        message.as_string()
                    )
            
            logger.info(f"✅ Confirmation email sent to {recipient_email}")
            return True
            
        except smtplib.SMTPAuthenticationError as e:
            logger.error(f"❌ SMTP authentication failed: {e}")
            return False
        except smtplib.SMTPException as e:
            logger.error(f"❌ SMTP error occurred: {e}")
            return False
        except Exception as e:
            logger.error(f"❌ Unexpected error sending email: {e}")
            return False
    
    def _create_confirmation_template(self, email: str, role: str) -> str:
        """Create HTML email template"""
        current_year = datetime.now().year
        
        role_descriptions = {
            "resident": "Resident - You live in our community",
            "council": "Council Member - You represent community leadership",
            "curious": "Curious - You're interested in learning more"
        }
        
        role_description = role_descriptions.get(role, role.title())
        
        html = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to CivicBot</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f4; color: #0f172a;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f4; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <!-- Header with Logo -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%); padding: 40px 40px 30px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">Welcome to CivicBot!</h1>
                        </td>
                    </tr>
                    
                    <!-- Success Icon -->
                    <tr>
                        <td style="padding: 40px 40px 20px; text-align: center;">
                            <div style="width: 80px; height: 80px; margin: 0 auto; background-color: #8B5CF6; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2"/>
                                    <path d="M8 12L11 15L16 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Main Content -->
                    <tr>
                        <td style="padding: 0 40px 30px;">
                            <p style="margin: 0 0 20px; font-size: 18px; line-height: 1.6; color: #1e293b; text-align: center;">
                                Thank you for joining our waitlist!
                            </p>
                            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #475569; text-align: center;">
                                <strong>Once we will be in your area, we'll be in touch with you.</strong>
                            </p>
                            <p style="margin: 0 0 30px; font-size: 15px; line-height: 1.6; color: #64748b; text-align: center;">
                                We're launching ward by ward based on postcodes, and you'll be among the first to know when CivicBot arrives in your neighbourhood.
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Details Box -->
                    <tr>
                        <td style="padding: 0 40px 30px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
                                <tr>
                                    <td style="padding: 24px;">
                                        <p style="margin: 0 0 12px; font-size: 13px; font-weight: 600; color: #8B5CF6; text-transform: uppercase; letter-spacing: 0.5px;">Your Registration Details</p>
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 14px; color: #64748b; font-weight: 500;">Email:</td>
                                                <td style="padding: 8px 0; font-size: 14px; color: #1e293b; text-align: right;">{email}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 14px; color: #64748b; font-weight: 500;">Role:</td>
                                                <td style="padding: 8px 0; font-size: 14px; color: #1e293b; text-align: right;">{role_description}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 14px; color: #64748b; font-weight: 500;">Date Joined:</td>
                                                <td style="padding: 8px 0; font-size: 14px; color: #1e293b; text-align: right;">{datetime.now().strftime('%B %d, %Y')}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Contact Info -->
                    <tr>
                        <td style="padding: 0 40px 30px; text-align: center;">
                            <p style="margin: 0 0 8px; font-size: 14px; color: #64748b;">Have questions?</p>
                            <a href="mailto:info@civicbot.co.uk" style="color: #8B5CF6; text-decoration: none; font-weight: 600; font-size: 14px;">info@civicbot.co.uk</a>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 30px 40px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center;">
                            <p style="margin: 0 0 8px; font-size: 14px; color: #1e293b; font-weight: 600;">CivicBot</p>
                            <p style="margin: 0 0 4px; font-size: 13px; color: #64748b;">Building bridges between residents and councils</p>
                            <p style="margin: 0; font-size: 12px; color: #94a3b8;">© {current_year} CivicBot. All rights reserved.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
        """
        return html

# Create singleton instance
email_service = EmailService()