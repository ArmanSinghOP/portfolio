from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import smtplib
from email.message import EmailMessage
import os

app = FastAPI()

# Enable CORS so the React frontend can talk to the FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactForm(BaseModel):
    name: str
    email: str
    message: str

@app.post("/api/contact")
async def submit_contact_form(form: ContactForm):
    # Retrieve SMTP credentials from environment variables
    # For a real Gmail address, you should use an "App Password"
    sender_email = os.environ.get("SENDER_EMAIL")
    sender_password = os.environ.get("SENDER_PASSWORD")
    receiver_email = os.environ.get("RECEIVER_EMAIL", sender_email) # Defaults to sending to yourself
    smtp_server = os.environ.get("SMTP_SERVER", "smtp.gmail.com")
    smtp_port = int(os.environ.get("SMTP_PORT", 465))

    if not sender_email or not sender_password:
        # If env vars aren't set, fallback to simulated success for testing
        print(f"--- Contact Form Submission ---")
        print(f"Name: {form.name}")
        print(f"Email: {form.email}")
        print(f"Message: {form.message}")
        print(f"-------------------------------")
        print("Note: To actually send an email, set SENDER_EMAIL and SENDER_PASSWORD environment variables.")
        return {"status": "success", "message": "Simulated success (set email env vars for real delivery)"}

    try:
        msg = EmailMessage()
        msg.set_content(f"Name: {form.name}\nEmail: {form.email}\n\nMessage:\n{form.message}")
        msg['Subject'] = f"New Contact Request from {form.name}"
        msg['From'] = sender_email
        msg['To'] = receiver_email

        server = smtplib.SMTP_SSL(smtp_server, smtp_port)
        server.login(sender_email, sender_password)
        server.send_message(msg)
        server.quit()
        return {"status": "success", "message": "Email sent successfully!"}
    except Exception as e:
        print(f"Error sending email: {e}")
        raise HTTPException(status_code=500, detail="Failed to send email. Please check server logs.")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
