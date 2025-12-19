import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users, Award, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Born in Argos,
              <span className="block text-amber-400 mt-2">Sharing Greece's Soul</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We're not just tour operators – we're your local friends who grew up among ancient ruins, 
              learned history from our grandparents, and know every hidden path in the Peloponnese.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80"
                alt="Argos, Greece"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="heading-lg mb-6">Our Story</h2>
              <div className="space-y-4 text-body">
                <p>
                  Unique Greek Tours was founded in 2008 by lifelong Argos residents who wanted to share 
                  the authentic Peloponnese with travelers seeking more than typical tourist experiences. 
                  Growing up in the shadow of Mycenae, playing among ancient ruins, and hearing stories 
                  passed down through generations gave us a unique perspective on Greek history and culture.
                </p>
                <p>
                  What started as informal tours for friends visiting from abroad has grown into a respected 
                  travel company recognized for providing the most authentic and personalized experiences in 
                  the Peloponnese. But despite our growth, we've never lost sight of what makes us special – 
                  our deep local roots and genuine passion for sharing our homeland.
                </p>
                <p>
                  Today, our team of certified guides and drivers are all from the region, many born and 
                  raised in Argos like our founders. We don't just know the history from books – we know 
                  the stories our grandparents told us, the hidden spots locals visit, and the family-run 
                  tavernas serving recipes unchanged for generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Why Choose Unique Greek Tours</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're not your typical tour company. Here's what makes us different.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<MapPin className="h-12 w-12" />}
              title="Born & Raised Locals"
              description="Our team are Argos natives with family connections spanning generations. We share stories and places guidebooks never mention."
            />
            <ValueCard
              icon={<Award className="h-12 w-12" />}
              title="Certified Excellence"
              description="Licensed by the Greek Ministry of Culture with university-trained historians averaging 15+ years experience."
            />
            <ValueCard
              icon={<Users className="h-12 w-12" />}
              title="Small Groups Only"
              description="Maximum 8 guests in premium Mercedes vehicles. Flexible itineraries with no tourist traps or rushed schedules."
            />
            <ValueCard
              icon={<Heart className="h-12 w-12" />}
              title="Proven Track Record"
              description="4.9/5 rating from 500+ reviews with 95% return/referral rate and international recognition."
            />
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate locals who will be your guides and friends in Greece
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <TeamMember
              image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
              name="Nikos Papadopoulos"
              role="Founder & Lead Guide"
              description="Born in Argos, Nikos has been sharing Peloponnese history for 20 years. His grandfather was an archaeologist at Mycenae."
            />
            <TeamMember
              image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
              name="Maria Konstantinou"
              role="Cultural Experience Director"
              description="Maria curates our food and cultural experiences, connecting guests with local families and authentic traditions."
            />
            <TeamMember
              image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
              name="Dimitris Alexiou"
              role="Adventure Guide"
              description="Argos native and outdoor enthusiast, Dimitris leads our hiking, rafting, and adventure tours through the Peloponnese."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="container text-center">
          <h2 className="heading-lg mb-6">Ready to Discover Authentic Greece?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Let our local expertise and passion create an unforgettable journey through the Peloponnese
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn-white"
            >
              Start Planning
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/tours"
              className="btn-secondary border-white text-white hover:bg-white/10"
            >
              Explore Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-amber-600 mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function TeamMember({
  image,
  name,
  role,
  description,
}: {
  image: string;
  name: string;
  role: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="text-2xl font-bold mb-1">{name}</h3>
      <p className="text-amber-600 font-semibold mb-3">{role}</p>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
