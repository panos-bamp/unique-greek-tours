import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Mail, MapPin, Star, Users, Calendar, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Greeking.me inspired */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1920&q=80"
            alt="Ancient Greek ruins in Peloponnese"
            fill
            className="object-cover brightness-[0.85]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-transparent to-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            We design original journeys to
            <span className="block text-amber-400 mt-2">THE PELOPONNESE</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto font-light">
            Experience authentic Greece with local experts. Born and raised in Argos, we share the real Greece beyond tourist crowds.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-12 py-5 text-lg font-semibold bg-amber-500 text-gray-900 rounded-full hover:bg-amber-400 transition-all shadow-2xl hover:scale-105 transform"
          >
            LET'S PLAN MY TRIP
            <ArrowRight className="ml-3 h-6 w-6" />
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Stats Bar - Like Greeking.me */}
      <section className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">500+</div>
              <div className="text-sm text-gray-300">Happy Travelers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">4.9★</div>
              <div className="text-sm text-gray-300">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">15+</div>
              <div className="text-sm text-gray-300">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">25+</div>
              <div className="text-sm text-gray-300">UNESCO Sites</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Fresh Way to Travel style */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-sm uppercase tracking-widest text-amber-600 mb-4 font-semibold">
              A FRESH WAY TO TRAVEL
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80"
                alt="Unique Greek Tours"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Experience the journey of a lifetime.
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Take all the stress out of planning and prepare only to make unforgettable memories with your loved ones. With a deep-rooted passion for crafting personalized itineraries, we focus on delivering authentic experiences that capture the heart of living in the Peloponnese.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                You can rest assured that every detail is handled carefully so you can immerse yourself in the rich tapestries of Greek life without any worries. Let us guide you in making the perfect choices for an unforgettable journey tailored just for you.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 text-lg"
              >
                More about us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Section - Greeking.me carousel style */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-600 mb-4 font-semibold">
              PELOPONNESE EXPERIENCES
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Original & Tailor-made
              <span className="block mt-2">Peloponnese Tours</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the Peloponnese like few travelers ever do with our collection of tours that are fully customizable to your preferences.
            </p>
          </div>

          {/* Tours Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
            <TourCard
              image="https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=800&q=80"
              category="Private"
              duration="Full Day"
              title="Mycenae, Epidaurus & Nafplio Day Tour"
              link="/tours/mycenae-epidaurus-nafplio"
            />
            <TourCard
              image="https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
              category="Experience"
              duration="Half Day"
              title="Nafplio Food Tasting & Cooking Class"
              link="/tours/nafplio-food-experience"
            />
            <TourCard
              image="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80"
              category="Private"
              duration="Full Day"
              title="Ancient Olympia & Wine Tasting Tour"
              link="/tours/olympia-wine-tour"
            />
            <TourCard
              image="https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80"
              category="Experience"
              duration="4 Hours"
              title="Olive Oil Tasting at Ancient Epidavros"
              link="/tours/olive-oil-experience"
            />
            <TourCard
              image="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&q=80"
              category="Adventure"
              duration="Full Day"
              title="Lousios Gorge Hiking & Monasteries"
              link="/tours/lousios-gorge-hiking"
            />
            <TourCard
              image="https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=800&q=80"
              category="Multi-Day"
              duration="3 Days"
              title="Complete Peloponnese Exploration"
              link="/tours/complete-peloponnese"
            />
          </div>

          <div className="text-center">
            <Link
              href="/tours"
              className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all"
            >
              Browse our Tours
              <ArrowRight className="ml-3 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works - Greeking.me style */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative lines like Greeking.me */}
        <div className="absolute top-20 left-0 w-64 h-1 bg-amber-400 opacity-20"></div>
        <div className="absolute top-40 right-0 w-96 h-1 bg-blue-400 opacity-20"></div>
        <div className="absolute bottom-40 left-20 w-80 h-1 bg-amber-400 opacity-20"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              How it
              <span className="block text-amber-600">works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-16">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Hop on a call with a local expert</h3>
              <p className="text-gray-600">Share your interests and let our Argos-based team design your perfect Peloponnese adventure</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Receive your tailor-made itinerary</h3>
              <p className="text-gray-600">Get a detailed plan crafted specifically for you, with authentic experiences and hidden gems</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Fine-tune the details and off you go!</h3>
              <p className="text-gray-600">Make any adjustments, then relax as we handle all arrangements for your journey</p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-12 py-5 text-lg font-semibold bg-amber-500 text-gray-900 rounded-full hover:bg-amber-400 transition-all shadow-xl"
            >
              LET'S PLAN MY TRIP
              <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials - Greeking.me style */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              You make us
              <span className="block text-amber-600">BLUSH</span>
            </h2>
            <p className="text-xl text-gray-600">Your feedback makes us better.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <TestimonialCard
              text="The tour of Peloponnese was the highlight of our trip to Greece. Our guide brought ancient history to life while showing us beautiful villages we would never have discovered on our own."
              author="Maria C."
              location="United States"
            />
            <TestimonialCard
              text="We've taken many guided tours around the world, but this stands out as the most authentic and well-organized. The Peloponnese region was a revelation!"
              author="James & Sarah B."
              location="Australia"
            />
            <TestimonialCard
              text="As a history professor, I was impressed by the depth of knowledge. The archaeological sites were expertly presented with passion and authenticity."
              author="Professor David K."
              location="Canada"
            />
          </div>

          <div className="flex justify-center gap-8 mt-12">
            <Image
              src="/images/tripadvisor-logo.png"
              alt="TripAdvisor"
              width={150}
              height={40}
              className="opacity-60 hover:opacity-100 transition-opacity"
            />
            <Image
              src="/images/trustpilot-logo.png"
              alt="Trustpilot"
              width={150}
              height={40}
              className="opacity-60 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to discover the real Greece?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            The Peloponnese isn't just a destination - it's a journey back to authentic Greece where ancient stories live in every stone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold bg-white text-amber-900 rounded-full hover:bg-gray-100 transition-all"
            >
              Start Planning
              <ArrowRight className="ml-3 h-5 w-5" />
            </Link>
            <Link
              href="/tours"
              className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold border-2 border-white text-white rounded-full hover:bg-white/10 transition-all"
            >
              Browse All Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Tour Card Component
function TourCard({
  image,
  category,
  duration,
  title,
  link,
}: {
  image: string;
  category: string;
  duration: string;
  title: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]"
    >
      <div className="relative h-80">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-4 py-2 bg-amber-500 text-gray-900 text-sm font-semibold rounded-full">
            {category}
          </span>
        </div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-sm text-amber-400 mb-2">{duration}</p>
          <h3 className="text-xl font-bold mb-3">{title}</h3>
          <div className="inline-flex items-center text-white font-semibold group-hover:gap-3 transition-all">
            Discover Tour
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// Testimonial Card Component
function TestimonialCard({
  text,
  author,
  location,
}: {
  text: string;
  author: string;
  location: string;
}) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-gray-700 mb-6 leading-relaxed">{text}</p>
      <div>
        <p className="font-bold text-gray-900">{author}</p>
        <p className="text-sm text-gray-500">{location}</p>
      </div>
    </div>
  );
}
