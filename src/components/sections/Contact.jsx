import React from 'react'

function Contact() {
  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-8 relative">
            Connect with <span className="text-orange-500">us</span>
            <div className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-full"></div>
          </h2>
          <p className="text-gray-500 mb-12 leading-relaxed">
            Mauris consequat, cursus pharetra et, habitasse rhoncus quis odio ac. In et dolor eu donec maecenas nulla. Cum sed orci, sit pellentesque
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-orange-500 transition-colors duration-300" 
            />
            <button className="px-8 py-4 bg-blue-900 text-white border-none rounded-xl text-base font-semibold cursor-pointer hover:bg-gray-800 transition-colors duration-300">
              Connect with us
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="relative bg-gradient-to-br from-orange-200 to-orange-300 rounded-3xl p-8 -m-8">
            <div className="relative h-96">
              <div className="absolute top-0 left-0 w-72 h-60 rounded-2xl overflow-hidden shadow-lg z-10">
                <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-gray-500 font-medium border-2 border-dashed border-gray-300">
                  Contact Person
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-36 h-36 rounded-full overflow-hidden shadow-lg z-0">
                <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-gray-500 font-medium border-2 border-dashed border-gray-300">
                  Support
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
