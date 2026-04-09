import React from 'react';

function Contact() {
  return (
    <div className="min-h-screen bg-white">

      <div className="relative h-64 bg-gradient-to-r from-yellow-500 to-yellow-600 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200')",
          opacity: 0.3
        }}></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-5xl font-bold tracking-wide">CONTACT US</h1>
          <p className="mt-2 text-lg">Get in touch</p>
        </div>
      </div>

  
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-yellow-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">KARACHI</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <p className="font-semibold text-yellow-600">Address:</p>
                <p className="text-sm leading-relaxed">
                  Office No. 8, 12th Floor,<br />
                  Kashif Centre, Sharah-e-Faisal,<br />
                  Karachi, Pakistan
                </p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Tel:</p>
                <p className="text-sm">+92 21 34311174-75</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Fax:</p>
                <p className="text-sm">+92 21 34311176</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Email:</p>
                <p className="text-sm">info@example.com</p>
              </div>
            </div>
          </div>

   
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-yellow-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">SHANGHAI</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <p className="font-semibold text-yellow-600">Address:</p>
                <p className="text-sm leading-relaxed">
                  Room 2501, Building 1,<br />
                  No. 1000 Pudong Avenue,<br />
                  Shanghai, China
                </p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Tel:</p>
                <p className="text-sm">+86 21 5888 0000</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Fax:</p>
                <p className="text-sm">+86 21 5888 0001</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Email:</p>
                <p className="text-sm">shanghai@example.com</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-yellow-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">DUBAI</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <p className="font-semibold text-yellow-600">Address:</p>
                <p className="text-sm leading-relaxed">
                  Office 1204, Al Attar Business Tower,<br />
                  Sheikh Zayed Road,<br />
                  Dubai, UAE
                </p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Tel:</p>
                <p className="text-sm">+971 4 123 4567</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Fax:</p>
                <p className="text-sm">+971 4 123 4568</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-600">Email:</p>
                <p className="text-sm">dubai@example.com</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-96 bg-gray-200 border-t-4 border-yellow-500">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.4937419524395!2d67.0731806!3d24.8706559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e89faddb4f1%3A0x8f9f13420a45c5d2!2sKashif%20Centre!5e0!3m2!1sen!2s!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          className="grayscale"
        ></iframe>
      </div>
    </div>
  );
}
export default Contact;