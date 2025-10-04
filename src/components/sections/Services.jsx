import React from 'react'
import bg from '../../assets/bg.png'

function Services() {
  return (
    <section className="pt-12 pb-10 px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Orange Images */}
        <div className="relative">
          <div className="relative rounded-3xl p-8 h-[40rem] w-[36rem]" style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: '90%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}>
            {/* Three overlapping vertical photo cards arranged diagonally */}
            <div className="flex relative h-full ">
              {/* Leftmost Card (Foreground) - Woman with glasses */}
              <div className="absolute top-32 left-0 ml-8 w-36 h-80 rounded-2xl overflow-hidden shadow-lg z-30 border-amber-50 border-4">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=300&fit=crop&crop=center" 
                  alt="Team Member 1"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Middle Card - Team meeting around laptop */}
              <div className="absolute ml-40 top-8 left-8 w-36 h-80  rounded-2xl overflow-hidden shadow-lg z-20 border-amber-50 border-4">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=300&fit=crop&crop=center" 
                  alt="Team Meeting"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Rightmost Card - Woman with laptop */}
              <div className="absolute top-32 ml-72 left-16 w-36 h-80 rounded-2xl overflow-hidden shadow-lg z-10 border-amber-50 border-4">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=300&fit=crop&crop=face" 
                  alt="Team Member 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Text */}
        <div>
          
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">The transfer of real estate</h3>
            <p className="text-gray-500 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">The transfer of real estate</h3>
            <p className="text-gray-500 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">The transfer of real estate</h3>
            <p className="text-gray-500 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
