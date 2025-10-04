import React from 'react'

function FAQ() {
  return (
    <section className="py-24 px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="relative">
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
            Frequently Asked <span className="text-orange-500">Question</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Trusted in more than 100 countries and 4 million customers.
          </p>
          <div className="relative mt-8">
            <div className="absolute -top-2 -left-2 w-2 h-2 bg-orange-500 rounded-full"></div>
            <div className="absolute top-4 left-6 w-3 h-3 bg-orange-500" style={{clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'}}></div>
            <div className="absolute -bottom-2 left-12 w-3 h-3 bg-orange-500">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-orange-500 transform -translate-y-1/2"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-orange-500 transform -translate-x-1/2"></div>
            </div>
          </div>
        </div>
        <div>
          <div className="border-b border-gray-200 py-6">
            <div className="flex justify-between items-center cursor-pointer">
              <div className="text-lg font-semibold text-blue-900">How do i update my billing information?</div>
              <span className="text-xl text-orange-500">↑</span>
            </div>
            <div className="mt-4 text-gray-500 leading-relaxed">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </div>
          <div className="border-b border-gray-200 py-6">
            <div className="flex justify-between items-center cursor-pointer">
              <div className="text-lg font-semibold text-blue-900">How do i buy my plot?</div>
              <span className="text-xl text-orange-500">↓</span>
            </div>
          </div>
          <div className="border-b border-gray-200 py-6">
            <div className="flex justify-between items-center cursor-pointer">
              <div className="text-lg font-semibold text-blue-900">How do I register myself?</div>
              <span className="text-xl text-orange-500">↓</span>
            </div>
          </div>
          <div className="border-b border-gray-200 py-6">
            <div className="flex justify-between items-center cursor-pointer">
              <div className="text-lg font-semibold text-blue-900">How do i update my billing information?</div>
              <span className="text-xl text-orange-500">↓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
