// "use client";

// import { DraggableCardContainer, DraggableCardBody } from "./ui/draggable-card";
// import { AnimatedTestimonials } from "./Animated-Testimonials";
// import { useEffect, useState } from "react";

// // Dummy tweets
// const tweets = [
//   { id: 1, name: "Alice Johnson", handle: "@aliceweb3", avatar: "https://i.pravatar.cc/100?img=1", text: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!", time: "2h ago", url: "https://twitter.com", retweets: 12, likes: 45 },
//   { id: 2, name: "Bob Carter", handle: "@bobcrypto", avatar: "https://i.pravatar.cc/100?img=2", text: "Just hired my first Agent through this platform. Super smooth process, big fan 👏", time: "5h ago", url: "https://twitter.com", retweets: 7, likes: 22 },
//   { id: 3, name: "Clara Smith", handle: "@clarasmith", avatar: "https://i.pravatar.cc/100?img=3", text: "Agents Clan is redefining Web3 networking 🔗 A must for any project!", time: "1d ago", url: "https://twitter.com", retweets: 15, likes: 61 },
//   { id: 4, name: "David Kim", handle: "@davidk", avatar: "https://i.pravatar.cc/100?img=4", text: "Finally a platform where projects can discover Agents and collaborate in a structured way.", time: "1d ago", url: "https://twitter.com", retweets: 20, likes: 88 },
//   { id: 5, name: "Emma Wilson", handle: "@emmawilson", avatar: "https://i.pravatar.cc/100?img=5", text: "Loving the vibe here 🌿 The community is super welcoming.", time: "2d ago", url: "https://twitter.com", retweets: 6, likes: 19 },
//   { id: 6, name: "Frank Lee", handle: "@franklee", avatar: "https://i.pravatar.cc/100?img=6", text: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥", time: "3d ago", url: "https://twitter.com", retweets: 11, likes: 39 },
//   { id: 7, name: "Grace Hopper", handle: "@gracehopper", avatar: "https://i.pravatar.cc/100?img=7", text: "Built my first campaign here and already seeing engagement go up 📈", time: "3d ago", url: "https://twitter.com", retweets: 18, likes: 73 },
// ];

// // Testimonials data for mobile view
// const testimonials = [
//   {
//     quote: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!",
//     name: "Alice Johnson",
//     designation: "@aliceweb3",
//     src: "https://i.pravatar.cc/500?img=1",
//   },
//   {
//     quote: "Just hired my first Agent through this platform. Super smooth process, big fan 👏",
//     name: "Bob Carter",
//     designation: "@bobcrypto",
//     src: "https://i.pravatar.cc/500?img=2",
//   },
//   {
//     quote: "Agents Clan is redefining Web3 networking 🔗 A must for any project!",
//     name: "Clara Smith",
//     designation: "@clarasmith",
//     src: "https://i.pravatar.cc/500?img=3",
//   },
//   {
//     quote: "Finally a platform where projects can discover Agents and collaborate in a structured way.",
//     name: "David Kim",
//     designation: "@davidk",
//     src: "https://i.pravatar.cc/500?img=4",
//   },
//   {
//     quote: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥",
//     name: "Frank Lee",
//     designation: "@franklee",
//     src: "https://i.pravatar.cc/500?img=6",
//   },
// ];

// // Count-up hook
// const useCountUp = (target, duration = 1200) => {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let startTime;
//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       setCount(Math.floor(progress * target));
//       if (progress < 1) requestAnimationFrame(step);
//     };
//     requestAnimationFrame(step);
//   }, [target, duration]);
//   return count;
// };

// // Card offset styles
// const offsets = ["rotate-2 translate-y-1", "-rotate-2 -translate-y-1", "rotate-1 translate-x-2", "-rotate-1 -translate-x-2", "rotate-3 translate-y-2", "-rotate-3 -translate-y-2"];

// export default function Community() {
//   return (
//     <section className="relative w-full bg-gradient-to-b from-black to-green-950 py-16 px-4 md:px-12 lg:px-24 overflow-hidden">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block">
//           What Our Community Says
//           <span className="absolute left-0 -bottom-2 w-full h-1 bg-green-500 rounded-full opacity-50"></span>
//         </h2>
//         <p className="mt-2 text-green-200 text-base md:text-lg">Real words from Agents Clan members</p>
//       </div>

//       {/* Mobile View - AnimatedTestimonials */}
//       <div className="block md:hidden">
//         <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
//       </div>

//       {/* Desktop View - DraggableCards */}
//       <div className="hidden md:block">
//         <DraggableCardContainer className="relative w-full overflow-visible">
//           <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-10">
//             {tweets.map((t, i) => {
//               const retweetCount = useCountUp(t.retweets);
//               const likeCount = useCountUp(t.likes);
//               return (
//                 <DraggableCardBody
//                   key={t.id}
//                   className={`${offsets[i % offsets.length]} w-72 md:w-80 p-2 bg-transparent rounded-3xl shadow-2xl`}
//                 >
//                   <div
//                     role="link"
//                     tabIndex={0}
//                     onClick={() => window.open(t.url, "_blank")}
//                     onKeyDown={(e) => { if (e.key === "Enter") window.open(t.url, "_blank"); }}
//                     className="flex h-full w-full flex-col rounded-3xl bg-gradient-to-b from-green-900 to-green-800 p-5 shadow-lg cursor-pointer select-none transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
//                   >
//                     {/* Header */}
//                     <div className="flex items-start justify-between">
//                       <div className="flex items-center gap-3">
//                         <img src={t.avatar} alt={`${t.name} avatar`} className="h-10 w-10 rounded-full object-cover bg-gray-700" />
//                         <div>
//                           <p className="text-sm font-semibold text-white">{t.name}</p>
//                           <p className="text-sm text-green-300">{t.handle}</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Tweet Text */}
//                     <p className="mt-3 text-sm text-green-50 leading-relaxed break-words">{t.text}</p>

//                     {/* Footer */}
//                     <div className="mt-auto pt-4 flex items-center justify-between text-green-200 text-xs">
//                       <span>{t.time}</span>
//                       <div className="flex items-center gap-4">
//                         <span className="flex items-center gap-1 text-green-400">
//                           <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/></svg>
//                           {retweetCount}
//                         </span>
//                         <span className="flex items-center gap-1 text-red-400">
//                           <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
//                           {likeCount}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </DraggableCardBody>
//               );
//             })}
//           </div>
//         </DraggableCardContainer>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { DraggableCardContainer, DraggableCardBody } from "./ui/draggable-card";
// import { AnimatedTestimonials } from "./Animated-Testimonials";
// import { useEffect, useState } from "react";

// // Dummy tweets
// const tweets = [
//   { id: 1, name: "Alice Johnson", handle: "@aliceweb3", avatar: "https://i.pravatar.cc/100?img=1", text: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!", time: "2h ago", url: "https://twitter.com", retweets: 12, likes: 45 },
//   { id: 2, name: "Bob Carter", handle: "@bobcrypto", avatar: "https://i.pravatar.cc/100?img=2", text: "Just hired my first Agent through this platform. Super smooth process, big fan 👏", time: "5h ago", url: "https://twitter.com", retweets: 7, likes: 22 },
//   { id: 3, name: "Clara Smith", handle: "@clarasmith", avatar: "https://i.pravatar.cc/100?img=3", text: "Agents Clan is redefining Web3 networking 🔗 A must for any project!", time: "1d ago", url: "https://twitter.com", retweets: 15, likes: 61 },
//   { id: 4, name: "David Kim", handle: "@davidk", avatar: "https://i.pravatar.cc/100?img=4", text: "Finally a platform where projects can discover Agents and collaborate in a structured way.", time: "1d ago", url: "https://twitter.com", retweets: 20, likes: 88 },
//   { id: 5, name: "Emma Wilson", handle: "@emmawilson", avatar: "https://i.pravatar.cc/100?img=5", text: "Loving the vibe here 🌿 The community is super welcoming.", time: "2d ago", url: "https://twitter.com", retweets: 6, likes: 19 },
//   { id: 6, name: "Frank Lee", handle: "@franklee", avatar: "https://i.pravatar.cc/100?img=6", text: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥", time: "3d ago", url: "https://twitter.com", retweets: 11, likes: 39 },
//   { id: 7, name: "Grace Hopper", handle: "@gracehopper", avatar: "https://i.pravatar.cc/100?img=7", text: "Built my first campaign here and already seeing engagement go up 📈", time: "3d ago", url: "https://twitter.com", retweets: 18, likes: 73 },
// ];

// // Testimonials data for mobile view with tweet card styling
// const testimonials = [
//   {
//     quote: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!",
//     name: "Alice Johnson",
//     designation: "@aliceweb3",
//     src: "https://i.pravatar.cc/500?img=1",
//     time: "2h ago",
//     retweets: 12,
//     likes: 45,
//     url: "https://twitter.com"
//   },
//   {
//     quote: "Just hired my first Agent through this platform. Super smooth process, big fan 👏",
//     name: "Bob Carter",
//     designation: "@bobcrypto",
//     src: "https://i.pravatar.cc/500?img=2",
//     time: "5h ago",
//     retweets: 7,
//     likes: 22,
//     url: "https://twitter.com"
//   },
//   {
//     quote: "Agents Clan is redefining Web3 networking 🔗 A must for any project!",
//     name: "Clara Smith",
//     designation: "@clarasmith",
//     src: "https://i.pravatar.cc/500?img=3",
//     time: "1d ago",
//     retweets: 15,
//     likes: 61,
//     url: "https://twitter.com"
//   },
//   {
//     quote: "Finally a platform where projects can discover Agents and collaborate in a structured way.",
//     name: "David Kim",
//     designation: "@davidk",
//     src: "https://i.pravatar.cc/500?img=4",
//     time: "1d ago",
//     retweets: 20,
//     likes: 88,
//     url: "https://twitter.com"
//   },
//   {
//     quote: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥",
//     name: "Frank Lee",
//     designation: "@franklee",
//     src: "https://i.pravatar.cc/500?img=6",
//     time: "3d ago",
//     retweets: 11,
//     likes: 39,
//     url: "https://twitter.com"
//   },
// ];

// // Count-up hook
// const useCountUp = (target, duration = 1200) => {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let startTime;
//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       setCount(Math.floor(progress * target));
//       if (progress < 1) requestAnimationFrame(step);
//     };
//     requestAnimationFrame(step);
//   }, [target, duration]);
//   return count;
// };

// // Card offset styles
// const offsets = ["rotate-2 translate-y-1", "-rotate-2 -translate-y-1", "rotate-1 translate-x-2", "-rotate-1 -translate-x-2", "rotate-3 translate-y-2", "-rotate-3 -translate-y-2"];

// // Custom Testimonials wrapper for tweet card styling
// const TweetStyleTestimonials = ({ testimonials }) => {
//   const [active, setActive] = useState(0);

//   const handleNext = () => {
//     setActive((prev) => (prev + 1) % testimonials.length);
//   };

//   const handlePrev = () => {
//     setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   useEffect(() => {
//     const interval = setInterval(handleNext, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const current = testimonials[active];
//   const retweetCount = useCountUp(current.retweets);
//   const likeCount = useCountUp(current.likes);

//   return (
//     <div className="max-w-md mx-auto px-4 py-8">
//       <div className="bg-gradient-to-b from-green-900 to-green-800 rounded-3xl p-6 shadow-2xl">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="flex items-center gap-3">
//             <img src={current.src} alt={current.name} className="h-12 w-12 rounded-full object-cover bg-gray-700" />
//             <div>
//               <p className="text-base font-semibold text-white">{current.name}</p>
//               <p className="text-sm text-green-300">{current.designation}</p>
//             </div>
//           </div>
//           <button
//             onClick={() => window.open(current.url, "_blank")}
//             className="bg-black hover:bg-gray-900 p-2 rounded-full transition-colors"
//           >
//             <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
//             </svg>
//           </button>
//         </div>

//         {/* Tweet Text */}
//         <p className="text-base text-green-50 leading-relaxed mb-4">{current.quote}</p>

//         {/* Footer */}
//         <div className="flex items-center justify-between pt-3 border-t border-green-700/50">
//           <span className="text-green-200 text-sm">{current.time}</span>
//           <div className="flex items-center gap-6">
//             <span className="flex items-center gap-2 text-green-400">
//               <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/>
//               </svg>
//               {retweetCount}
//             </span>
//             <span className="flex items-center gap-2 text-red-400">
//               <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
//               </svg>
//               {likeCount}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="flex justify-center gap-4 mt-6">
//         <button
//           onClick={handlePrev}
//           className="flex h-10 w-10 items-center justify-center rounded-full bg-green-800 hover:bg-green-700 transition-colors"
//         >
//           <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//           </svg>
//         </button>
//         <button
//           onClick={handleNext}
//           className="flex h-10 w-10 items-center justify-center rounded-full bg-green-800 hover:bg-green-700 transition-colors"
//         >
//           <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default function Community() {
//   return (
//     <section className="relative w-full bg-gradient-to-b from-black to-green-950 py-16 px-4 md:px-12 lg:px-24 overflow-hidden font-['Space_Grotesk']">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-white">
//           What Our Community Says
//         </h2>
//         <p className="mt-2 text-green-200 text-base md:text-lg">Real words from Agents Clan members</p>
//       </div>

//       {/* Mobile View - Tweet Style Testimonials */}
//       <div className="block md:hidden">
//         <TweetStyleTestimonials testimonials={testimonials} />
//       </div>

//       {/* Desktop View - DraggableCards */}
//       <div className="hidden md:block">
//         <DraggableCardContainer className="relative w-full overflow-visible">
//           <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-10">
//             {tweets.map((t, i) => {
//               const retweetCount = useCountUp(t.retweets);
//               const likeCount = useCountUp(t.likes);
//               return (
//                 <DraggableCardBody
//                   key={t.id}
//                   className={`${offsets[i % offsets.length]} w-72 md:w-80 p-2 bg-transparent rounded-3xl shadow-2xl`}
//                 >
//                   <div className="flex h-full w-full flex-col rounded-3xl bg-gradient-to-b from-green-900 to-green-800 p-5 shadow-lg select-none transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
//                     {/* Header */}
//                     <div className="flex items-start justify-between">
//                       <div className="flex items-center gap-3">
//                         <img src={t.avatar} alt={`${t.name} avatar`} className="h-10 w-10 rounded-full object-cover bg-gray-700" />
//                         <div>
//                           <p className="text-sm font-semibold text-white">{t.name}</p>
//                           <p className="text-sm text-green-300">{t.handle}</p>
//                         </div>
//                       </div>
//                       <button
//                         onClick={() => window.open(t.url, "_blank")}
//                         className="bg-black hover:bg-gray-900 p-2 rounded-full transition-colors"
//                       >
//                         <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
//                           <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
//                         </svg>
//                       </button>
//                     </div>

//                     {/* Tweet Text */}
//                     <p className="mt-3 text-sm text-green-50 leading-relaxed break-words">{t.text}</p>

//                     {/* Footer */}
//                     <div className="mt-auto pt-4 flex items-center justify-between text-green-200 text-xs">
//                       <span>{t.time}</span>
//                       <div className="flex items-center gap-4">
//                         <span className="flex items-center gap-1 text-green-400">
//                           <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
//                             <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/>
//                           </svg>
//                           {retweetCount}
//                         </span>
//                         <span className="flex items-center gap-1 text-red-400">
//                           <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
//                             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
//                           </svg>
//                           {likeCount}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </DraggableCardBody>
//               );
//             })}
//           </div>
//         </DraggableCardContainer>
//       </div>
//     </section>
//   );
// }

"use client";

import { DraggableCardContainer, DraggableCardBody } from "./ui/draggable-card";
import { AnimatedTestimonials } from "./Animated-Testimonials";
import { useEffect, useState } from "react";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";

// Dummy tweets
const tweets = [
  { id: 1, name: "Alice Johnson", handle: "@aliceweb3", avatar: "https://i.pravatar.cc/100?img=1", text: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!", time: "2h ago", url: "https://twitter.com", retweets: 12, likes: 45 },
  { id: 2, name: "Bob Carter", handle: "@bobcrypto", avatar: "https://i.pravatar.cc/100?img=2", text: "Just hired my first Agent through this platform. Super smooth process, big fan 👏", time: "5h ago", url: "https://twitter.com", retweets: 7, likes: 22 },
  { id: 3, name: "Clara Smith", handle: "@clarasmith", avatar: "https://i.pravatar.cc/100?img=3", text: "Agents Clan is redefining Web3 networking 🔗 A must for any project!", time: "1d ago", url: "https://twitter.com", retweets: 15, likes: 61 },
  { id: 4, name: "David Kim", handle: "@davidk", avatar: "https://i.pravatar.cc/100?img=4", text: "Finally a platform where projects can discover Agents and collaborate in a structured way.", time: "1d ago", url: "https://twitter.com", retweets: 20, likes: 88 },
  { id: 5, name: "Emma Wilson", handle: "@emmawilson", avatar: "https://i.pravatar.cc/100?img=5", text: "Loving the vibe here 🌿 The community is super welcoming.", time: "2d ago", url: "https://twitter.com", retweets: 6, likes: 19 },
  { id: 6, name: "Frank Lee", handle: "@franklee", avatar: "https://i.pravatar.cc/100?img=6", text: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥", time: "3d ago", url: "https://twitter.com", retweets: 11, likes: 39 },
  { id: 7, name: "Grace Hopper", handle: "@gracehopper", avatar: "https://i.pravatar.cc/100?img=7", text: "Built my first campaign here and already seeing engagement go up 📈", time: "3d ago", url: "https://twitter.com", retweets: 18, likes: 73 },
];

// Testimonials data for mobile view
const testimonials = [
  {
    quote: "Excited to be part of the Agents Clan community 🚀 Connecting with builders has never been this easy!",
    name: "Alice Johnson",
    designation: "@aliceweb3",
    src: "https://i.pravatar.cc/500?img=1",
    time: "2h ago",
    retweets: 12,
    likes: 45,
    url: "https://twitter.com"
  },
  {
    quote: "Just hired my first Agent through this platform. Super smooth process, big fan 👏",
    name: "Bob Carter",
    designation: "@bobcrypto",
    src: "https://i.pravatar.cc/500?img=2",
    time: "5h ago",
    retweets: 7,
    likes: 22,
    url: "https://twitter.com"
  },
  {
    quote: "Agents Clan is redefining Web3 networking 🔗 A must for any project!",
    name: "Clara Smith",
    designation: "@clarasmith",
    src: "https://i.pravatar.cc/500?img=3",
    time: "1d ago",
    retweets: 15,
    likes: 61,
    url: "https://twitter.com"
  },
  {
    quote: "Finally a platform where projects can discover Agents and collaborate in a structured way.",
    name: "David Kim",
    designation: "@davidk",
    src: "https://i.pravatar.cc/500?img=4",
    time: "1d ago",
    retweets: 20,
    likes: 88,
    url: "https://twitter.com"
  },
  {
    quote: "This is the future of ambassador programs. Agents Clan is 🔥🔥🔥",
    name: "Frank Lee",
    designation: "@franklee",
    src: "https://i.pravatar.cc/500?img=6",
    time: "3d ago",
    retweets: 11,
    likes: 39,
    url: "https://twitter.com"
  },
];

// Count-up hook
const useCountUp = (target, duration = 1200) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return count;
};

// Card offset styles
const offsets = ["rotate-2 translate-y-1", "-rotate-2 -translate-y-1", "rotate-1 translate-x-2", "-rotate-1 -translate-x-2", "rotate-3 translate-y-2", "-rotate-3 -translate-y-2"];

// Custom Testimonials for mobile with tweet card styling
const MobileTestimonials = ({ testimonials }) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index) => {
    return index === active;
  };

  useEffect(() => {
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, []);

  const randomRotateY = () => {
    return Math.floor(Math.random() * 21) - 10;
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-20 font-sans antialiased">
      <div className="relative grid grid-cols-1 gap-20">
        <div>
          <div className="relative h-80 w-full">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: randomRotateY(),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : randomRotateY(),
                    zIndex: isActive(index)
                      ? 40
                      : testimonials.length + 2 - index,
                    y: isActive(index) ? [0, -80, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: randomRotateY(),
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom">
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    width={500}
                    height={500}
                    draggable={false}
                    className="h-full w-full rounded-3xl object-cover object-center" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex flex-col justify-between py-4">
          <motion.div
            key={active}
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -20,
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}>
            {/* Tweet Card Styling */}
            <div className="bg-gradient-to-b from-green-900 to-green-800 rounded-2xl p-5 shadow-xl">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonials[active].src} 
                    alt={testimonials[active].name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      {testimonials[active].name}
                    </h3>
                    <p className="text-xs text-green-300">
                      {testimonials[active].designation}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => window.open(testimonials[active].url, "_blank")}
                  className="bg-black hover:bg-gray-900 p-2 rounded-full transition-colors flex-shrink-0"
                >
                  <svg className="h-3.5 w-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </button>
              </div>
              
              <motion.p className="text-sm text-green-50 leading-relaxed mb-3">
                {testimonials[active].quote.split(" ").map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{
                      filter: "blur(10px)",
                      opacity: 0,
                      y: 5,
                    }}
                    animate={{
                      filter: "blur(0px)",
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.2,
                      ease: "easeInOut",
                      delay: 0.02 * index,
                    }}
                    className="inline-block">
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>

              <div className="flex items-center justify-between pt-3 border-t border-green-700/50 text-xs">
                <span className="text-green-200">{testimonials[active].time}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-green-400">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/>
                    </svg>
                    {testimonials[active].retweets}
                  </span>
                  <span className="flex items-center gap-1 text-red-400">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    {testimonials[active].likes}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
          <div className="flex gap-4 pt-12">
            <button
              onClick={handlePrev}
              className="group/button flex h-7 w-7 items-center justify-center rounded-full bg-green-800 hover:bg-green-700">
              <IconArrowLeft
                className="h-5 w-5 text-white transition-transform duration-300 group-hover/button:rotate-12" />
            </button>
            <button
              onClick={handleNext}
              className="group/button flex h-7 w-7 items-center justify-center rounded-full bg-green-800 hover:bg-green-700">
              <IconArrowRight
                className="h-5 w-5 text-white transition-transform duration-300 group-hover/button:-rotate-12" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Community() {
  return (
    <section className="relative w-full bg-gradient-to-b from-black to-green-950 py-16 px-4 md:px-12 lg:px-24 overflow-hidden font-['Inter']">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          What Our Community Says
        </h2>
        <p className="mt-2 text-green-200 text-base md:text-lg">Real words from Agents Clan members</p>
      </div>

      {/* Mobile View - Custom Testimonials */}
      <div className="block md:hidden">
        <MobileTestimonials testimonials={testimonials} />
      </div>

      {/* Desktop View - DraggableCards */}
      <div className="hidden md:block">
        <DraggableCardContainer className="relative w-full overflow-visible">
          <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-10">
            {tweets.map((t, i) => {
              const retweetCount = useCountUp(t.retweets);
              const likeCount = useCountUp(t.likes);
              return (
                <DraggableCardBody
                  key={t.id}
                  className={`${offsets[i % offsets.length]} w-72 md:w-80 p-2 bg-transparent rounded-3xl shadow-2xl`}
                >
                  <div className="flex h-full w-full flex-col rounded-3xl bg-gradient-to-b from-green-900 to-green-800 p-5 shadow-lg select-none transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={t.avatar} alt={`${t.name} avatar`} className="h-10 w-10 rounded-full object-cover bg-gray-700" />
                        <div>
                          <p className="text-sm font-semibold text-white">{t.name}</p>
                          <p className="text-sm text-green-300">{t.handle}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => window.open(t.url, "_blank")}
                        className="bg-black hover:bg-gray-900 p-2 rounded-full transition-colors flex-shrink-0"
                      >
                        <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </button>
                    </div>

                    {/* Tweet Text */}
                    <p className="mt-3 text-sm text-green-50 leading-relaxed break-words">{t.text}</p>

                    {/* Footer */}
                    <div className="mt-auto pt-4 flex items-center justify-between text-green-200 text-xs">
                      <span>{t.time}</span>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 text-green-400">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/>
                          </svg>
                          {retweetCount}
                        </span>
                        <span className="flex items-center gap-1 text-red-400">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                          </svg>
                          {likeCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </DraggableCardBody>
              );
            })}
          </div>
        </DraggableCardContainer>
      </div>
    </section>
  );
}