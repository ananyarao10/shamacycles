"use client";

import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Zap, Users, Wrench, ExternalLink } from "lucide-react";
import Image from "next/image";

interface Brand {
  name: string;
  logo: string;
  description: string;
  tags: string[];
  gallery: string[];
  website: string;
}

const Bikes = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [customBuildLineVisible, setCustomBuildLineVisible] = useState(false);
  const [latestBuildsLineVisible, setLatestBuildsLineVisible] = useState(false);
  const [currentBuildIndex, setCurrentBuildIndex] = useState(0);

  const customBuildRef = useRef<HTMLHeadingElement>(null);
  const latestBuildsRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === customBuildRef.current) {
              setCustomBuildLineVisible(true);
            } else if (entry.target === latestBuildsRef.current) {
              setLatestBuildsLineVisible(true);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (customBuildRef.current) observer.observe(customBuildRef.current);
    if (latestBuildsRef.current) observer.observe(latestBuildsRef.current);

    return () => observer.disconnect();
  }, []);

  const brands: Brand[] = [
    { 
      name: '3T Bike', 
      logo: '/3t_3.jpg',
      description: 'Italian innovators who pioneered disc brakes and 1X setups on road bikes before anyone else thought it made sense.',
      tags: ['Road', 'Gravel', 'Racing'],
      gallery: ['/3t_3.jpg', '/3t_1.jpg', '/3t_2.jpg'],
      website: 'https://3tbikes.com/'
    },
    { 
      name: 'TIME', 
      logo: '/time_1.webp',
      description: 'American brand obsessed with how a bike feels to ride, with proprietary carbon construction that delivers smooth, responsive handling.',
      tags: ['Road', 'Gravel', 'Performance'],
      gallery: ['/time_1.webp', '/time_2.jpg', '/time_3.webp'],
      website: 'https://timebicycles.com/'
    },
    { 
      name: 'Factor', 
      logo: '/factor_1.jpg',
      description: 'Engineering-focused brand built for top-level racers where speed and performance are the only priorities.',
      tags: ['Road', 'Tri', 'Gravel', 'Racing'],
      gallery: ['/factor_1.jpg', '/factor_2.jpg', '/factor_3.jpg'],
      website: 'https://factorbikes.com/'
    },
    { 
      name: 'Colnago', 
      logo: '/colnago_1.jpg',
      description: 'Italian legend since the 1960s, known for craftsmanship and race heritage.',
      tags: ['Road', 'Racing', 'Prestige'],
      gallery: ['/colnago_1.jpg', '/colnago_2.jpg', '/colnago_3.jpg'],
      website: 'https://colnago.com/'
    },
    { 
      name: 'Cipollini', 
      logo: '/cipollini_2.jpg',
      description: 'Aggressive Italian racing bikes built for riders who want speed and attitude in equal measure.',
      tags: ['Road', 'Racing'],
      gallery: ['/cipollini_2.jpg', '/cipollini_1.webp', '/cipollini_3.webp'],
      website: 'https://cipollinibike.com/'
    },
    { 
      name: 'Enve', 
      logo: '/enve_1.jpg',
      description: 'American engineering combining race-ready performance with durability for long, demanding days in the saddle.',
      tags: ['Road', 'Gravel', 'Endurance'],
      gallery: ['/enve_1.jpg', '/enve_2.jpg', '/enve_3.jpg'],
      website: 'https://enve.com/'
    },
    { 
      name: 'Argon18', 
      logo: '/argon_1.jpg',
      description: 'Triathlon and time trial specialists engineered for aerodynamics, adjustability, and race-oriented geometry.',
      tags: ['Tri', 'Time Trial', 'Racing'],
      gallery: ['/argon_1.jpg', '/argon_2.jpg', '/argon_3.jpg'],
      website: 'https://argon18.com/'
    },
    { 
      name: 'Officine Mattio', 
      logo: '/mattio_1.webp',
      description: 'Small Italian workshop producing hand-built frames in limited runs with custom geometry and meticulous craftsmanship.',
      tags: ['Custom', 'Road', 'Gravel'],
      gallery: ['/mattio_1.webp', '/mattio_2.webp', '/mattio_3.webp'],
      website: 'https://officinemattio.com/'
    },
    { 
      name: 'Santa Cruz', 
      logo: '/santa_cruz_1.webp',
      description: 'Durable, well-engineered gravel and mountain bikes focused on suspension design and real-world performance.',
      tags: ['Gravel', 'Mountain', 'Adventure'],
      gallery: ['/santa_cruz_1.webp', '/santa_cruz_3.webp', '/santa_cruz_2.jpg'],
      website: 'https://santacruzbicycles.com/'
    },
    { 
      name: 'Cervélo', 
      logo: '/cervelo_2.avif',
      description: 'Engineering-driven brand with emphasis on aerodynamics and data-backed design across multiple disciplines.',
      tags: ['Road', 'Tri', 'Gravel', 'Aero'],
      gallery: ['/cervelo_2.avif', '/cerevelo_1.jpg', '/cervelo_3.webp'],
      website: 'https://cervelo.com/'
    },
    { 
      name: 'Woom', 
      logo: '/woom_1.png',
      description: 'Austrian brand dedicated to making the best kids bikes in the world — lightweight, perfectly sized, and designed to make learning to ride feel natural and fun.',
      tags: ['Kids', 'Lightweight', 'Adventure'],
      gallery: ['/woom_1.png', '/woom_3.png', '/woom_2.jpg'],
      website: 'https://woom.com/'
    },
  ];

  const builds = [
    { id: 1, image: '/guru_build.webp' },
    { id: 2, image: '/argon_build.webp' },
    { id: 3, image: '/build.webp' },
    { id: 4, image: '/alchemy_build.webp' }
  ];

  const closeDialog = () => {
    setSelectedBrand(null);
    setSelectedImage(0);
  };

  const nextImage = () => {
    if (selectedBrand) {
      setSelectedImage((prev) => (prev + 1) % selectedBrand.gallery.length);
    }
  };

  const prevImage = () => {
    if (selectedBrand) {
      setSelectedImage((prev) => (prev - 1 + selectedBrand.gallery.length) % selectedBrand.gallery.length);
    }
  };

  return (
    <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 mx-auto">
      <div className={`text-center mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-[-0.02em]">BIKES</h1>
        <div className="h-1.25 w-3/5 mx-auto mt-6 bg-linear-to-r from-transparent via-red-600 to-transparent animate-[glow_3s_ease-in-out_infinite]"></div>
      </div>

      <div className={`px-6 py-8 mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
        <div className="grid gap-6 lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
        {brands.slice(0, -1).map((brand, index) => (
          <div 
            key={index}
            className="group flex flex-col items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            onClick={() => setSelectedBrand(brand)} 
          >
            <div className="w-full h-32 flex items-center justify-center overflow-hidden relative bg-white dark:bg-gray-700 rounded-lg transition">
              <Image src={brand.logo} alt={brand.name} className="rounded-lg object-contain p-2" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
            </div>
            <h3 className="text-base font-semibold text-center text-gray-900 dark:text-white">{brand.name}</h3>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <div 
          className="group flex flex-col items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 w-full max-w-[calc(20%-12px)]"
          onClick={() => setSelectedBrand(brands[brands.length - 1])} 
        >
          <div className="w-full h-32 flex items-center justify-center overflow-hidden relative bg-white dark:bg-gray-700 rounded-lg transition">
            <Image src={brands[brands.length - 1].logo} alt={brands[brands.length - 1].name} className="rounded-lg object-contain p-2" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
          </div>
          <h3 className="text-base font-semibold text-center text-gray-900 dark:text-white">{brands[brands.length - 1].name}</h3>
        </div>
      </div>
      </div>

      <div className="px-6 py-12 mx-auto border-t border-gray-200 dark:border-gray-700">
        <h2 ref={customBuildRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-10 text-center relative inline-block w-full">What's a custom build?
          <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${customBuildLineVisible ? 'w-35' : 'w-0'}`}></span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Wrench className="text-red-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Built by Hand</h3>
            <p className="text-gray-600 dark:text-gray-400">We assemble bikes from the ground up. Every component gets chosen for how it works with everything and by taking weight, balance, and feel into consideration.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Users className="text-red-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Built for You</h3>
            <p className="text-gray-600 dark:text-gray-400">You tell us what you want. Your preferred size, your geometry, your components, your look. We build exactly what you need.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Zap className="text-red-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Tuned to Your Riding</h3>
            <p className="text-gray-600 dark:text-gray-400">A stock bike off the shelf is a compromise. Your custom build isn't. We tune everything so it fits right and feels good for what you actually do.</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-10 mx-auto border-t border-gray-200 dark:border-gray-700">
        <h2 ref={latestBuildsRef} className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white mb-12 text-center relative inline-block w-full">Our latest builds
          <span className={`absolute bottom-[-9] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${latestBuildsLineVisible ? 'w-35' : 'w-0'}`}></span>
        </h2>
        
        <div className="max-w-2xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg bg-gray-100 dark:bg-gray-800 w-full h-100">
            <Image 
              src={builds[currentBuildIndex].image} 
              alt={`Build ${currentBuildIndex + 1}`} 
              fill
              className="object-cover transition-opacity duration-500"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            
            <button 
              onClick={() => setCurrentBuildIndex((prev) => (prev - 1 + builds.length) % builds.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-gray-700/90 rounded-full flex items-center justify-center shadow hover:bg-white dark:hover:bg-gray-600 transition-all hover:scale-110 z-10"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              onClick={() => setCurrentBuildIndex((prev) => (prev + 1) % builds.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-gray-700/90 rounded-full flex items-center justify-center shadow hover:bg-white dark:hover:bg-gray-600 transition-all hover:scale-110 z-10"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="flex justify-center gap-3 mt-6">
            {builds.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBuildIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === currentBuildIndex 
                    ? 'bg-red-600 w-8 h-3 rounded-md' 
                    : 'bg-gray-300 dark:bg-gray-600 w-3 h-3 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedBrand && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={closeDialog}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 md:p-12 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 shadow flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition" onClick={closeDialog}>
              <X size={20} />
            </button>

            <div className="flex flex-col gap-8">
              <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{selectedBrand.name}</h2>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedBrand.tags.map((tag, idx) => (
                    <span key={idx} className="inline-block px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 text-sm font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  {selectedBrand.gallery.length > 1 && (
                    <button className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 w-10 h-10 rounded-full flex items-center justify-center shadow hover:bg-white transition z-10" onClick={prevImage}>
                      <ChevronLeft size={20} />
                    </button>
                  )}

                  <Image src={selectedBrand.gallery[selectedImage]} alt={`${selectedBrand.name} ${selectedImage + 1}`} className="object-contain" fill sizes="(max-width: 768px) 90vw, 600px" />

                  {selectedBrand.gallery.length > 1 && (
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 w-10 h-10 rounded-full flex items-center justify-center shadow hover:bg-white transition z-10" onClick={nextImage}>
                      <ChevronRight size={20} />
                    </button>
                  )}
                </div>
                {selectedBrand.gallery.length > 1 && (
                  <div className="flex justify-center gap-2">
                    {selectedBrand.gallery.map((_, idx: number) => (
                      <button key={idx} onClick={() => setSelectedImage(idx)} className={`w-2.5 h-2.5 rounded-full transition-all ${selectedImage === idx ? 'bg-red-600 w-8' : 'bg-gray-300 hover:bg-gray-400'}`}></button>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400">{selectedBrand.description}</p>
              </div>

              <div className="flex justify-center pt-4">
                <a 
                  href={selectedBrand.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  <ExternalLink size={18} />
                  Visit Website
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bikes;