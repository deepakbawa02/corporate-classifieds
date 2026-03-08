import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Users,
  Zap,
  ArrowRight,
  Laptop,
  Sofa,
  Car,
  Shirt,
  BookOpen,
  Dumbbell,
} from "lucide-react";

const categories = [
  { name: "Electronics", slug: "electronics", icon: Laptop },
  { name: "Furniture", slug: "furniture", icon: Sofa },
  { name: "Vehicles", slug: "vehicles", icon: Car },
  { name: "Clothing", slug: "clothing", icon: Shirt },
  { name: "Books", slug: "books", icon: BookOpen },
  { name: "Sports", slug: "sports-outdoors", icon: Dumbbell },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Users Only",
    description:
      "Only users with verified corporate email addresses can participate, ensuring trust and accountability.",
  },
  {
    icon: Users,
    title: "Community Marketplace",
    description:
      "Buy and sell within your corporate community. Know who you're dealing with.",
  },
  {
    icon: Zap,
    title: "Quick & Easy",
    description:
      "Post listings in minutes. Search, filter, and find exactly what you need.",
  },
];

const APP_NAME = "Sectco";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Buy & Sell Within Your Corporate Community
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              A trusted marketplace exclusively for verified corporate
              employees. Safe, simple, and secure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/listings">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Browse Listings
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/listings?category=${category.slug}`}
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <category.icon className="h-10 w-10 text-blue-600 mb-3" />
                <span className="font-medium text-gray-900">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Why Choose {APP_NAME}?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-white border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join your colleagues on the trusted marketplace. Register with your
            corporate email to start buying and selling today.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary">
              Create Your Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
