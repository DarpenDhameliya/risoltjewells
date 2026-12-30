import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Talk to us">Questions, sizing help or a custom idea.</PageTitle>
      <div className="wrap grid gap-12 py-12 md:grid-cols-2">
        <ContactForm />
        <dl className="space-y-6 text-sm">
          <div><dt className="eyebrow mb-1">Studio</dt><dd>Your street address here</dd></div>
          <div><dt className="eyebrow mb-1">Hours</dt><dd>Monday to Saturday, 10:00 – 18:00</dd></div>
          <div><dt className="eyebrow mb-1">Email</dt><dd>hello@example.com</dd></div>
          <div><dt className="eyebrow mb-1">Phone</dt><dd>Your phone number here</dd></div>
        </dl>
      </div>
    </>
  );
}
