import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Let's Plan Your
              <span className="block text-amber-400 mt-2">Perfect Journey</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our local experts are ready to create a personalized Peloponnese adventure just for you. 
              Share your dreams, we'll handle the details.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-2">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Tell us about your travel plans and we'll get back to you within 24 hours
                </p>

                <form className="space-y-6">
                  {/* Name */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">First Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Last Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                  </div>

                  {/* Travel Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Number of Travelers</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all">
                        <option>1-2 people</option>
                        <option>3-4 people</option>
                        <option>5-8 people</option>
                        <option>9+ people</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Preferred Travel Dates</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                        placeholder="e.g., June 2025"
                      />
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">What interests you? *</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all">
                      <option>Select your interest</option>
                      <option>Archaeological Sites & History</option>
                      <option>Food & Wine Experiences</option>
                      <option>Adventure & Outdoor Activities</option>
                      <option>Cultural Immersion</option>
                      <option>Multi-Day Exploration</option>
                      <option>Custom Itinerary</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Tell us about your dream trip *</label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all resize-none"
                      placeholder="Share your interests, special requests, or any questions you have..."
                    ></textarea>
                  </div>

                  {/* Newsletter */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="newsletter"
                      className="mt-1 w-5 h-5 text-amber-500 border-gray-300 rounded focus:ring-amber-500"
                    />
                    <label htmlFor="newsletter" className="text-sm text-gray-600">
                      I'd like to receive travel tips and exclusive offers from Unique Greek Tours
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full btn-primary justify-center text-lg py-4"
                  >
                    <Send className="h-5 w-5" />
                    Send Message
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    We'll respond within 24 hours. Check your spam folder if you don't see our reply.
                  </p>
                </form>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Direct Contact */}
              <div className="bg-amber-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Direct Contact</h3>
                
                <div className="space-y-6">
                  <ContactInfo
                    icon={<Phone className="h-6 w-6" />}
                    title="Phone (Office)"
                    info="+30 27510 67616"
                    link="tel:+302751067616"
                  />
                  
                  <ContactInfo
                    icon={<Phone className="h-6 w-6" />}
                    title="Mobile / WhatsApp"
                    info="+30 698 426 1899"
                    link="tel:+306984261899"
                  />
                  
                  <ContactInfo
                    icon={<Mail className="h-6 w-6" />}
                    title="Email"
                    info="info@uniquegreektours.com"
                    link="mailto:info@uniquegreektours.com"
                  />
                  
                  <ContactInfo
                    icon={<MapPin className="h-6 w-6" />}
                    title="Office Address"
                    info="Tsokri 2, Argos 21200, Peloponnese, Greece"
                  />
                  
                  <ContactInfo
                    icon={<Clock className="h-6 w-6" />}
                    title="Office Hours"
                    info="Monday - Friday: 9:00 AM - 6:00 PM (Greek Time)"
                  />
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4">Why Reach Out?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500 text-xl">✓</span>
                    <span className="text-gray-700">Get personalized recommendations from locals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500 text-xl">✓</span>
                    <span className="text-gray-700">Customize any tour to your preferences</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500 text-xl">✓</span>
                    <span className="text-gray-700">Ask questions about accessibility, dietary needs, or special requirements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500 text-xl">✓</span>
                    <span className="text-gray-700">Book transfers or combine multiple tours</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500 text-xl">✓</span>
                    <span className="text-gray-700">Get insider tips for your Peloponnese visit</span>
                  </li>
                </ul>
              </div>

              {/* Social Proof */}
              <div className="bg-gradient-to-br from-amber-600 to-amber-800 text-white rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">4.9★</div>
                <div className="text-lg mb-4">Average Rating</div>
                <div className="text-amber-100">Based on 500+ verified reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100 py-16">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Visit Our Office in Argos</h2>
            <p className="text-gray-600">Located in the heart of historic Argos, Peloponnese</p>
          </div>
          
          {/* Placeholder for map - replace with actual Google Maps embed */}
          <div className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin className="h-12 w-12 mx-auto mb-4" />
              <p className="font-semibold">Google Maps Integration</p>
              <p className="text-sm">Tsokri 2, Argos 21200, Greece</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({
  icon,
  title,
  info,
  link,
}: {
  icon: React.ReactNode;
  title: string;
  info: string;
  link?: string;
}) {
  const content = (
    <>
      <div className="text-amber-600">{icon}</div>
      <div>
        <div className="font-semibold text-sm text-gray-600 mb-1">{title}</div>
        <div className="text-gray-900 font-medium">{info}</div>
      </div>
    </>
  );

  if (link) {
    return (
      <a
        href={link}
        className="flex items-start gap-4 hover:bg-amber-100 p-3 rounded-lg transition-colors -m-3"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-start gap-4">
      {content}
    </div>
  );
}
