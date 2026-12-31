import TravelHeader from "@/components/ui/TravelHeader"
import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Mail, Clock, MapPin } from "lucide-react"
import ContactFormClient from "@/components/contact/ContactFormClient"
import { getAppBaseUrl } from "@/lib/appUrl"

const appUrl = getAppBaseUrl()

export const metadata: Metadata = {
  title: "Contact & 24/7 Support",
  description:
    "Reach Travelytrips's 24/7 travel support desk for custom quotes, booking assistance, cancellations, or provider partnerships.",
  alternates: {
    canonical: `${appUrl}/contact`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Travelytrips",
    title: "Contact & 24/7 Support | Travelytrips",
    description:
      "Reach Travelytrips's 24/7 travel support desk for custom quotes, booking assistance, cancellations, or provider partnerships.",
    url: `${appUrl}/contact`,
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pt-4 pb-10">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-3">
          <Link href="/" className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            Home
          </Link>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="text-slate-700 dark:text-slate-200 font-semibold">Contact &amp; Support</span>
        </nav>

        <TravelHeader title="How can we help?" photo="1593693397690-362cb9666fc2"
          caption="Ask about your trip, a custom itinerary or a refund. We’ll give you a reference code to track your request." />


        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:-mt-5 sm:mx-5">
          {/* Contact Form */}
          <div className="lg:col-span-2 p-4 sm:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-sans mb-4">
              Send Us a Message
            </h2>
            <ContactFormClient />
          </div>

          {/* Support Info Sidebar */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">24/7 Hotline</h3>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">+91 98765 43210</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phone &amp; WhatsApp Desk</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</h3>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">support@travely.com</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Typical reply under 2 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Support Hours</h3>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">24 Hours · 7 Days</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Dedicated on-trip captain help</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters</h3>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">New Delhi, India</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Travelytrips Technologies Inc.</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-blue-100 dark:border-slate-800 bg-blue-50/50 dark:bg-slate-900 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans">
                Quick Policy Links
              </h3>
              <div className="flex flex-col gap-1.5 text-xs">
                <Link href="/refund" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Free cancellation up to 7 days before departure →
                </Link>
                <Link href="/about#faqs" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Frequently Asked Questions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
