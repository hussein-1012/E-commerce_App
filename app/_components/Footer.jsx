"use client";
import React from "react";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* About + Social */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">About Us</h2>
          <p className="text-sm leading-relaxed mb-4">
            We provide high-quality products and services to make your life easier and better.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-600 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-600 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-600 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-600 transition"><FaLinkedinIn /></a>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-yellow-600 transition">Home</Link></li>
            <li><Link href="/explore" className="hover:text-yellow-600 transition">Explore</Link></li>
            <li><Link href="/projects" className="hover:text-yellow-600 transition">Projects</Link></li>
            <li><Link href="/about" className="hover:text-yellow-600 transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-600 transition">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
          <p className="text-sm">📧 support@example.com</p>
          <p className="text-sm">📞 +123 456 789</p>
          <p className="text-sm">📍 Cairo, Egypt</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Sign up for Emails</h2>
          <p className="text-sm mb-4">
            Get first dibs on new arrivals and exclusive offers on everything we do.
          </p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-3 py-2 w-full rounded-l-lg  bg-white text-gray-900 focus:outline-none"
            />
            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg transition"
            >
              Sign Me Up
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
