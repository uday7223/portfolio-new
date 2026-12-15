import React, { useRef, useState, useEffect } from "react";
import emailjs from "emailjs-com";
import { Mail, MapPin, Phone } from "lucide-react";
import { profileInfo } from "../data/portfolioData";

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        form.current.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Email send error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusMessage = () => {
    if (submitStatus === "success") {
      return (
        <div className="p-[12px_20px] m-[20px_auto] rounded-[8px] max-w-[80%] text-center font-semibold bg-[#d4edda] text-[#155724] border border-[#c3e6cb]">
          Message sent successfully!
        </div>
      );
    }
    if (submitStatus === "error") {
      return (
        <div className="p-[12px_20px] m-[20px_auto] rounded-[8px] max-w-[80%] text-center font-semibold bg-[#f8d7da] text-[#721c24] border border-[#f5c6cb]">
          Failed to send message. Please try again.
        </div>
      );
    }
    return null;
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center py-20 px-4 bg-background text-foreground scroll-mt-24"
      data-aos="fade-up"
    >
      <div className="text-center mb-8 w-full max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[40px] font-bold tracking-[2px] mb-4 text-foreground">
          CONTACT
        </h2>
        <p className="text-[17px] md:text-[20px] font-medium leading-[1.6] text-muted-foreground">
          Feel free to reach out directly or submit the form below and I will
          get back to you as soon as possible.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <a
            href={`mailto:${profileInfo.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-primary transition-colors no-underline"
          >
            <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>{profileInfo.email}</span>
          </a>
          <a
            href={`tel:${profileInfo.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-primary transition-colors no-underline"
          >
            <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>{profileInfo.phone}</span>
          </a>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>{profileInfo.location}</span>
          </span>
        </div>
      </div>

      {getStatusMessage()}

      <form
        className="w-[95%] max-w-[600px] flex flex-col bg-card dark:bg-card p-[32px_24px] md:p-[40px_30px] rounded-[20px] my-8 mx-auto shadow-lg border border-border"
        ref={form}
        onSubmit={sendEmail}
        data-aos="zoom-in"
      >
        <div className="mb-[22px] relative">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            required
            aria-label="Your name"
            className="w-full p-[15px_20px] border-[2px] border-input rounded-[12px] bg-background text-foreground text-[16px] font-medium transition-all duration-300 placeholder:text-muted-foreground placeholder:font-normal focus:outline-none focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary focus:-translate-y-[2px] hover:border-primary/50"
          />
        </div>

        <div className="mb-[22px] relative">
          <input
            type="email"
            name="email"
            placeholder="your.email@example.com"
            required
            aria-label="Your email address"
            className="w-full p-[15px_20px] border-[2px] border-input rounded-[12px] bg-background text-foreground text-[16px] font-medium transition-all duration-300 placeholder:text-muted-foreground placeholder:font-normal focus:outline-none focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary focus:-translate-y-[2px] hover:border-primary/50"
          />
        </div>

        <div className="mb-[22px] relative">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (Optional)"
            maxLength="15"
            pattern="[0-9+\-\s]{7,15}"
            aria-label="Your phone number (optional)"
            className="w-full p-[15px_20px] border-[2px] border-input rounded-[12px] bg-background text-foreground text-[16px] font-medium transition-all duration-300 placeholder:text-muted-foreground placeholder:font-normal focus:outline-none focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary focus:-translate-y-[2px] hover:border-primary/50"
          />
        </div>

        <div className="mb-[22px] relative">
          <textarea
            name="message"
            placeholder="Tell me about your project or opportunity..."
            required
            rows="4"
            aria-label="Your message"
            className="w-full p-[15px_20px] border-[2px] border-input rounded-[12px] bg-background text-foreground text-[16px] font-medium transition-all duration-300 placeholder:text-muted-foreground placeholder:font-normal focus:outline-none focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary focus:-translate-y-[2px] hover:border-primary/50 min-h-[120px] resize-y font-inherit leading-[1.6]"
          />
        </div>

        <button
          type="submit"
          className="bg-primary text-primary-foreground border-none p-[15px_40px] rounded-[25px] text-[17px] font-semibold cursor-pointer transition-all duration-300 mt-[12px] mx-auto min-w-[180px] relative overflow-hidden shadow-md hover:not:disabled:-translate-y-[3px] hover:not:disabled:shadow-lg active:-translate-y-[1px] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          disabled={isSubmitting}
          aria-label={isSubmitting ? "Sending message..." : "Send message"}
        >
          {isSubmitting ? (
            <>
              <span className="inline-block w-[16px] h-[16px] border-[2px] border-white/30 rounded-full border-t-white animate-spin mr-[8px]"></span>
              SENDING...
            </>
          ) : (
            "SEND MESSAGE"
          )}
        </button>
      </form>
    </section>
  );
};

export default Contact;
