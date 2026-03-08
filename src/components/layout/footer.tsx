import Link from "next/link";
import { Package } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-lg">Corporate Classifieds</span>
            </Link>
            <p className="text-sm text-gray-600">
              A trusted marketplace for corporate employees to buy and sell
              items within their community.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/listings?category=electronics"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?category=furniture"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Furniture
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?category=vehicles"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Vehicles
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?category=clothing"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Clothing
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/listings"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link
                  href="/create"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Post a Listing
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-600 hover:text-gray-900"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
          <p>
            &copy; {new Date().getFullYear()} Corporate Classifieds. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
