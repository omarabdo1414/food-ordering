/**
 * NotFound Page Component
 *
 * Custom 404 page for the Food Ordering App.
 * Displays an illustration, a friendly message, and a button
 * to guide users back to the homepage.
 *
 * @returns {JSX.Element} The rendered NotFound page.
 */

import "./[locale]/globals.css"

import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";

import Not_found_img from "@/../public/assets/images/not-found.png";
import { Routes } from "@/constants/enums";

export default function NotFound(): JSX.Element {
  return (
    <html>
      <body>
        <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-orange-50 to-white text-center px-6">
          <div className="max-w-lg w-full">
            {/* Image section */}
            <div className="flex justify-center mb-8">
              <Image
                src={Not_found_img} // 🧡 Change this to your uploaded image path
                alt="Page Not Found"
                width={400}
                height={400}
                priority
              />
            </div>

            {/* Text content */}
            <h1 className="text-6xl font-extrabold text-orange-500 mb-3">404</h1>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-gray-600 mb-8">
              It looks like you’re lost in the kitchen! 🍳
              Let’s get you back to our delicious menu.
            </p>

            {/* Button */}
            <Link
              href={Routes.ROOT}
              className="inline-block px-8 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-transform transform hover:scale-105 shadow-md"
            >
              Back to Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
