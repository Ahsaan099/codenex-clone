import React, { useState } from 'react';

 function Work() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const portfolioItems = [
    {
      id: 1,
      title: 'ERP SOFTWARE FINACLEAR SERVICES',
      category: 'SOFTWARE',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'E-DRIVES MANAGEMENT APP',
      category: 'MOBILE APP',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'HR & PAYROLL MANAGEMENT SOFTWARE',
      category: 'SOFTWARE',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'SHAADI MUBARAK',
      category: 'WEB',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'FOOD DELIVERY APP',
      category: 'MOBILE APP',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      title: 'LEX REALESTATE APP - VIDEO POLLS',
      category: 'MOBILE APP',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      title: 'WAREHOUSE MANAGEMENT SYSTEM',
      category: 'SOFTWARE',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      title: 'POINT OF SALE SOFTWARE E-COMMERCE MARKETPLACE',
      category: 'ONLINE STORES',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    },
    {
      id: 9,
      title: 'HOTEL - RESTAURANT POS SOLUTION',
      category: 'SOFTWARE',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop'
    },
    {
      id: 10,
      title: 'GLOBAL MEDIA LIBRARY - WEB & MOBILE',
      category: 'WEB',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop'
    },
    {
      id: 11,
      title: 'CRAFT PORTAL AUSTRALIA',
      category: 'WEB',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=300&fit=crop'
    },
    {
      id: 12,
      title: 'CAR EXPERT - MOBILE MANAGEMENT APP',
      category: 'MOBILE APP',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop'
    }
  ];

  const categories = ['ALL', 'E-BIKE', 'MOBILE APP', 'ONLINE STORES', 'SOFTWARE', 'WEB'];

  const filteredItems = activeFilter === 'ALL' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">

      <div className="relative h-80 bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-700 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200')",
            opacity: 0.2
          }}
        ></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-6xl font-bold tracking-wider mb-3">Our Portfolio</h1>
          <p className="text-lg tracking-wide opacity-90">Navigating IT Solutions</p>
        </div>
      </div>

      <div className="bg-white border-b-2 border-yellow-500 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center space-x-8 py-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`text-sm font-semibold tracking-wider transition-all duration-300 pb-2 border-b-2 ${
                  activeFilter === category
                    ? 'text-yellow-600 border-yellow-600'
                    : 'text-gray-600 border-transparent hover:text-yellow-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 bg-white border-2 border-gray-100 hover:border-yellow-500"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm font-bold tracking-wide leading-tight">
                  {item.title}
                </h3>
                <div className="h-1 w-12 bg-yellow-500 mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </div>

              <div className="absolute inset-0 border-4 border-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="bg-gray-900 hover:bg-yellow-600 text-white font-bold py-4 px-12 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-lg">
            LOAD MORE
          </button>
        </div>
      </div>
    </div>
  );
}
export default Work;
