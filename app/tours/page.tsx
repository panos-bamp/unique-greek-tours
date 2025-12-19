import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Users, Star, MapPin } from "lucide-react";

export default function ToursPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Explore the
              <span className="block mt-2">Peloponnese</span>
            </h1>
            <p className="text-xl text-amber-100 leading-relaxed">
              Discover authentic Greece through carefully crafted experiences designed by local experts. 
              From ancient archaeological wonders to hidden culinary gems, every tour reveals the soul of the Peloponnese.
            </p>
          </div>
        </div>
      </section>

      {/* Filters/Categories */}
      <section className="bg-gray-50 border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <FilterButton active>All Tours</FilterButton>
            <FilterButton>Private Tours</FilterButton>
            <FilterButton>Experiences & Activities</FilterButton>
            <FilterButton>Multi-Day Tours</FilterButton>
            <FilterButton>Cruise Shore Excursions</FilterButton>
            <FilterButton>Tailor-Made</FilterButton>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TourDetailCard
              image="https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=800&q=80"
              category="Private Tour"
              title="Mycenae, Epidaurus & Nafplio Day Tour"
              duration="Full Day (8-9 hours)"
              groupSize="Up to 8 people"
              price="From €95"
              rating={4.9}
              reviews={234}
              highlights={[
                "UNESCO World Heritage Sites",
                "Licensed Archaeological Guide",
                "Traditional Greek Lunch",
                "Nafplio Walking Tour"
              ]}
              slug="mycenae-epidaurus-nafplio"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80"
              category="Experience"
              title="Nafplio Food Tasting & Cooking Class"
              duration="Half Day (4 hours)"
              groupSize="Small groups (4-6)"
              price="From €75"
              rating={5.0}
              reviews={187}
              highlights={[
                "Local Family Kitchen",
                "Traditional Recipe Secrets",
                "Market Tour Included",
                "Homemade Greek Feast"
              ]}
              slug="nafplio-food-experience"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80"
              category="Private Tour"
              title="Ancient Olympia & Winery Tour"
              duration="Full Day (9 hours)"
              groupSize="Up to 8 people"
              price="From €110"
              rating={4.9}
              reviews={156}
              highlights={[
                "Birthplace of Olympics",
                "Archaeological Museum",
                "Local Winery Visit",
                "Wine Tasting Experience"
              ]}
              slug="olympia-wine-tour"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
              category="Experience"
              title="Olive Oil Tasting at Ancient Epidavros"
              duration="4 Hours"
              groupSize="Small groups"
              price="From €55"
              rating={4.8}
              reviews={143}
              highlights={[
                "Family-Owned Olive Grove",
                "Traditional Production Methods",
                "Multiple Oil Tastings",
                "Epidavros Theatre Visit"
              ]}
              slug="olive-oil-experience"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&q=80"
              category="Adventure"
              title="Lousios Gorge Hiking & Monasteries"
              duration="Full Day"
              groupSize="Up to 8 people"
              price="From €85"
              rating={4.9}
              reviews={98}
              highlights={[
                "Scenic Gorge Hiking",
                "Byzantine Monasteries",
                "Professional Guide",
                "Traditional Mountain Lunch"
              ]}
              slug="lousios-gorge-hiking"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=800&q=80"
              category="Multi-Day"
              title="Complete Peloponnese - 3 Days"
              duration="3 Days / 2 Nights"
              groupSize="Up to 8 people"
              price="From €450"
              rating={5.0}
              reviews={87}
              highlights={[
                "All Major UNESCO Sites",
                "Boutique Accommodations",
                "All Meals Included",
                "Expert Local Guide"
              ]}
              slug="complete-peloponnese"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800&q=80"
              category="Private Tour"
              title="Corinth Canal & Ancient Corinth"
              duration="Half Day (5 hours)"
              groupSize="Up to 8 people"
              price="From €70"
              rating={4.7}
              reviews={176}
              highlights={[
                "Engineering Marvel Canal",
                "Ancient Corinth Ruins",
                "Acrocorinth Fortress",
                "Scenic Coastal Drive"
              ]}
              slug="corinth-canal-tour"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80"
              category="Cruise Shore"
              title="Best of Peloponnese from Katakolon"
              duration="8 Hours"
              groupSize="Small groups"
              price="From €125"
              rating={4.9}
              reviews={213}
              highlights={[
                "Ancient Olympia Priority Access",
                "Archaeological Museum",
                "Local Wine Tasting",
                "Guaranteed Ship Return"
              ]}
              slug="katakolon-shore-excursion"
            />

            <TourDetailCard
              image="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&q=80"
              category="Experience"
              title="Traditional Greek Pottery Workshop"
              duration="3 Hours"
              groupSize="4-6 people"
              price="From €65"
              rating={5.0}
              reviews={92}
              highlights={[
                "Ancient Pottery Techniques",
                "Create Your Own Piece",
                "Local Artisan Teacher",
                "Take Home Your Creation"
              ]}
              slug="pottery-workshop"
            />
          </div>
        </div>
      </section>

      {/* Custom Tours CTA */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Don't See What You're Looking For?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Every traveler is unique. Let us create a completely personalized itinerary 
              tailored to your interests, pace, and preferences.
            </p>
            <Link
              href="/tours/tailor-made"
              className="btn-primary"
            >
              Create Custom Tour
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function FilterButton({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <button
      className={`px-6 py-2 rounded-full font-semibold transition-all ${
        active
          ? 'bg-amber-500 text-gray-900 shadow-md'
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-300'
      }`}
    >
      {children}
    </button>
  );
}

function TourDetailCard({
  image,
  category,
  title,
  duration,
  groupSize,
  price,
  rating,
  reviews,
  highlights,
  slug,
}: {
  image: string;
  category: string;
  title: string;
  duration: string;
  groupSize: string;
  price: string;
  rating: number;
  reviews: number;
  highlights: string[];
  slug: string;
}) {
  return (
    <Link
      href={`/tours/${slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]"
    >
      {/* Image */}
      <div className="relative h-64">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="gradient-overlay"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-4 py-2 bg-amber-500 text-gray-900 text-sm font-semibold rounded-full">
            {category}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1">
          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
          <span className="font-bold text-sm">{rating}</span>
          <span className="text-xs text-gray-600">({reviews})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-4 group-hover:text-amber-600 transition-colors">
          {title}
        </h3>

        {/* Info */}
        <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{groupSize}</span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2 mb-6">
          {highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-amber-500 mt-1">✓</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <div className="text-sm text-gray-600">Starting from</div>
            <div className="text-2xl font-bold text-amber-600">{price}</div>
          </div>
          <div className="flex items-center gap-2 text-amber-600 font-semibold group-hover:gap-4 transition-all">
            View Details
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
