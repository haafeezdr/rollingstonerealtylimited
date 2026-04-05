import LandCard from "./LandCard";

export default function LandSection() {
  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">
          Available Lands
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <LandCard
            images={[
              "/images/land1.jpg",
              "/images/land1b.jpg",
            ]}
            title="Cheta City"
            location="Katampe Extension"
            price="₦3,500,000 per plot"
            size="500 sqm"
            titleDoc="C of O"
            mapLink="https://maps.google.com"
          />

          <LandCard
            images={["/images/land2.jpg"]}
            title="Paragon Hills Estate 2"
            location="Katampe Extension"
            price="₦6,000,000 per plot"
            size="600 sqm"
            titleDoc="C of O"
            mapLink="https://maps.google.com"
          />

          <LandCard
            images={["/images/land2.jpg"]}
            title="Pine View Estate"
            location="Guzape 2"
            price="₦6,000,000 per plot"
            size="600 sqm"
            titleDoc="C of O"
            mapLink="https://maps.google.com"
          />

          <LandCard
            images={["/images/land2.jpg"]}
            title="Nobles Villa"
            location="Asokoro Extension"
            price="₦6,000,000 per plot"
            size="600 sqm"
            titleDoc="Nagis Certificate"
            mapLink="https://maps.google.com"
          />

          <LandCard
            images={["/images/land2.jpg"]}
            title="Bricks City"
            location="Kuje"
            price="₦6,000,000 per plot"
            size="600 sqm"
            titleDoc="R of O"
            mapLink="https://maps.google.com"
          />

        </div>
      </div>
    </section>
  );
}