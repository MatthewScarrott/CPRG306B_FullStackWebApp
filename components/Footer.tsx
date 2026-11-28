/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: This component renders the global footer for the IMR Movie Rental portal.
 * It takes no external props as inputs and processes standard semantic layout blocks.
 * It displays company background details, contact information, support hours, and copyright notices.
 * It outputs a responsive footer section positioned at the bottom of the application layout.
 */

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-slate-600">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {/* Company Info */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Internet Movies Rental (IMR)
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Your trusted portal for browsing, updating, and managing the company&apos;s
              movie catalog database.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Contact Us</h3>
            <ul className="space-y-1 text-slate-600">
              <li>📍 1301 16 Ave NW, Calgary, AB</li>
              <li>📞 (403) 555-0199</li>
              <li>✉️ support@imr-rentals.ca</li>
            </ul>
          </div>

          {/* Operating Hours & Course Details */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Portal Information</h3>
            <p className="text-slate-600">Support Hours: Mon–Fri, 9am–5pm MST</p>
            <p className="text-xs text-slate-500 mt-2">
              CPRG 306 · Full-Stack Web Applications
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-6 pt-4 text-center text-xs text-slate-500">
          © 2026 Internet Movies Rental Company (IMR). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
