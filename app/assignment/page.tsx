export default function ZendeskLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-orange-100 to-orange-50">
      {/* Top Banner */}
      <div className="bg-orange-900 text-white py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 justify-center">
          <span className="font-semibold">Zendesk AI Summit 2026</span>
          <span className="text-orange-200">Join 20,000+ leaders at our biggest digital event to see how AI delivers resolutions at scale.</span>
          <button className="underline hover:no-underline">Watch now</button>
        </div>
        <button className="text-white hover:text-gray-200">✕</button>
      </div>

      {/* Navigation */}
      <nav className="bg-orange-50 border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
                  <path d="M20 0L0 11.5V28.5L20 40L40 28.5V11.5L20 0Z" fill="#03363D"/>
                  <path d="M20 10L10 15.5V24.5L20 30L30 24.5V15.5L20 10Z" fill="#03363D" opacity="0.6"/>
                </svg>
                <span className="text-2xl font-bold text-gray-800">zendesk</span>
              </div>
              
              {/* Nav Items */}
              <div className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                  </svg>
                  Zendesk AI Agents
                </a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Products</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Solutions</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Resources</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Pricing</a>
              </div>
            </div>

            {/* Right Side Nav */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Sign in</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Zendesk Help center</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Company</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Contact us</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Language</a>
              <button className="bg-green-400 hover:bg-green-500 text-gray-800 font-semibold px-6 py-2 rounded-lg">
                Try for free
              </button>
              <button className="border-2 border-gray-800 hover:bg-gray-100 text-gray-800 font-semibold px-6 py-2 rounded-lg">
                View demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 pt-20 pb-32">
        <div className="text-center">
          <h1 className="text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Deliver beautifully simple service<br />
            with Zendesk AI Agents
          </h1>
          
          <p className="text-2xl text-gray-700 mb-12">
            Powering over 10,000 AI customers and counting
          </p>

          {/* Email Input */}
          <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter work email"
              className="flex-1 px-6 py-4 rounded-lg border-2 border-gray-300 focus:border-green-400 focus:outline-none text-lg"
            />
            <button className="bg-green-400 hover:bg-green-500 text-gray-800 font-semibold px-8 py-4 rounded-lg text-lg">
              Try for free
            </button>
          </div>
        </div>
      </main>

      {/* Chat Widget */}
      <div className="fixed bottom-8 right-8 flex flex-col items-end gap-4">
        <button className="bg-gray-700 hover:bg-gray-800 text-white p-4 rounded-full shadow-lg">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/>
          </svg>
        </button>
      </div>
    </div>
  );
}