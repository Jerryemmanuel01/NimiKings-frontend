"use client";

import React from "react";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Send, AlertCircle } from "lucide-react";

const validationSchema = Yup.object({
  name: Yup.string().trim().required("Please enter your full name."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Please enter your email address."),
  phone: Yup.string().optional(),
  company: Yup.string().optional(),
  interest: Yup.string().required("Please select an area of interest."),
  location: Yup.string().optional(),
  budget: Yup.string().optional(),
  message: Yup.string().optional(),
});

export function ContactForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      interest: "",
      location: "",
      budget: "",
      message: "",
    },
    validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      const lines = [
        "New inquiry from the Nimi Kings website:",
        `Name: ${values.name.trim()}`,
        `Email: ${values.email.trim()}`,
      ];
      if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
      if (values.company.trim()) lines.push(`Company: ${values.company.trim()}`);
      lines.push(`Area of Interest: ${values.interest}`);
      if (values.location.trim()) lines.push(`Preferred Location: ${values.location.trim()}`);
      if (values.budget.trim()) lines.push(`Budget: ${values.budget.trim()}`);
      if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);

      const waText = encodeURIComponent(lines.join("\n"));
      window.location.href = `https://wa.me/2349049653231?text=${waText}`;
      setSubmitting(false);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6" noValidate aria-label="Contact inquiry form">
      {/* Name and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-[#1C1916]">
            Full Name <span className="text-[#DC2626]" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your full name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full bg-transparent border-b-2 py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors ${
              formik.touched.name && formik.errors.name
                ? "border-[#DC2626]"
                : "border-[#D4CEBC] focus:border-[#C9A84C]"
            }`}
          />
          {formik.touched.name && formik.errors.name && (
            <span className="text-xs text-[#DC2626] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {formik.errors.name}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-[#1C1916]">
            Email Address <span className="text-[#DC2626]" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your@email.com"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full bg-transparent border-b-2 py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors ${
              formik.touched.email && formik.errors.email
                ? "border-[#DC2626]"
                : "border-[#D4CEBC] focus:border-[#C9A84C]"
            }`}
          />
          {formik.touched.email && formik.errors.email && (
            <span className="text-xs text-[#DC2626] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {formik.errors.email}
            </span>
          )}
        </div>
      </div>

      {/* Phone and Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-semibold text-[#1C1916]">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+234 XXX XXX XXXX"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full bg-transparent border-b-2 border-[#D4CEBC] focus:border-[#C9A84C] py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-semibold text-[#1C1916]">
            Company / Organisation
          </label>
          <input
            type="text"
            id="company"
            name="company"
            placeholder="Company name (if applicable)"
            value={formik.values.company}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full bg-transparent border-b-2 border-[#D4CEBC] focus:border-[#C9A84C] py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Area of Interest */}
      <div className="flex flex-col gap-2">
        <label htmlFor="interest" className="text-sm font-semibold text-[#1C1916]">
          Area of Interest <span className="text-[#DC2626]" aria-hidden="true">*</span>
        </label>
        <select
          id="interest"
          name="interest"
          value={formik.values.interest}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={`w-full bg-[#FAF9F5] border-1.5 rounded-lg py-3 px-3.5 pr-10 text-base text-[#1C1916] font-sans appearance-none cursor-pointer focus:outline-none transition-colors ${
            formik.touched.interest && formik.errors.interest
              ? "border-[#DC2626]"
              : "border-[#D4CEBC] focus:border-[#C9A84C]"
          }`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%239B9490' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 14px center",
          }}
        >
          <option value="">Select one</option>
          <option value="Land Purchase">Land Purchase</option>
          <option value="Property Sourcing">Property Sourcing</option>
          <option value="Residential / Commercial Leasing">Residential / Commercial Leasing</option>
          <option value="Agricultural Land Activation">Agricultural Land Activation</option>
          <option value="Farming Service on Land I Already Own">Farming Service on Land I Already Own</option>
          <option value="Construction Project">Construction Project</option>
          <option value="Renovation / Fit-Out">Renovation / Fit-Out</option>
          <option value="Property Management">Property Management</option>
          <option value="Other / General Inquiry">Other / General Inquiry</option>
        </select>
        {formik.touched.interest && formik.errors.interest && (
          <span className="text-xs text-[#DC2626] flex items-center gap-1 mt-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {formik.errors.interest}
          </span>
        )}
      </div>

      {/* Location and Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="location" className="text-sm font-semibold text-[#1C1916]">
            Preferred Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g. Karu, Nasarawa or Abuja FCT"
            value={formik.values.location}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full bg-transparent border-b-2 border-[#D4CEBC] focus:border-[#C9A84C] py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="budget" className="text-sm font-semibold text-[#1C1916]">
            Approximate Budget
          </label>
          <input
            type="text"
            id="budget"
            name="budget"
            placeholder="e.g. ₦5M to ₦20M"
            value={formik.values.budget}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full bg-transparent border-b-2 border-[#D4CEBC] focus:border-[#C9A84C] py-3 px-0.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-semibold text-[#1C1916]">
          Message / Additional Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us more about what you need. The more context, the better we can help."
          value={formik.values.message}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full bg-[#FAF9F5] border-1.5 border-[#D4CEBC] focus:border-[#C9A84C] rounded-lg p-3.5 text-base text-[#1C1916] placeholder-[#9B9490] font-sans focus:outline-none resize-y transition-colors leading-[1.6]"
        />
      </div>

      {/* Submit Button */}
      <div className="flex flex-col gap-2 mt-2">
        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="btn btn-dark btn-lg w-full py-3.5 px-7 rounded-xl bg-[#0D1118] hover:bg-[#1C1916] text-white font-bold text-base transition-all duration-200 shadow-md flex items-center justify-center gap-2.5 active:scale-95 disabled:opacity-50"
        >
          <span>{formik.isSubmitting ? "Redirecting to WhatsApp..." : "Send via WhatsApp"}</span>
          <Send className="w-4 h-4" />
        </button>
        <p className="text-xs text-[#6B7280] mt-2">
          We do not share your information with third parties.{" "}
          <Link href="#" className="text-[#C9A84C] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
