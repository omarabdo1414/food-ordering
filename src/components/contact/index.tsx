import React from 'react'
import { Routes } from '@/constants/enums';
import { Button } from '../ui/button';

import { getCurrentLocal } from "@/lib/getCurrentLocal"
import getTrans from "@/lib/translation"

async function Contact() {
    const locale = await getCurrentLocal();
    const {home} = await getTrans(locale);
    const {contact} = home;
  return (
    <section className='section-gap min-h-screen flex items-center justify-center bg-green-200 p-6' id={Routes.CONTACT}>
      <div className="container max-w-5xl w-full grid md:grid-cols-2 gap-8">
        
        {/* Left Section */}
        <div className="bg-green-200 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{contact.contactUs}</h2>
          <p className="text-gray-700 mb-6">
            {contact.description}
          </p>

          <div className="flex items-center mb-4">
            <span className="text-xl mr-3">📧</span>
            <a href="mailto:info@squareevents.com" className="text-gray-800">
              info@squareevents.com
            </a>
          </div>
          <div className="flex items-center">
            <span className="text-xl mr-3">📞</span>
            <a href="tel:+21123456586" className="text-gray-800">
              (+20) 01098433597
            </a>
          </div>
        </div>

        {/* Right Section (Form) */}
        <div className="p-8 bg-white rounded-2xl shadow-lg overflow-hidden">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            {contact.title} <br /> {contact.subtitle}
          </h2>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
              <input
                required
                type="text"
                placeholder="Company"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <input
              type="text"
              placeholder="Address"
              className="w-full border border-gray-300 rounded-lg p-3"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3"
            ></textarea>

            <Button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              {contact.send}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact;