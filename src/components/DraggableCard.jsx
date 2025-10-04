// import React from "react";
// import {
//   DraggableCardBody,
//   DraggableCardContainer,
// } from "./ui/draggable-card"


// export default function DraggableCard() {
//     const navigateToExternal = ({link}) => {
//         window.location.href = link;
//     };  
//   const items = [
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1732310216648-603c0255c000?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-10 left-[20%] rotate-[-5deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1697909623564-3dae17f6c20b?q=80&w=2667&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-40 left-[25%] rotate-[-7deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-5 left-[40%] rotate-[8deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=3648&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-32 left-[55%] rotate-[10deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-20 right-[35%] rotate-[2deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=3070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-24 left-[45%] rotate-[-7deg]",
//     },
//     {
//       link: "https://www.youtube.com/results?search_query=fraction+to+recurring+decimal",
//       image:
//         "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       className: "absolute top-8 left-[30%] rotate-[4deg]",
//     },
//   ];
//   return (
//     <DraggableCardContainer
//       className="relative flex min-h-screen w-full items-center justify-center overflow-clip">
//       <p
//         className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl font-black text-neutral-400 md:text-4xl dark:text-neutral-800">
//         Join our enthusiatic community. Agents Clan
//       </p>
//       {items.map((item) => (
//         <DraggableCardBody className={item.className}>
//           <img
//             src={item.image}
//             alt={item.link}
//             className="pointer-events-none relative z-10 h-60 w-80 object-cover" />
//           <button
//             className="mt-4 cursor-pointer border-2 p-0.5 border-black text-center text-xl font-bold text-neutral-700 dark:text-neutral-300"
//             onClick={() => navigateToExternal({link: item.link})}
//             >
//             Read post
//           </button>
//         </DraggableCardBody>
//       ))}
//     </DraggableCardContainer>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { DraggableCardBody, DraggableCardContainer } from "./ui/draggable-card";

// /* X logo (subtle) */
// const XLogo = () => (
//   <svg
//     viewBox="0 0 24 24"
//     aria-hidden="true"
//     className="h-5 w-5 fill-black opacity-70"
//   >
//     <path d="M18.36 2.64h3.6l-7.86 9.01L24 21.36h-7.44l-5.4-6.57-6.3 6.57H0l8.4-9.24L.48 2.64h7.68l4.92 6.01 5.28-6.01z"></path>
//   </svg>
// );

// /* hook for count-up animation */
// const useCountUp = (target, duration = 1200) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     let startTime;

//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       const current = Math.floor(progress * target);
//       setCount(current);

//       if (progress < 1) requestAnimationFrame(step);
//     };

//     requestAnimationFrame(step);
//   }, [target, duration]);

//   return count;
// };

// /* engagement icon wrapper */
// const Icon = ({ children, label }) => (
//   <span className="flex items-center gap-1 text-xs text-slate-500 transition-opacity duration-700">
//     {children}
//     <span>{label}</span>
//   </span>
// );

// export default function DraggableCard() {
//   const tweets = [
//     {
//       id: 1,
//       name: "Community Guy",
//       handle: "@community_guy",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "Networking here has been amazing. Found so many like-minded builders!",
//       time: "1d",
//       url: "https://x.com/community_guy/status/1",
//       likes: 120,
//       retweets: 45,
//       views: 2300,
//     },
//     {
//       id: 2,
//       name: "Jane Doe",
//       handle: "@janedoe",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "Loving the Agents Clan community! 🚀 Excited to be part of this journey.",
//       time: "2h",
//       url: "https://x.com/janedoe/status/1",
//       likes: 85,
//       retweets: 20,
//       views: 1500,
//     },
//     {
//       id: 3,
//       name: "Web3 Dev",
//       handle: "@web3dev",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "The best place to discover new Web3 agents and ambassadors 💚",
//       time: "5h",
//       url: "https://x.com/web3dev/status/1",
//       likes: 200,
//       retweets: 60,
//       views: 5000,
//     },
//     {
//       id: 4,
//       name: "Crypto Enthusiast",
//       handle: "@cryptoenthusiast",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "Joining the Agents Clan community is a game-changer! 🚀",
//       time: "8h",
//       url: "https://x.com/cryptoenthusiast/status/1",
//       likes: 150,
//       retweets: 40,
//       views: 2500,
//     },
//     {
//       id: 5,
//       name: "Tech Geeks",
//       handle: "@techgeeks",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "Networking here has been amazing. Found so many like-minded builders!",
//       time: "1d",
//       url: "https://x.com/techgeeks/status/1",
//       likes: 120,
//       retweets: 45,
//       views: 2300,
//     },
//     {
//       id: 6,
//       name: "Crypto Enthusiast",
//       handle: "@cryptoenthusiast",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "Joining the Agents Clan community is a game-changer! 🚀",
//       time: "8h",
//       url: "https://x.com/cryptoenthusiast/status/1",
//       likes: 150,
//       retweets: 40,
//       views: 2500,
//     },
//     {
//       id: 7,
//       name: "Web3 Dev",
//       handle: "@web3dev",
//       avatar:
//         "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
//       text: "The best place to discover new Web3 agents and ambassadors 💚",
//       time: "5h",
//       url: "https://x.com/web3dev/status/1",
//       likes: 200,
//       retweets: 60,
//       views: 5000,
//     },
//   ];

//   const offsets = [
//     "-translate-y-6 -rotate-2",
//     "translate-y-2 rotate-1",
//     "-translate-y-1 rotate-3",
//   ];

//   return (
//     <section className="relative min-h-screen w-full flex flex-col items-center justify-start py-12 bg-gradient-to-br from-black via-[#013220] to-black overflow-hidden">
//       {/* Heading */}
//       <h2 className="z-50 relative mb-8 text-center text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-green-600">
//         What Our Community Says
//       </h2>

//       <DraggableCardContainer className="relative w-full overflow-visible px-12 md:px-24">
//         <div className="relative z-10 flex items-center justify-center gap-10 py-12">
//           {tweets.map((t, i) => {
//             const likeCount = useCountUp(t.likes);
//             const retweetCount = useCountUp(t.retweets);
//             const viewCount = useCountUp(t.views);

//             return (
//               <DraggableCardBody
//                 key={t.id}
//                 className={`${offsets[i % offsets.length]} p-2 bg-black/85 rounded-2xl shadow-2xl`}
//               >
//                 <div
//                   role="link"
//                   tabIndex={0}
//                   onClick={() => window.open(t.url, "_blank")}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter") window.open(t.url, "_blank");
//                   }}
//                   className="relative z-10 flex h-full w-full cursor-pointer select-none"
//                 >
//                   <div className="w-full h-full rounded-lg bg-white p-4 shadow-lg flex flex-col">
//                     {/* header */}
//                     <div className="flex items-start justify-between">
//                       <div className="flex items-center gap-3">
//                         <img
//                           src={t.avatar}
//                           alt={`${t.name} avatar`}
//                           className="h-10 w-10 rounded-full object-cover bg-gray-200"
//                         />
//                         <div>
//                           <div className="flex items-center gap-2">
//                             <span className="text-sm font-semibold text-slate-900">
//                               {t.name}
//                             </span>
//                             <span className="text-sm text-slate-500">
//                               {t.handle}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                       <XLogo />
//                     </div>

//                     {/* tweet text */}
//                     <p className="mt-3 text-sm text-slate-900 leading-relaxed break-words">
//                       {t.text}
//                     </p>

//                     {/* footer pinned at bottom */}
//                     <div className="mt-auto pt-4 flex items-center justify-between">
//                       <span className="text-xs text-slate-400">{t.time}</span>

//                       <div className="flex items-center gap-4">
//                         <Icon label={retweetCount}>
//                           {/* retweet */}
//                           <svg
//                             className="h-4 w-4 inline-block"
//                             viewBox="0 0 24 24"
//                             fill="currentColor"
//                           >
//                             <path d="M7 17v-6H3l7-8v6h4l-7 8zM17 7v6h4l-7 8v-6h-4l7-8z" />
//                           </svg>
//                         </Icon>
//                         <Icon label={viewCount}>
//                           {/* views (eye) */}
//                           <svg
//                             className="h-4 w-4 inline-block"
//                             viewBox="0 0 24 24"
//                             fill="currentColor"
//                           >
//                             <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12a5 5 0 110-10 5 5 0 010 10z" />
//                           </svg>
//                         </Icon>
//                         <Icon label={likeCount}>
//                           {/* like (heart) */}
//                           <svg
//                             className="h-4 w-4 inline-block"
//                             viewBox="0 0 24 24"
//                             fill="currentColor"
//                           >
//                             <path d="M12 21s-7-4.35-9-7.35C1.5 11 3 7 6 5.5 8 4.5 10 4.5 12 6c2-1.5 4-1.5 6-0.5 3 1.5 4.5 5.5 3 8.15C19 16.65 12 21 12 21z" />
//                           </svg>
//                         </Icon>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </DraggableCardBody>
//             );
//           })}
//         </div>
//       </DraggableCardContainer>
//     </section>
//   );
// }

"use client";

import { DraggableCardContainer, DraggableCardBody } from "./ui/draggable-card";
import { useEffect, useState } from "react";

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

export default function DraggableCard() {
  return (
    <section className="relative w-full bg-gradient-to-b from-black to-green-950 py-16 px-4 md:px-12 lg:px-24 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block">
          What Our Community Says
          <span className="absolute left-0 -bottom-2 w-full h-1 bg-green-500 rounded-full opacity-50"></span>
        </h2>
        <p className="mt-2 text-green-200 text-base md:text-lg">Real words from Agents Clan members</p>
      </div>

      {/* Cards Container */}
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
                <div
                  role="link"
                  tabIndex={0}
                  onClick={() => window.open(t.url, "_blank")}
                  onKeyDown={(e) => { if (e.key === "Enter") window.open(t.url, "_blank"); }}
                  className="flex h-full w-full flex-col rounded-3xl bg-gradient-to-b from-green-900 to-green-800 p-5 shadow-lg cursor-pointer select-none transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img src={t.avatar} alt={`${t.name} avatar`} className="h-10 w-10 rounded-full object-cover bg-gray-700" />
                      <div>
                        <p className="text-sm font-semibold text-white">{t.name}</p>
                        <p className="text-sm text-green-300">{t.handle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tweet Text */}
                  <p className="mt-3 text-sm text-green-50 leading-relaxed break-words">{t.text}</p>

                  {/* Footer */}
                  <div className="mt-auto pt-4 flex items-center justify-between text-green-200 text-xs">
                    <span>{t.time}</span>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-green-400">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0a4.48 4.48 0 0 0-4.48 4.48c0 .35.04.69.11 1A12.8 12.8 0 0 1 3.16.84a4.52 4.52 0 0 0-.61 2.26 4.48 4.48 0 0 0 2 3.74A4.48 4.48 0 0 1 2 6.1v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2 .08 4.49 4.49 0 0 0 4.2 3.12A9.05 9.05 0 0 1 0 19.54a12.78 12.78 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.41-.02-.61A9.18 9.18 0 0 0 23 3z"/></svg>
                        {retweetCount}
                      </span>
                      <span className="flex items-center gap-1 text-red-400">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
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
    </section>
  );
}


