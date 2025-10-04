import React from 'react'
import group from '../../assets/group.png'
import obg from '../../assets/obg.png'
import pers from '../../assets/pers.png'

function Team() {
  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-8">
            The people you can <span className="text-orange-500">trust</span>
          </h2>
          <p className="text-gray-500 mb-12 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
          <div className="w-full h-48 rounded-2xl overflow-hidden ">
            <img 
              src={group} 
              alt="Team Group Photo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="relative">
          <div className="relative rounded-3xl p-8 -m-8 h-96" style={{
            backgroundImage: `url(${obg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}>
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={pers} 
                alt="Team Leader"
                className="w-64 h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Team
