import { MapPin } from "lucide-react";

export default function LandDetailsPage() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* IMAGE GALLERY */}
          <div>
            <img
              src="/images/land1.jpg"
              className="w-full h-[400px] object-cover rounded-xl"
            />

            <div className="grid grid-cols-3 gap-4 mt-4">
              <img src="/images/land1.jpg" className="rounded-lg" />
              <img src="/images/land1.jpg" className="rounded-lg" />
              <img src="/images/land1.jpg" className="rounded-lg" />
            </div>
          </div>

          {/* DETAILS */}
          <div>
            <h1 className="text-4xl font-bold">
              Greenwood Estate
            </h1>

            <div className="flex items-center gap-2 text-gray-500 mt-3">
              <MapPin size={18} />
              Epe, Lagos
            </div>

            <p className="text-3xl font-bold text-[#D18508] mt-6">
              ₦3,500,000 per plot
            </p>

            {/* INFO */}
            <div className="mt-6 space-y-2 text-gray-700">
              <p><strong>Plot Size:</strong> 500 sqm</p>
              <p><strong>Title:</strong> C of O</p>
              <p><strong>Infrastructure:</strong> Road, Electricity, Drainage</p>
              <p><strong>Payment Plan:</strong> 6 months installment</p>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8">
              <a
                href="tel:+2348012345678"
                className="bg-[#0B0F5C] text-white px-6 py-3 rounded-lg"
              >
                Call Now
              </a>

              <a
                href="https://wa.me/2348012345678"
                className="bg-green-500 text-white px-6 py-3 rounded-lg"
              >
                WhatsApp
              </a>
            </div>

          </div>

        </div>

        {/* DESCRIPTION */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-4">
            Description
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Greenwood Estate is located in the fast-developing corridor of Epe.
            The estate offers secure land investment with proper documentation
            and modern infrastructure.
          </p>
        </div>

        {/* MAP */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-4">
            Location Map
          </h2>

          <iframe
            src="https://maps.google.com/maps?q=epe%20lagos&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[400px] rounded-xl"
          />
        </div>

      </div>
    </section>
  );
}