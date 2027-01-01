import { useState } from "react";
import { Send, Mail, User, MessageSquare, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    // TODO: Integrate with backend API (e.g., Formspree, EmailJS, or Vercel Serverless Function)
    // For now, this is a mock submission
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      console.log("Form data:", formData);

      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setSuccess(false);
      }, 3000);
    }, 2000);
  };

  return (
    <main className="contact-page" id="main-content" aria-labelledby="contact-title">
      <div className="contact-content">
        <section className="contact-intro">
          <h1 className="contact-title" id="contact-title">Get In Touch</h1>
          <p className="contact-subtitle">
            Have a question or want to work together? Drop me a message!
          </p>
        </section>

        <section className="contact-form-panel" aria-labelledby="form-title">
          {success ? (
            <div className="success-message" role="status" aria-live="polite">
              <CheckCircle2 className="success-icon" aria-hidden="true" />
              <h2 className="success-title" id="form-title">Message Sent Successfully!</h2>
              <p className="success-text">
                Thank you for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <>
              <h2 className="form-title" id="form-title">Send Me a Message</h2>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-field">
                  <Label htmlFor="name" className="form-label">
                    <User className="label-icon" aria-hidden="true" />
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? "input-error" : ""}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-required="true"
                    disabled={loading}
                  />
                  {errors.name && (
                    <p className="error-message" id="name-error" role="alert">{errors.name}</p>
                  )}
                </div>

                <div className="form-field">
                  <Label htmlFor="email" className="form-label">
                    <Mail className="label-icon" aria-hidden="true" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-required="true"
                    disabled={loading}
                  />
                  {errors.email && (
                    <p className="error-message" id="email-error" role="alert">{errors.email}</p>
                  )}
                </div>

                <div className="form-field">
                  <Label htmlFor="message" className="form-label">
                    <MessageSquare className="label-icon" aria-hidden="true" />
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    className={errors.message ? "input-error" : ""}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    aria-required="true"
                    disabled={loading}
                  />
                  {errors.message && (
                    <p className="error-message" id="message-error" role="alert">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="submit-button"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="btn-icon spinning" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="btn-icon" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Contact;
