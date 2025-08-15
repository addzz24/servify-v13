import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, CheckCircle, Star } from "lucide-react"
import { ServifyLogo } from "@/components/servify-logo"
import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Servify Home Services - Professional Pest Control, Electrician, Plumbing & Cleaning",
  description:
    "Get professional home services in your area. Licensed pest control, electrician, plumbing, and cleaning services. Call +919022747415 for free quote today!. Hot areas we serve are Pimple Saudagr, Baner, Wakad, Rahatani.",
}

const PHONE_NUMBER = "+91 9022747415"
const PHONE_LINK = `tel:+91${PHONE_NUMBER}`

const services = [
  {
    title: "Flat Cleaning",
    description: "Professional deep cleaning services for your home. We ensure every corner is spotless and sanitized.",
    image: "/house-cleaning-service.png",
    features: ["Deep cleaning", "Sanitization", "Eco-friendly products", "Flexible scheduling"],
  },
  {
    title: "Pest Control",
    description: "Comprehensive pest management solutions to keep your home safe from unwanted visitors.",
    image: "/pest-control-professional.png",
    features: ["Safe treatments", "Long-lasting protection", "All pest types", "Follow-up service"],
  },
  {
    title: "Electrician",
    description: "Licensed electrical services for installations, repairs, and maintenance with guaranteed safety.",
    image: "/electrician-professional.png",
    features: ["Licensed professionals", "Emergency service", "Safety certified", "Warranty included"],
  },
  {
    title: "Plumbing",
    description: "Expert plumbing solutions for all your water and drainage needs, available 24/7.",
    image: "/plumber-fixing-pipes.png",
    features: ["24/7 availability", "Emergency repairs", "Modern equipment", "Transparent pricing"],
  },
] as const

const testimonials = [
  {
    name: "Rohan Jain",
    rating: 5,
    comment: "Excellent service! The cleaning team was thorough and professional. Highly recommend!",
  },
  {
    name: "Vishal Rane",
    rating: 5,
    comment: "Quick response for our plumbing emergency. Fixed the issue efficiently and at a fair price.",
  },
  {
    name: "Anikt Somwani",
    rating: 5,
    comment: "The pest control service was amazing. No more issues since their treatment!",
  },
] as const

const whyChooseUsFeatures = [
  {
    icon: CheckCircle,
    title: "Licensed & Insured",
    description: "All our professionals are fully licensed and insured for your peace of mind.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Emergency services available round the clock for urgent home issues.",
  },
  {
    icon: Star,
    title: "Quality Guaranteed",
    description: "100% satisfaction guarantee on all our services with follow-up support.",
  },
] as const

export default function ServifyHomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ServifyLogo size="sm" />
              
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-1 sm:space-x-2 text-teal-600">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="font-semibold text-sm sm:text-lg">{PHONE_NUMBER}</span>
              </div>
              <Button asChild size="sm" className="bg-teal-600 hover:bg-teal-700 text-xs sm:text-sm px-2 sm:px-4">
                <a href={PHONE_LINK}>Quote</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 font-heading leading-tight">
            Professional Home Services
            <span className="block text-teal-600 mt-1">You Can Trust</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
            Providing professional services for a safe and comfortable home environment. From cleaning to repairs, we&apos;ve
            got your home covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <Button
              asChild
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto"
            >
              <a href={PHONE_LINK}>
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Call: {PHONE_NUMBER}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-teal-600 text-teal-600 hover:bg-teal-50 text-base sm:text-lg px-6 sm:px-8 py-3 bg-transparent w-full sm:w-auto"
            >
              View Services
            </Button>
          </div>
        </div>
      </section>

      {/* Hot Service Areas */}
      <section className="py-8 sm:py-12 px-3 sm:px-6 lg:px-8 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg sm:text-xl mb-4 sm:mb-6 opacity-90 font-medium">
            Available across Pimpri Chinchwad and Pune
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 font-heading">
            Hot Service Areas We Cover Most:
          </h2>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-base sm:text-lg">
            <span className="bg-white/20 px-4 py-2 rounded-full font-medium">Pimple Saudagar</span>
            <span className="bg-white/20 px-4 py-2 rounded-full font-medium">Baner</span>
            <span className="bg-white/20 px-4 py-2 rounded-full font-medium">Wakad</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 font-heading">
              Our Services
            </h2>
            <p className="text-base sm:text-lg text-gray-600 px-4 sm:px-0">
              Comprehensive home solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="hover:shadow-lg transition-shadow duration-300 border-2 hover:border-teal-200 h-full"
              >
                <CardContent className="p-4 sm:p-6 flex flex-col h-full">
                  <div className="mb-3 sm:mb-4 text-center">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={`${service.title} service`}
                      width={128}
                      height={128}
                      className="mx-auto rounded-lg object-cover shadow-md w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32"
                      priority={index < 2}
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3 text-center font-heading">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base flex-grow">{service.description}</p>
                  <ul className="space-y-1 sm:space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start text-xs sm:text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full mt-auto bg-teal-600 hover:bg-teal-700 text-sm sm:text-base">
                    <a href={PHONE_LINK}>Book Service</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 bg-teal-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 font-heading">
              Why Choose Servify?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {whyChooseUsFeatures.map((feature) => {
              const IconComponent = feature.icon
              return (
                <div key={feature.title} className="text-center">
                  <div className="bg-teal-600 text-white rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 font-heading">{feature.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base px-2 sm:px-0">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 font-heading">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="border-2 border-teal-100 h-full">
                <CardContent className="p-4 sm:p-6 flex flex-col h-full">
                  <div className="flex items-center mb-3 sm:mb-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-3 sm:mb-4 italic text-sm sm:text-base flex-grow">
                  &quot;{testimonial.comment}&quot;
                  </p>
                  <p className="font-semibold text-gray-900 font-heading text-sm sm:text-base">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 font-heading">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 opacity-90 px-4 sm:px-0">
            Contact us today for a free consultation and quote
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mb-6 sm:mb-8">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
              <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-base sm:text-lg font-semibold">{PHONE_NUMBER}</span>
            </div>
            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
              <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-sm sm:text-lg">info@servifyhome.com</span>
            </div>
            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
              <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-sm sm:text-lg">Pimpri Chinchwad and Pune</span>
            </div>
          </div>

          <Button
            asChild
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100 text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto max-w-sm mx-auto"
          >
            <a href={PHONE_LINK}>
              <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              Call Now for Free Quote
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 sm:py-8 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <ServifyLogo size="sm" className="[&_path]:fill-white [&_span]:text-white sm:hidden" />
            <ServifyLogo size="md" className="[&_path]:fill-white [&_span]:text-white hidden sm:block" />
          </div>
          <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base px-4 sm:px-0">
            Professional home services for a safe and comfortable environment
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400">
            <span>• Pest Control</span>
            <span>• Electrician</span>
            <span>• Plumbing</span>
            <span>• Flat Cleaning</span>
          </div>
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-800 text-xs sm:text-sm text-gray-400">
            © 2025 Servify Home Services. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
