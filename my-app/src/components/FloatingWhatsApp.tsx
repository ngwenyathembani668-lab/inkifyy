
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(
        "Hi Inkify Digital Solutions! I saw your website and would like a quote."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Inkify Digital Solutions on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-800 px-4 py-3.5 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-xl active:scale-95 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 shrink-0" strokeWidth={2.2} />

      <span className="hidden text-sm sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
