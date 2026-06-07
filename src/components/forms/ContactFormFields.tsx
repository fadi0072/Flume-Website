"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import InputField from "./InputField";
import AnimatedGradientButton from "@/components/animation/button";
import { useAppContext } from "@/context/AppContext";
import { useState } from "react";

const ContactSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  company: Yup.string().required("Company name is required"),
  message: Yup.string().required("Message is required"),
});

export default function ContactFormFields({
  submitButtonText,
}: {
  submitButtonText?: string;
}) {
  const { contactUsData } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const buttonText =
    submitButtonText || contactUsData?.submitButton?.text || "Send Message";

  const submittingText = "Sending...";

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        company: "",
        message: "",
      }}
      validationSchema={ContactSchema}
      onSubmit={async (values, { resetForm }) => {
        setIsSubmitting(true);
        try {
          // Create mailto URL with form values
          const subject = encodeURIComponent(`Contact Form Submission from ${values.name}`);
          const body = encodeURIComponent(
            `Name: ${values.name}\n` +
            `Company: ${values.company}\n\n` +
            `Message:\n${values.message}`
          );
          
          const mailtoUrl = `mailto:projects@flumetech.io?subject=${subject}&body=${body}`;
          
          // Open mailto link
          window.open(mailtoUrl, '_blank');
          
          // Reset form after successful mailto opening
          
          // Add 2-second delay before resetting submitting state
          setTimeout(() => {
            resetForm();
            setIsSubmitting(false);
          }, 2000);
        } catch (error) {
          console.error('Error opening mailto:', error);
          // Reset submitting state immediately on error
          setIsSubmitting(false);
        }
      }}
    >
      {({ }) => (
        <Form className="flex flex-col gap-3 text-sm">
          <InputField
            label="Name"
            name="name"
            type="text"
            placeholder="Enter your name"
          />
          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
          />
          <InputField
            label="Company Name"
            name="company"
            type="text"
            placeholder="Enter your company name"
          />
          <InputField
            label="What challenge are you solving?"
            name="message"
            as="textarea"
            rows={4}
            placeholder="Describe in detail"
          />

          <div className="py-2">
          <AnimatedGradientButton
            borderColor="#3D8BFF"
            rippleColor="#38CFFF"
            className="w-full!"
            text={isSubmitting ? submittingText : buttonText}
            icon={<img src="/send-message.svg" alt="" />}
          />
          </div>
        </Form>
      )}
    </Formik>
  );
}
