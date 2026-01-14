from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
from typing import Optional
import logging

logger = logging.getLogger(__name__)

class EmailDeliveryError(Exception):
    pass

def send_contact_form_email(
    name: str,
    email: str,
    company: Optional[str],
    message: str,
    recipient_email: str = "hello@agentbridge.ai"
) -> bool:
    """
    Send contact form submission notification email
    
    Args:
        name: Sender's name
        email: Sender's email
        company: Sender's company (optional)
        message: Message content
        recipient_email: Email address to receive the notification
    
    Returns:
        bool: True if email sent successfully
        
    Raises:
        EmailDeliveryError: If email sending fails
    """
    
    # Check if SendGrid API key is configured
    sendgrid_api_key = os.getenv('SENDGRID_API_KEY')
    sender_email = os.getenv('SENDER_EMAIL', 'noreply@agentbridge.ai')
    
    if not sendgrid_api_key:
        logger.warning("SendGrid API key not configured. Email not sent.")
        # In development, we'll just log instead of sending
        logger.info(f"Contact form submission from {name} ({email})")
        return True
    
    # Create email subject
    subject = f"New Contact Form Submission from {name}"
    
    # Create HTML content
    company_html = f"<p><strong>Company:</strong> {company}</p>" if company else ""
    
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #00FFD1; border-bottom: 2px solid #00FFD1; padding-bottom: 10px;">
                New Contact Form Submission
            </h2>
            
            <div style="background-color: #f5f5f5; padding: 20px; margin: 20px 0; border-left: 4px solid #00FFD1;">
                <h3 style="margin-top: 0;">Contact Details</h3>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> <a href="mailto:{email}">{email}</a></p>
                {company_html}
            </div>
            
            <div style="margin: 20px 0;">
                <h3>Message</h3>
                <div style="background-color: #fff; padding: 15px; border: 1px solid #ddd;">
                    <p style="white-space: pre-wrap;">{message}</p>
                </div>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
                <p>This email was sent from the Agent Bridge contact form.</p>
                <p>Reply directly to this email to respond to {name}.</p>
            </div>
        </body>
    </html>
    """
    
    # Create plain text version
    plain_content = f"""
New Contact Form Submission

Contact Details:
- Name: {name}
- Email: {email}
- Company: {company if company else 'Not provided'}

Message:
{message}

---
This email was sent from the Agent Bridge contact form.
Reply directly to this email to respond to {name}.
    """
    
    try:
        # Create SendGrid mail object with reply-to
        mail = Mail(
            from_email=sender_email,
            to_emails=recipient_email,
            subject=subject,
            plain_text_content=plain_content,
            html_content=html_content
        )
        
        # Set reply-to as the sender's email for easy response
        mail.reply_to = email
        
        # Send email
        sg = SendGridAPIClient(sendgrid_api_key)
        response = sg.send(mail)
        
        if response.status_code == 202:
            logger.info(f"Contact form email sent successfully to {recipient_email}")
            return True
        else:
            logger.error(f"SendGrid returned status code: {response.status_code}")
            return False
            
    except Exception as e:
        logger.error(f"Failed to send contact form email: {str(e)}")
        raise EmailDeliveryError(f"Failed to send email: {str(e)}")


def send_confirmation_email_to_sender(
    name: str,
    email: str
) -> bool:
    """
    Send confirmation email to the person who submitted the contact form
    
    Args:
        name: Sender's name
        email: Sender's email
    
    Returns:
        bool: True if email sent successfully
    """
    
    sendgrid_api_key = os.getenv('SENDGRID_API_KEY')
    sender_email = os.getenv('SENDER_EMAIL', 'noreply@agentbridge.ai')
    
    if not sendgrid_api_key:
        logger.warning("SendGrid API key not configured. Confirmation email not sent.")
        return True
    
    subject = "Thank you for contacting Agent Bridge"
    
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #00FFD1; border-bottom: 2px solid #00FFD1; padding-bottom: 10px;">
                Thank You for Reaching Out
            </h2>
            
            <p>Hi {name},</p>
            
            <p>Thank you for contacting Agent Bridge. We've received your message and will get back to you within 24 hours.</p>
            
            <p>In the meantime, feel free to explore our <a href="https://agentbridge.ai" style="color: #00FFD1;">website</a> 
            to learn more about our AI DevRel and integration services.</p>
            
            <div style="margin: 30px 0; padding: 20px; background-color: #f5f5f5; border-left: 4px solid #00FFD1;">
                <h3 style="margin-top: 0;">What We Do</h3>
                <ul>
                    <li>AI Framework Integrations</li>
                    <li>LLM Platform Integrations</li>
                    <li>Developer Experience Engineering</li>
                    <li>Reference Architectures & Demos</li>
                </ul>
            </div>
            
            <p>Best regards,<br>
            <strong>Tushar Singh</strong><br>
            Founder & Lead Engineer<br>
            Agent Bridge</p>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
                <p>Agent Bridge - Bridging Agentic AI from Concept to Production</p>
            </div>
        </body>
    </html>
    """
    
    try:
        mail = Mail(
            from_email=sender_email,
            to_emails=email,
            subject=subject,
            html_content=html_content
        )
        
        sg = SendGridAPIClient(sendgrid_api_key)
        response = sg.send(mail)
        
        if response.status_code == 202:
            logger.info(f"Confirmation email sent successfully to {email}")
            return True
        else:
            logger.error(f"SendGrid returned status code: {response.status_code}")
            return False
            
    except Exception as e:
        logger.error(f"Failed to send confirmation email: {str(e)}")
        # Don't raise error for confirmation email - it's not critical
        return False
