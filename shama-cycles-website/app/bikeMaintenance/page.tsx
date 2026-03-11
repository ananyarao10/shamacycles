"use client";

import React, { useState, useEffect, useRef } from "react";
import { Wrench, Zap, Radio, Check, ArrowRight } from "lucide-react";
import Link from "next/link";

type CardType = "frames" | "wheels" | "groups" | null;

const BikeServices = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState<CardType>(null);
  const [whyChooseLineVisible, setWhyChooseLineVisible] = useState(false);
  const [buildProcessLineVisible, setBuildProcessLineVisible] = useState(false);
  const [fullServiceLineVisible, setFullServiceLineVisible] = useState(false);
  const raceDayRef = useRef<HTMLHeadingElement>(null);

  const fullServiceRef = useRef<HTMLHeadingElement>(null);
  const whyChooseRef = useRef<HTMLHeadingElement>(null);
  const buildProcessRef = useRef<HTMLHeadingElement>(null);
  const [raceDayLineVisible, setRaceDayLineVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === whyChooseRef.current) {
              setWhyChooseLineVisible(true);
            } else if (entry.target === buildProcessRef.current) {
              setBuildProcessLineVisible(true);
            } else if (entry.target === fullServiceRef.current) {
              setFullServiceLineVisible(true)
            } else if (entry.target === raceDayRef.current) {
              setRaceDayLineVisible(true);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (whyChooseRef.current) observer.observe(whyChooseRef.current);
    if (buildProcessRef.current) observer.observe(buildProcessRef.current);
    if (fullServiceRef.current) observer.observe(fullServiceRef.current);
    if (raceDayRef.current) observer.observe(raceDayRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto px-6 py-12">
      <div className={`text-center mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-[-0.02em]">BIKE MAINTENANCE</h1>
        <div className="h-1.25 w-3/5 mx-auto mt-6 bg-linear-to-r from-transparent via-red-600 to-transparent animate-[glow_3s_ease-in-out_infinite]"></div>
      </div>

      <div className="mx-auto px-6 py-12">
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "frames" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("frames")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-30 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Wrench className="text-red-500 group-hover:scale-110 transition-transform" size={60} />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gray-950 dark:text-white mb-3">Frame Selection</h3>
                <p className="text-gray-700 dark:text-gray-400 mb-5">
                  Premium carbon and titanium frames from the world's leading manufacturers, chosen for your specific geometry and performance needs
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Aero, endurance, and race geometries</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Custom sizing and fit analysis</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Material consultation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "wheels" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("wheels")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-30 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Radio className="text-red-500 group-hover:scale-110 transition-transform" size={60} />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gray-950 dark:text-white mb-3">Wheelsets</h3>
                <p className="text-gray-700 dark:text-gray-400 mb-5">
                  Custom-laced or factory builds engineered for the perfect balance of aerodynamics, weight, and reliability for your riding style
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Hand-built custom wheels</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Hub, rim, and spoke selection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Precision tensioning and truing</span>
                  </li>
                </ul>
              </div>
            </div>

            <div
              className={`group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeCard === "groups" ? "shadow-2xl -translate-y-2" : "shadow-lg hover:shadow-2xl hover:-translate-y-1"
              }`}
              onMouseEnter={() => setActiveCard("groups")}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className="h-30 bg-linear-to-br from-gray-900 to-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,rgba(239,68,68,0.3)_0%,transparent_70%)]"></div>
                </div>
                <Zap className="text-red-500 group-hover:scale-110 transition-transform" size={60} />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gray-950 dark:text-white mb-3">Groupsets</h3>
                <p className="text-gray-700 dark:text-gray-400 mb-5">
                  We offer Shimano, SRAM, and Campagnolo drivetrains in electronic and mechanical options, selected to match your requirements
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Full drivetrain optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Electronic & mechanical options</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-400">Gear ratio consultation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        <h2 ref={whyChooseRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-12 text-center relative inline-block w-full">Why choose our custom builds?
          <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${whyChooseLineVisible ? 'w-35' : 'w-0'}`}></span>
        </h2>
        <section className="bg-linear-to-r from-red-600 to-red-700 rounded-2xl p-12 mb-20 text-white shadow-xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">Expert Knowledge</h3>
              <p className="text-red-50">Our team has decades of combined experience building bikes for everyone from casual riders to professional racers</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Precision Assembly</h3>
              <p className="text-red-50">Every component is installed with attention to detail, ensuring optimal performance and longevity</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Custom Fit Integration</h3>
              <p className="text-red-50">We integrate your bike fit data to ensure your build is optimized for you</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Premium Components</h3>
              <p className="text-red-50">We source the finest frames, wheels, and groupsets from industry leaders</p>
            </div>
          </div>
        </section>

        <div className='border-t border-gray-200 pt-12'>
        <section className="mb-12">
          <h2 ref={fullServiceRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-12 text-center relative inline-block w-full">Full services available
            <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${fullServiceLineVisible ? 'w-35' : 'w-0'}`}></span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-7 shadow-lg">
              <h3 className="font-bold text-gray-950 dark:text-white mb-4 text-lg">What We Service</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-400">Hybrids and Mountain Bikes</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-400">Gravel and Road Bikes</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-400">Triathlon and Time Trial Bikes</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-400">City and Commuter Bikes</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-7 shadow-lg">
              <h3 className="font-bold text-gray-950 dark:text-white mb-4 text-lg">Service Details</h3>
              <p className="text-gray-700 dark:text-gray-400 mb-4">
                We offer full service on nearly any bike, even those not purchased from us. Our expert technicians handle everything from routine maintenance to complete overhauls.
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-700 pt-4">
                <span className="font-semibold">Note:</span> E-Bikes are serviced only if purchased from Shama Cycles.
              </p>
            </div>
          </div>
        </section>   
        </div> 

        <section className="mb-4">
          <h2 ref={buildProcessRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-12 text-center relative inline-block w-full">Our build process
            <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${buildProcessLineVisible ? 'w-35' : 'w-0'}`}></span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="font-bold text-gray-950 dark:text-white mb-2">Consultation</h3>
              <p className="text-gray-700 dark:text-gray-400">Discuss your goals, budget, and riding style to determine build specs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">2</span>
              </div>
              <h3 className="font-bold text-gray-950 dark:text-white mb-2">Component Selection</h3>
              <p className="text-gray-700 dark:text-gray-400">We source premium components tailored to your performance needs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
              <h3 className="font-bold text-gray-950 dark:text-white mb-2">Assembly</h3>
              <p className="text-gray-700 dark:text-gray-400">Expert assembly with precision alignment, cable routing, and component integration</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">4</span>
              </div>
              <h3 className="font-bold text-gray-950 dark:text-white mb-2">Fine-Tuning</h3>
              <p className="text-gray-700 dark:text-gray-400">Final fit integration and adjustments to ensure your bike is perfectly dialed in</p>
            </div>
          </div>
        </section>     
      </div>
      <section className="mt-16 border-t border-gray-200 dark:border-gray-700 pt-12">
        <h2 ref={raceDayRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-12 text-center relative inline-block w-full">Race day ready
          <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${raceDayLineVisible ? 'w-35' : 'w-0'}`}></span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-gray-700 dark:text-gray-400 mb-5">
              A race is won or lost before the start line. Our race day tune-up gets your bike into peak condition ahead of your event — not the morning of, but with enough time to ensure everything is dialed in and working perfectly.
            </p>
            <p className="text-gray-700 dark:text-gray-400 mb-6">
              We go through the entire bike: drivetrain, brakes, shifting, bolts, tyres, and finish it off with a full detail so you show up looking and feeling sharp.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-400">Full drivetrain clean, lube, and adjustment</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-400">Brake and shifting precision check</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-400">Bolt torque check and tyre pressure set</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-400">Complete bike detail — frame, wheels, cockpit</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-5">
              <Zap className="text-red-600" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-950 dark:text-white mb-2">Race Day Tune-Up</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">Scheduled in advance of your event</p>
            <div className="text-5xl font-bold text-red-600 mb-2">$150</div>
            <span className="text-gray-500 dark:text-gray-400 text-sm mb-8">Full service + detail included</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BikeServices;