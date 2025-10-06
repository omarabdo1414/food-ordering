// components/Footer.jsx

import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Column 1 - Brand */}
        <div>
          <h2 className="text-2xl font-bold text-primary">Mono</h2>
          <p className="mt-3 text-gray-600">
            We are a family-owned and operated establishment that has been serving the community for over 20 years. Our mission is to provide our customers with the best dining experience possible, using only the freshest and highest quality ingredients.
          </p>
        </div>

        {/* Column 2 - Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-gray-600 hover:text-primary">Home</Link></li>
            <li><Link href="/about" className="text-gray-600 hover:text-primary">About Us</Link></li>
            <li><Link href="/contact" className="text-gray-600 hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3 - Contact + Socials */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Get in Touch</h3>
          <p className="text-gray-600">oabdo6063@gmail.com</p>
          <p className="text-gray-600 mb-4">(+20) 1098433597</p>

          <div className="flex space-x-4">
            <Link href="https://www.facebook.com/" target="_blank" className="p-2 bg-[#1877F2] text-white rounded-full hover:bg-[#1877F2]/80 transition">
              <Facebook size={18} />
            </Link>
            <Link href="https://twitter.com/" target="_blank" className="p-2 bg-[#1DA1F2] text-white rounded-full hover:bg-[#1DA1F2]/80 transition">
              <Twitter size={18} />
            </Link>
            <Link href="https://www.instagram.com/" target="_blank" className="p-2 bg-gradient-to-b from-[#833AB4] to-[#F56040] via-[#E1306C] text-white rounded-full hover:bg-[#E1306C]/80 transition">
              <Instagram size={18} />
            </Link>
            <Link href="mailto:oabdo6063@gmail.com" target="_blank" className="p-2 bg-primary text-white rounded-full hover:bg-primary/80 transition">
              <Mail size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-center gap-8 items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Mono. All rights reserved</p>
          <p>
            Made with <span className="text-primary font-bold text-xl">♥</span> by Omar Abdo
          </p>
        </div>
      </div>
    </footer>
  );
}
