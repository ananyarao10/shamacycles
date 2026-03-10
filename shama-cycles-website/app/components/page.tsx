'use client';

import { useState, useEffect, useRef } from 'react';
import { Wind, Gauge, Zap, Check, Flame, Shirt } from 'lucide-react';
import Image from 'next/image';

type CardType = "wheels" | "drivetrain" | "cockpit" | "nutrition" | "clothing" | null;

const Components = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState<CardType>(null);

  return (
    <div className="mx-auto px-6 py-12">
      <div className={`text-center mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-[-0.02em]">COMPONENTS</h1>
        <div className="h-1.25 w-3/5 mx-auto mt-6 bg-linear-to-r from-transparent via-red-600 to-transparent animate-[glow_3s_ease-in-out_infinite]"></div>
      </div>

      <div className="mx-auto px-6 py-12">
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "wheels" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("wheels")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Wind className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Wheels</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Custom laced wheels, hand-picked components, precision tuning.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Partington', 'Black Inc', 'Reserve'].map(brand => (
                      <span key={brand} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "drivetrain" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("drivetrain")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Zap className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Drivetrain + Power Meters</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Electronic & mechanical drivetrains and precision power meters optimized for you.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Carbon Ti', 'Aero Coach', 'Overfast', 'SRM', 'Xcadey', 'Power2Max', 'Ti Parts', 'KMC', 'YBN', 'Six Weel', 'Darimo', 'Alpitude', 'SLF Motion'].map(brand => (
                      <span key={brand} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "cockpit" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("cockpit")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Gauge className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Cockpit + Saddles</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Premium handlebars, stems, seatposts and saddles. Fit-specific selection.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Zipp', 'ENVE', '3T', 'THM', 'Profile', 'Tri Rig', 'Aero Coach', 'Pro', 'Black Inc', 'Selle Italia', 'Selle SMP', 'Prologo', 'ISM', 'Fizik', 'Brooks'].map(brand => (
                      <span key={brand} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "nutrition" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("nutrition")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Flame className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Nutrition</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Gels, electrolytes, drink mix, food & ketones. 15% bulk discount.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Maurten', 'Enervit', 'Never Second', 'Ketone-IQ', 'Keforma', 'Tailwind', 'LMNT'].map(item => (
                      <span key={item} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "clothing" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("clothing")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Shirt className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Clothing</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Premium biking apparel. Jerseys, bibs, socks & more.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Assos', 'Vie 13', 'Zeffz Socks', 'DeFeet', 'Handske'].map(brand => (
                      <span key={brand} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "wheels" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("wheels")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-24 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Wind className="text-red-500 group-hover:scale-110 transition-transform" size={50} />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Helmets, Shoes & Glasses</h3>
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4">
                  Aerodynamic helmets, carbon-soled shoes and eyewear for maximum efficiency.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Brands</div>
                  <div className="flex flex-wrap gap-2">
                    {['Lazer', 'KASK', 'Fizik', 'Bont', 'Koo', 'Scicon'].map(brand => (
                      <span key={brand} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-2.5 py-1 rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> 
      </div>
    </div>
  );
}

export default Components;