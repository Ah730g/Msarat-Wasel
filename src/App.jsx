import React from 'react';
import Landing from './Components/Landing';
import Features from './Components/Features';
import Services from './Components/Services';
import MoreFeatures from './Components/MoreFeatures';
import Pricing from './Components/Pricing';
import Footer from './Components/Footer';
function App() {
  return (
    <div className="relative">
      <div className="fixed bottom-5 right-5 p-2.5 rounded-full bg-[#22c55e] z-50 cursor-pointer animate-bounce duration-1000">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="icon icon-tabler icons-tabler-outline icon-tabler-brand-whatsapp size-[35px] text-white"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
          <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
        </svg>
      </div>
      <Landing />
      <Features />
      <Services />
      <MoreFeatures />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;
