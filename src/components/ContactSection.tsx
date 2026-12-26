"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { safetyServices } from "@/data/services";

interface ContactSectionProps {
  selectedService?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState("Apartment / Flat");
  const [service, setService] = useState(selectedService || safetyServices[0].title);
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          propertyType,
          service,
          message,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setFeedback(
        data.message || "Thank you! Your enquiry has been recorded."
      );
      setName("");
      setPhone("");
      setEmail("");
      setCity("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Unable to submit right now. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#C6C9CC]/12 bg-[#101820] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Panel — Clearly Marked Placeholders */}
          <div className="lg:col-span-5">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              Contact &amp; Quotation
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.04] text-[#F7F7F3]"
            >
              Request Your Free Quote.
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-[#C6C9CC]/80">
              Share your space details and preferred safety solution. We will prepare a
              tailored site-assessment plan without obligation.
            </p>

            <div className="mt-10 divide-y divide-[#C6C9CC]/14 border-y border-[#C6C9CC]/14">
              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/58">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F7F7F3]/85">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/58">
                    Email
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F7F7F3]/85">
                    {siteConfig.contact.emailDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/58">
                    Office &amp; Service Area
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F7F7F3]/85">
                    {siteConfig.contact.addressDisplay}
                  </p>
                  <p className="mt-0.5 font-sans text-[11px] text-[#C6C9CC]/62">
                    {siteConfig.contact.serviceAreasDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/58">
                    Consultation Hours
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F7F7F3]/85">
                    {siteConfig.contact.serviceHoursDisplay}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 font-sans text-[11px] leading-relaxed text-[#C6C9CC]/52">
              Update all contact placeholders in{" "}
              <code className="text-[#00A878]/90">src/config/site.ts</code> once your
              verified business details are ready.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 border border-[#C6C9CC]/16 bg-[#07111F]/70 p-7 backdrop-blur-md sm:p-10"
              noValidate
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820]/80 px-4 py-3 font-sans text-sm text-[#F7F7F3] placeholder-[#C6C9CC]/35 transition focus:border-[#00A878] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820]/80 px-4 py-3 font-sans text-sm text-[#F7F7F3] placeholder-[#C6C9CC]/35 transition focus:border-[#00A878] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820]/80 px-4 py-3 font-sans text-sm text-[#F7F7F3] placeholder-[#C6C9CC]/35 transition focus:border-[#00A878] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-city"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    City / Locality
                  </label>
                  <input
                    id="enquiry-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Area or apartment name"
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820]/80 px-4 py-3 font-sans text-sm text-[#F7F7F3] placeholder-[#C6C9CC]/35 transition focus:border-[#00A878] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    Solution Required *
                  </label>
                  <select
                    id="enquiry-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820] px-4 py-3 font-sans text-sm text-[#F7F7F3] transition focus:border-[#00A878] focus:outline-none"
                  >
                    {safetyServices.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-property"
                    className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                  >
                    Property Type
                  </label>
                  <select
                    id="enquiry-property"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full border border-[#C6C9CC]/20 bg-[#101820] px-4 py-3 font-sans text-sm text-[#F7F7F3] transition focus:border-[#00A878] focus:outline-none"
                  >
                    <option>Apartment / Flat</option>
                    <option>Independent House / Villa</option>
                    <option>School / College</option>
                    <option>Commercial / Industrial</option>
                    <option>Sports / Turf Facility</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-2 block font-sans text-[10px] uppercase tracking-[0.24em] text-[#C6C9CC]/75"
                >
                  Space Details / Notes
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional: number of balconies/windows, floor level, or preferred visit time."
                  className="w-full resize-none border border-[#C6C9CC]/20 bg-[#101820]/80 px-4 py-3 font-sans text-sm text-[#F7F7F3] placeholder-[#C6C9CC]/35 transition focus:border-[#00A878] focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="border border-red-400/35 bg-red-500/10 px-4 py-3 font-sans text-xs text-red-200"
                >
                  {feedback}
                </p>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-[#00A878]/40 bg-[#00A878]/10 px-4 py-4 font-sans text-xs text-[#F7F7F3]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" />
                  <div>
                    <p className="font-medium">
                      Enquiry Recorded {referenceId ? `(${referenceId})` : ""}
                    </p>
                    <p className="mt-1 text-[#C6C9CC]/85">{feedback}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-emerald inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                  <Send className="h-3.5 w-3.5" />
                </button>
                <p className="font-sans text-[10px] tracking-[0.12em] text-[#C6C9CC]/52">
                  Preview handler active — wire email/CRM for live leads.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
