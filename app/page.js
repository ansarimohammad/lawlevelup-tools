export default function Home() {
  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="flex items-center mb-6">
          <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="white" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
              Law Level Up Tools
            </h1>
            <p className="text-gray-600">
              Resources to help you master legal concepts
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl mb-10 p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
            <h2 className="text-3xl font-bold mb-4">Elevate Your Legal Knowledge</h2>
            <p className="text-blue-100 mb-6">Our interactive tools help you master legal concepts with ease. Whether you're a law student or legal professional, we've got you covered.</p>
            <a
              href="/flashcards"
              className="inline-flex items-center justify-center px-5 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors shadow-md"
            >
              Start Learning
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="bg-blue-600 h-2"></div>
          <div className="px-6 py-8">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-600 text-white flex items-center justify-center mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Legal Flashcards</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Master essential legal terminology with our interactive flashcards. Click on any card to reveal its definition.
            </p>
            <a
              href="/flashcards"
              className="text-blue-600 font-medium flex items-center"
            >
              View Flashcards
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
        
        <div className="bg-white shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="bg-blue-600 h-2"></div>
          <div className="px-6 py-8">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-600 text-white flex items-center justify-center mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Coming Soon</h3>
            </div>
            <p className="text-gray-600 mb-6">
              More legal tools and resources are being developed to help you in your legal studies and practice.
            </p>
            <div className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              In development
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
