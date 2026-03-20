'use client';

import { useState, useEffect, useRef } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import CalendlyWidget from '../website_components/CalendlyWidget';

const BikeFittings = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [perfectFitLineVisible, setPerfectFitLineVisible] = useState(false);
  const [scheduleFittingLineVisible, setScheduleFittingLineVisible] = useState(false);
  const [faqLineVisible, setFaqLineVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const perfectFitRef = useRef<HTMLHeadingElement>(null);
  const scheduleFittingRef = useRef<HTMLHeadingElement>(null);
  const faqRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === perfectFitRef.current) {
              setPerfectFitLineVisible(true);
            } else if (entry.target === scheduleFittingRef.current) {
              setScheduleFittingLineVisible(true);
            } else if (entry.target === faqRef.current) {
              setFaqLineVisible(true);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (perfectFitRef.current) observer.observe(perfectFitRef.current);
    if (scheduleFittingRef.current) observer.observe(scheduleFittingRef.current);
    if (faqRef.current) observer.observe(faqRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 mx-auto">
      <div className={`text-center mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-[-0.02em]">BIKE FITTINGS</h1>
        <div className="h-1.25 w-3/5 mx-auto mt-6 bg-linear-to-r from-transparent via-red-600 to-transparent animate-[glow_3s_ease-in-out_infinite]"></div>
      </div>

      <div className="mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white p-6 rounded-t-xl">
              <h3 className="text-xl font-bold">Why a Custom Fit Matters</h3>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-b-xl space-y-4 text-sm leading-relaxed">
              <p className="text-gray-700 dark:text-gray-300">A custom bike fit is essential for every cyclist's comfort, performance, and overall riding experience.</p>
              <p className="text-gray-700 dark:text-gray-300">Whether you've just purchased a new bike or have been riding the same one for years, proper fit ensures optimal efficiency and prevents injury.</p>
              <p className="text-gray-700 dark:text-gray-300">Since every cyclist has unique body mechanics and movement patterns, there's no one-size-fits-all position.</p>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white p-6 rounded-t-xl">
              <h3 className="text-xl font-bold">The Shama Cycles Approach</h3>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-b-xl space-y-4 text-sm leading-relaxed">
              <p className="text-gray-700 dark:text-gray-300">Philip Shama has been doing custom bike fittings since 2007. He draws from years of experience under John Cobb (Texas A&M Wind Tunnel), Dr. Andy Pruitt, Retul Fit Programs, and Dan Empfield's FIST fitting.</p>
              <p className="text-gray-700 dark:text-gray-300">Philip works closely with every client, following up after rides to fine-tune comfort and performance until the fit is just right.</p>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white p-6 rounded-t-xl">
              <h3 className="text-xl font-bold">Proven Results</h3>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-b-xl space-y-4 text-sm leading-relaxed">
              <p className="text-gray-700 dark:text-gray-300">From custom bikes to refined fits, Shama Cycles clients consistently leave faster, stronger, and more comfortable.</p>
              <p className="text-gray-700 dark:text-gray-300">Philip has worked with State Crit, Road Race, and Time Trial Champions; a 6-time Ultraman Champion; and Pro, Elite, and Age Group triathletes.</p>
              <p className="text-gray-700 dark:text-gray-300">Our race teams dominate podiums worldwide, achieving the fastest bike splits in their categories.</p>
            </div>
          </div>
        </div>

        <div className="mb-4 px-6 py-12 mx-auto border-t border-gray-200 dark:border-gray-700">
          <h2 ref={perfectFitRef} className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-950 dark:text-white relative inline-block w-full">Find the perfect fit for you
            <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${perfectFitLineVisible ? 'w-35' : 'w-0'}`}></span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-xl transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} hover:shadow-xl hover:-translate-y-1 transition-all`}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-4xl">👑</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Pro Bike Fit</h3>
                  <p className="text-2xl font-bold text-red-600 mt-1">$150</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Evaluate cleat, crank, saddle, stem, and bar for optimal sizing and placement</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Use power spin scan analysis and video for detailed before-and-after comparisons</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Receive personalized recommendations to enhance fit and riding experience</p>
                </div>
              </div>
            </div>

            <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-xl transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} hover:shadow-xl hover:-translate-y-1 transition-all`}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-4xl">🎯</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Velogic 3D Motion Capture</h3>
                  <p className="text-2xl font-bold text-red-600 mt-1">$250</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Includes professional fit enhanced with the Retul 3D Motion Capture System</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Captures precise motion data often missed by the naked eye during adjustments</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Ideal for riders with imbalances or those who love detailed performance data</p>
                </div>
              </div>
            </div>

            <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-xl transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} hover:shadow-xl hover:-translate-y-1 transition-all`}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-4xl">🚲</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">New/Custom DFU Bike</h3>
                  <p className="text-2xl font-bold text-red-600 mt-1">$300</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Complete bike fitting for new purchases or custom builds</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Comprehensive frame selection and component matching guidance</p>
                </div>
                <div className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <p className='text-gray-700 dark:text-gray-300'>Full setup optimization for maximum performance and comfort</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="scheduling" className="px-6 py-12 mx-auto border-t border-gray-200 dark:border-gray-700">
          <h2 ref={scheduleFittingRef} className="text-2xl md:text-3xl font-bold text-center text-gray-950 dark:text-white mb-12 relative inline-block w-full">Schedule your fitting
            <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${scheduleFittingLineVisible ? 'w-35' : 'w-0'}`}></span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <CalendlyWidget />
            </div>
            
            <div className="md:col-span-2 flex flex-col justify-center gap-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3">What to Expect</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When you book a bike fitting appointment, you'll receive a calendar invite. Please arrive 15 minutes early and be ready to discuss your riding goals.</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">We limit to 3 fit appointments per day to ensure personalized attention and adequate time for each appointment.</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2"><span className="font-semibold">Please call the shop</span> make sure to specify your desired fit in the comments for your booking</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2"><span className="font-semibold">Please call the shop</span> if the day or time you need is already booked</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed"><span className="font-semibold">Please call if you make an appointment but can't come anymore</span> so we can open up that slot for other riders</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl">
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Appointment Duration</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">~1 hour</p>
                </div>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl">
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Appointments Per Day</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">Limited to 3</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        <section className="px-6 py-12 mx-auto border-t border-gray-200 dark:border-gray-700">
          <h2 ref={faqRef} className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-950 dark:text-white relative inline-block w-full">Frequently asked questions
            <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${faqLineVisible ? 'w-35' : 'w-0'}`}></span>
          </h2>

          <div className="mx-auto space-y-4">
            {[
              {
                q: 'What type of riding do you fit for?',
                a: 'We fit for road, gravel, triathlon, time trial, and track bikes. Every fit is tailored to your riding style, experience level, and performance goals.',
              },
              {
                q: 'How long does a bike fitting take?',
                a: 'Most fittings take about 1 hour. We intentionally limit the number of daily appointments so each rider receives focused attention.',
              },
              {
                q: 'What should I bring to my fitting?',
                a: 'Bring your bike, cycling shoes, and the kit you normally ride in. Helmets are not necessary. If you\'ve experienced discomfort or have specific goals, we\'ll discuss those as well.',
              },
              {
                q: 'Will I need follow-up adjustments?',
                a: 'Sometimes, yes. We encourage feedback after you\'ve ridden so we can fine-tune your position if needed.  If we make crank length or other drastic changes, follow ups are definitely expected.',
              },
            ].map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-semibold text-lg text-gray-900 dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`px-6 pb-6 text-gray-700 dark:text-gray-300 text-sm leading-relaxed transition-all duration-300 ${
                      isOpen ? 'block' : 'hidden'
                    }`}
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>


      </div>
    </div>
  );
};

export default BikeFittings;