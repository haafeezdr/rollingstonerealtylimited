"use client";

export default function Footer() {
  return (
    <footer className="bg-[#D18508] mt-20">
      <div className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg">
              Rolling Stone Realty
            </h3>
            <p className="text-gray-600 mt-2">
              Building Your Vision, Creating Reality.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 mt-2 text-gray-600">
              <li>Properties</li>
              <li>Agents</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Contact</h4>
            <p className="text-gray-600 mt-2">
              Abuja, Nigeria
            </p>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-8">
          © 2026 Rolling Stone Realty
        </p>
      </div>
    </footer>
  );
}