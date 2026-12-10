import { Metadata } from "next";
import { businessInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: `Privacy Policy | ${businessInfo.name}`,
  description: `Privacy policy for Mabry's AC & Heating — how we collect and use customer data.`,
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-sm text-gray-500 mb-6">Last updated: December 10, 2026</p>

              <p className="text-gray-700 mb-6">
                {businessInfo.name} respects your privacy. This page explains what information we collect, how we use it, and the choices you have.
              </p>

              <h2 className="text-2xl font-bold text-primary mb-3">Information We Collect</h2>
              <p className="text-gray-700 mb-6">
                We collect information you give us when you request service, fill out a form on our website, or do business with us. This may include your name, phone number, email address, and service address. When we perform service, our internal business software may also store details such as photos, invoices, and electronic signatures. That software is used only by our employees.
              </p>

              <h2 className="text-2xl font-bold text-primary mb-3">How We Use It</h2>
              <p className="text-gray-700 mb-6">
                We use your information only to provide and manage HVAC service: scheduling appointments, sending estimates, invoices, and receipts, following up on service, and contacting you about your account or maintenance agreement.
              </p>

              <h2 className="text-2xl font-bold text-primary mb-3">Who We Share It With</h2>
              <p className="text-gray-700 mb-4">
                We do not sell your information. We share it only with the service providers that help us run our business:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-1">
                <li>Email delivery (Resend and SendGrid)</li>
                <li>Secure cloud storage, hosting, and database (Railway and Firebase)</li>
                <li>Text messages securely delivered (Telnyx)</li>
                <li>Secure backups and document storage (Dropbox)</li>
              </ul>

              <h2 className="text-2xl font-bold text-primary mb-3">Text Messages</h2>
              <p className="text-gray-700 mb-6">
                If you receive a text message from {businessInfo.name}, you can reply <strong>STOP</strong> at any time to stop receiving text messages, or reply <strong>HELP</strong> for assistance. Message and data rates may apply. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties.
              </p>

              <h2 className="text-2xl font-bold text-primary mb-3">Questions</h2>
              <p className="text-gray-700">
                For questions about this policy, contact us at{" "}
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="text-primary hover:text-accent transition-colors font-medium"
                >
                  {businessInfo.email}
                </a>{" "}
                or{" "}
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="text-primary hover:text-accent transition-colors font-medium"
                >
                  {businessInfo.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
