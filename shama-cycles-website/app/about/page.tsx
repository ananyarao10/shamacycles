'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Zap, Calendar, Users } from 'lucide-react';

const reviews = [
  { name: "Eric B", avatarLetter: "E", rating: 5, text: `Stopped in before a trip and needed a bike box — they gave me one right away, no fuss, no charge. Super helpful and kind. On top of that, the shop itself is great: excellent layout, quality gear, and a team that clearly cares. Wish more places were like this.`},
  { name: "Haley R", avatarLetter: "H", rating: 5, text: "Came in for a new bike fitting and left with much more - great advice and helpful tips. Very knowledgeable and passionate about helping (newer) cyclists like me." },
  { name: "María B", avatarLetter: "M", rating: 5, text: "Philip fit me on my Cervelho P3x last year for my Ironman. His professionalism and understanding of the bike fit is amazing! He's made me more aerodynamic, while keeping me comfortable for long distance racing. He's the only mechanic that takes care of my bike." },
  { name: "Tristan Q", avatarLetter: "T", rating: 5, text: "They specialize in race/specialty bikes. However, they really came to my rescue by making a custom crankset for my bike and now it's as good as new. I definitely recommend if your bike is in need of repair. Mark was a big help!" },
  { name: "Marcelo R", avatarLetter: "M", rating: 5, text: "Great experience. Both Mark and Phillip are extremely knowledgeable. They helped me set up my bike. These guys are pro, the bikes they maintain are all professional level bikes. Great shop, highly recommend." },
  { name: "Ryan W", avatarLetter: "R", rating: 5, text: "Amazing team and unrivaled shop! Philip, Mark and team do it all — new builds, repairs, fitting sessions and much more. I've done two bike fits, service and several component upgrades based on advice and guidance from the team here." },
];

const openMoreReviews = () => {
  window.open('https://www.google.com/search?q=shama+cycles#lrd=0x8640c6c0b5b27d1f:0x984c9e7d965e1658,1,,,,', '_blank');
}

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [philipLineVisible, setPhilipLineVisible] = useState(false);
  const [reviewsLineVisible, setReviewsLineVisible] = useState(false);
  const [shopLineVisible, setShopLineVisible] = useState(false);

  const philipRef = useRef<HTMLHeadingElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 0);
    setTimeout(() => setSectionVisible(true), 300);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === philipRef.current) {
              setPhilipLineVisible(true);
            } else if (entry.target === reviewsRef.current) {
              setReviewsLineVisible(true);
            } else if (entry.target === shopRef.current) {
              setShopLineVisible(true);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (philipRef.current) observer.observe(philipRef.current);
    if (reviewsRef.current) observer.observe(reviewsRef.current);
    if (shopRef.current) observer.observe(shopRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden px-6 py-12">
      <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-[-0.02em] mb-8">ABOUT</h1>
        <div className="h-1.25 w-3/5 mx-auto mb-10 bg-linear-to-r from-transparent via-red-600 to-transparent animate-[glow_3s_ease-in-out_infinite]"></div>
      </div>

      <section className={`flex flex-col md:flex-row gap-6 md:gap-6 justify-between mb-10 max-w-full mx-auto p-6 md:p-10 rounded-xl shadow-[0_10px_40px_rgba(220,38,38,0.15)] bg-cover bg-center transition-all duration-1000 ${sectionVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`} style={{ backgroundImage: "url('/bike_abt.webp')" }}>
        <div className="flex-1 flex flex-col gap-4">
          <h3 className="text-white font-bold text-2xl relative pb-2">Our Philosophy
            <span className="absolute bottom-0 left-0 w-15 h-0.75 bg-white rounded"></span>
          </h3>
          <div className="flex flex-col gap-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:-translate-y-2 hover:shadow-lg transition-all">
              <div className="font-bold mb-2 text-gray-900 dark:text-white">A Unique Approach to Individual Needs</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">With new bike sales, upgrades, service, and fitting, we like to learn what each customer wants of their riding experience and then find the best way to provide that.</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:-translate-y-2 hover:shadow-lg transition-all">
              <div className="font-bold mb-2 text-gray-900 dark:text-white">Focused, Not Rushed</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">Whether new to the sport or a seasoned athlete, we strive to learn what your goals are and find the best way to help you achieve them. Or if you just happen to live nearby and need some quick help on your daily commuter, we are here for you.</div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center bg-linear-to-br from-red-600 to-red-800 rounded-xl p-10">
          <h3 className="text-white font-bold text-2xl relative pb-2">Our Mission
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-15 h-0.75 bg-white rounded"></span>
          </h3>
          <div className="bg-white dark:bg-gray-100 bg-opacity-95 rounded-xl p-8 text-gray-900 dark:text-gray-800 text-sm shadow-md mt-4">
            The typical buying experience of almost any industry is, what's in stock is what's best. That should not be how you buy a bike or service one. The fitting of a new bike is far more important than the industry leads on to. We believe in fit first and buy second. Not stocking all the bikes gives us the freedom to help get each customer what is best for them - not what is best for us to sell them. Even in servicing and upgrades, we consider everything for all we do for each client.
          </div>
          <div className="flex justify-center">
            <span className="text-white dark:text-gray-400 text-sm font-light tracking-wide mt-5">Established 2009 · Owner Operated</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <h3 className="text-white font-bold text-2xl relative pb-2">Our Process
            <span className="absolute bottom-0 left-0 w-15 h-0.75 bg-white rounded"></span>
          </h3>
          <div className="flex flex-col gap-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:-translate-y-2 hover:shadow-lg transition-all">
              <div className="font-bold mb-2 text-gray-900 dark:text-white">Listen & Understand</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">We start by looking at fit and precision to understand what works best for you, balancing technical requirements with your goals.</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:-translate-y-2 hover:shadow-lg transition-all">
              <div className="font-bold mb-2 text-gray-900 dark:text-white">Design & Build</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">We order and build the bike or frame based on your personalized fitting information we have.</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:-translate-y-2 hover:shadow-lg transition-all">
              <div className="font-bold mb-2 text-gray-900 dark:text-white">Refine & Fit</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">We finish by fitting the bike to you. Finally, you're out riding the bike that was built for you - not the masses.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 dark:border-gray-700 py-20">
        <div className="mx-auto">
          <div className="mb-12">
            <h2
              ref={philipRef}
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white relative inline-block"
            >
              Meet Philip Shama
              <span
                className={`absolute -bottom-1.5 left-0 h-0.75 bg-red-600 rounded-full transition-all duration-1000 ${
                  philipLineVisible ? 'w-20' : 'w-0'
                }`}
              />
            </h2>
          </div>

          <div className="mb-10 space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400">How it started</p>
            <div className="md:float-right md:ml-6 md:mb-2 relative w-full md:w-76 h-48 sm:h-52 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/philip_1.webp"
                alt="Philip Shama"
                className="object-cover"
                fill
              />
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I rode BMX bikes around as a kid as many of us did. Daredevil acts with friends with the occasional crash and knocking the wind out of myself. As a teenager I got a Schwinn World Tour road bike for my birthday. Riding longer and faster was fun but lonely as the only one of my friends with a road bike. After turning 16, not much need for a bike.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Mid-20s, some friends convinced me to do a sprint triathlon. I sucked at the swim, not a bad run, but{' '}
              <span className="font-semibold text-gray-900 dark:text-white">I loved the bike.</span>{' '}
              That began my obsession. I later found myself working at bike shops and loving helping people enjoy the sport. As I learned more about bike fitting and the difference it made in my own cycling and the people I worked with, fitting became my passion. I loved being able to play with geometries.
            </p>
            <div className="clear-both" />
          </div>

          <div className="mb-10 space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400">The shop</p>
            <div className="md:float-left md:mr-6 md:mb-2 relative w-full md:w-76 h-48 sm:h-52 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/philip_2.webp"
                alt=""
                className="object-cover"
                fill
              />
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Opening Shama Cycles as a fit-focused bike shop let me honor two values at once. First, I make appointments so your time is protected whether you're coming in for a fit, a new bike, or an upgrade. Second, as a new father when I opened, it let me guard my time with my daughter while working retail.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Now my daughter is in college and I have toddler twin boys who appreciate the schedule the shop affords me. Most people noticing the hours of 1pm to 4pm on Saturdays and closed Sundays. The joke being, you should be out riding Saturday morning...just like we are. We will see ya after lunch. 
            </p>
            <div className="clear-both" />
          </div>

          <div className="mb-10 space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400">Miles ridden, lessons learned</p>
            <div className="md:float-right md:ml-6 md:mb-2 relative w-full md:w-76 h-48 sm:h-52 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/philip_3.webp"
                alt=""
                className="object-cover"
                fill
              />
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Since starting the shop in 2009 I have raced everything from an Ironman in Texas to road crits as a Cat 2. Gravel locally and out in the mountains, some mountain biking, some track. A century under 4 hours with friends. The summit of Pike's Peak at 14,000 feet. I've even tangled with a vehicle on the road and, luckily, came back from that.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Cycling has caused me to suffer in many self-inflicted ways, though it's caused me to grow so much and given me so many amazing relationships. Those life lessons guide everything I do with my customers, and I share all I can to help them enjoy this sport as much as I do. When not working or riding, I am usually enjoying all the time I can with my children, family and friends. Life is good
            </p>
            <div className="clear-both" />
          </div>
        </div>
      </section>

      <section className="px-6 py-12 border-t border-gray-200 dark:border-gray-700 mx-auto">
        <div className="mb-12">
          <h2 ref={shopRef} className="text-2xl md:text-3xl font-bold text-center mb-4 relative inline-block w-full text-gray-900 dark:text-white">
            Where the ride begins
            <span className={`absolute -bottom-2.25 left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${shopLineVisible ? 'w-48' : 'w-0'}`}></span>
          </h2>
          <p className="text-center text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mt-6">Our shop is a gathering place for our community. Browse premium gear, find your next ride, and connect with fellow cyclists.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="group h-64 bg-gray-300 relative rounded-xl overflow-hidden mb-6 shadow-lg">
              <Image src="/community_2.jpeg" alt="Shop & Gear" className="object-cover" fill />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                <Zap size={20} className="text-red-400" />
                <span className="font-semibold">Premium Selection</span>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="group h-64 bg-gray-300 relative rounded-xl overflow-hidden mb-6 shadow-lg">
              <Image src="/community_1.jpeg" alt="Community Hub" className="object-cover" fill />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                <Calendar size={20} className="text-red-400" />
                <span className="font-semibold">Community Space</span>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="group h-64 bg-gray-300 relative rounded-xl overflow-hidden mb-6 shadow-lg transition-all">
              <Image src="/community_3.webp" alt="Apparel" className="object-cover" fill />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                <Users size={20} className="text-red-400" />
                <span className="font-semibold">Apparel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews ─────────────────────────────────────────────────── */}
      <section className="px-6 py-12 mx-auto border-t border-gray-200 dark:border-gray-700">
        <h2 ref={reviewsRef} className="text-2xl md:text-3xl font-bold text-center mb-12 mt-4 relative inline-block w-full text-gray-900 dark:text-white">
          What our customers are saying
          <span className={`absolute bottom-[-9px] left-1/2 transform -translate-x-1/2 h-1 bg-red-600 rounded transition-all duration-1000 ${reviewsLineVisible ? 'w-36' : 'w-0'}`}></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <article key={idx} className="bg-linear-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 shadow-md transition-transform hover:-translate-y-2 hover:shadow-lg relative overflow-hidden">
              <header className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-red-600 to-red-800 text-white font-bold flex items-center justify-center">{r.avatarLetter}</div>
                <div className="flex flex-col">
                  <div className="font-bold text-gray-900 dark:text-white">{r.name}</div>
                  <div className="text-red-600">{Array.from({ length: 5 }).map((_, i) => <span key={i}>{i < r.rating ? '★' : '☆'}</span>)}</div>
                </div>
              </header>
              <p className="text-gray-900 dark:text-gray-200 text-sm">{r.text}</p>
            </article>
          ))}
        </div>
        <div className="flex justify-end mt-6">
          <button onClick={openMoreReviews} className="px-6 py-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:shadow-lg font-semibold transition-all text-gray-900 dark:text-white">See more →</button>
        </div>
      </section>

      <style jsx global>{`
        @keyframes glow {
          0%,100% { opacity: 0.8; }
          50% { opacity: 1; box-shadow: 0 0 20px rgba(220,38,38,0.5); }
        }
        .animate-\\[glow_3s_ease-in-out_infinite\\] { animation: glow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default About;