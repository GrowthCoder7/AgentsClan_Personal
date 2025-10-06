import { useState, useEffect } from "react";
import InfiniteScroll from "./InfiniteScroll";
import InfiniteMovingCards from "./InfiniteMovingCards";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { MapPin, Clock, Users } from "lucide-react";

const NewEvents = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const events = [
    {
      id: 1,
      title: "dApps and Mini-Apps Day | KBW 2025",
      date: "Sep 22",
      weekday: "Monday",
      time: "8:30 AM - 12:00 PM GMT+9",
      location: "Cociety",
      status: "upcoming",
      description:
        "Join industry leaders for a day of groundbreaking discussions on the future of Web3 technology.",
      attendees: 759,
      price: 29,
      lumaId: "evt-web3-summit-2024",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=200&fit=crop",
    },
    {
      id: 2,
      title: "Real-World Adoption Day | Token2049 Singapore",
      date: "Sep 30",
      weekday: "Tuesday",
      time: "8:30 AM - 11:00 AM GMT+8",
      location: "Guoco Midtown Network Hub",
      status: "upcoming",
      description:
        "Technical deep-dive into blockchain development with hands-on workshops and networking.",
      attendees: 425,
      price: 45,
      lumaId: "evt-blockchain-dev-2024",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&h=200&fit=crop",
    },
    {
      id: 3,
      title: "DeFi & NFT Expo 2024",
      date: "Oct 15",
      weekday: "Tuesday",
      time: "11:00 AM - 7:00 PM GMT+0",
      location: "London Tech Hub",
      status: "upcoming",
      description:
        "Explore the latest trends in DeFi protocols and NFT marketplaces.",
      attendees: 892,
      price: 35,
      lumaId: "evt-defi-nft-expo-2024",
      image:
        "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=300&h=200&fit=crop",
    },
  ];

  // Mobile card component
  const EventCard = ({ event }) => (
    <a
      href={`https://lu.ma/${event.lumaId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full"
    >
      <Card className="bg-green-900/40 backdrop-blur-md border border-green-700/40 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 w-full h-full">
        <div className="flex items-center p-5">
          {/* Date */}
          <div className="flex-shrink-0 mr-6 text-center">
            <div className="w-3 h-3 bg-green-400 rounded-full mb-3 mx-auto"></div>
            <div className="text-green-300 font-medium text-base">
              {event.date}
            </div>
            <div className="text-green-500 text-xs">
              {event.weekday}
            </div>
          </div>

          {/* Event Details */}
          <div className="flex-1">
            <div className="flex items-center text-xs text-green-400 mb-1">
              <Clock className="h-3 w-3 mr-1" />
              {event.time}
            </div>

            <h3 className="text-white text-lg font-semibold mb-2 line-clamp-2">
              {event.title}
            </h3>

            <div className="flex items-center text-xs text-green-500 mb-2">
              <MapPin className="h-3 w-3 mr-1" />
              {event.location}
            </div>

            <div className="flex items-center mt-3">
              <div className="text-green-400 font-bold text-base mr-3">
                ${event.price}
              </div>
              <div className="flex items-center text-green-500 text-xs">
                <Users className="h-3 w-3 mr-1" />
                <span className="font-medium">+{event.attendees}</span>
              </div>
            </div>
          </div>

          {/* Event Image */}
          <div className="flex-shrink-0 ml-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Card>
    </a>
  );

  // Transform events for InfiniteMovingCards
  const mobileItems = events.map(event => ({
    quote: <EventCard event={event} />,
    name: "",
    title: ""
  }));

  return (
    <section
      id="events"
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(to bottom, #001a0f, #000)" }}
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-green-400">
            Upcoming
          </h2>
          <h3 className="text-5xl md:text-7xl font-light text-green-700/70 -mt-4">
            events
          </h3>
        </div>

        {/* Desktop View - InfiniteScroll */}
        {!isMobile && (
          <InfiniteScroll
            width="55%"
            maxHeight="520px"
            itemMinHeight={210}
            isTilted={true}
            tiltDirection="left"
            autoplay={true}
            autoplaySpeed={0.6}
            autoplayDirection="down"
            pauseOnHover={true}
            negativeMargin="-55px"
            items={events.map((event, index) => ({
              content: (
                <a
                  key={event.id}
                  href={`https://lu.ma/${event.lumaId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Card
                    className="bg-green-900/40 backdrop-blur-md border border-green-700/40 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 w-full h-full"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="flex items-center p-5">
                      {/* Date */}
                      <div className="flex-shrink-0 mr-6 text-center">
                        <div className="w-3 h-3 bg-green-400 rounded-full mb-3 mx-auto"></div>
                        <div className="text-green-300 font-medium text-base">
                          {event.date}
                        </div>
                        <div className="text-green-500 text-xs">
                          {event.weekday}
                        </div>
                      </div>

                      {/* Event Details */}
                      <div className="flex-1">
                        <div className="flex items-center text-xs text-green-400 mb-1">
                          <Clock className="h-3 w-3 mr-1" />
                          {event.time}
                        </div>

                        <h3 className="text-white text-lg font-semibold mb-2 line-clamp-2">
                          {event.title}
                        </h3>

                        <div className="flex items-center text-xs text-green-500 mb-2">
                          <MapPin className="h-3 w-3 mr-1" />
                          {event.location}
                        </div>

                        <div className="flex items-center mt-3">
                          <div className="text-green-400 font-bold text-base mr-3">
                            ${event.price}
                          </div>
                          <div className="flex items-center text-green-500 text-xs">
                            <Users className="h-3 w-3 mr-1" />
                            <span className="font-medium">+{event.attendees}</span>
                          </div>
                        </div>
                      </div>

                      {/* Event Image */}
                      <div className="flex-shrink-0 ml-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                </a>
              ),
            }))}
          />
        )}

        {/* Mobile View - InfiniteMovingCards */}
        {isMobile && (
          <div className="w-full">
            <InfiniteMovingCards
              items={mobileItems}
              direction="left"
              speed="slow"
              pauseOnHover={true}
              className="py-4"
            />
          </div>
        )}

        {/* Luma CTA */}
        <div className="text-center mt-16">
          <Card className="max-w-md mx-auto bg-green-950/60 backdrop-blur-md border border-green-700/40 p-6 rounded-2xl">
            {/* Luma Logo */}
            <div className="flex justify-center mb-4">
              <img 
                src="#"
                alt="Luma Logo"
                className="w-10 h-10"
              />
            </div>

            <h3 className="text-lg font-semibold mb-2 text-green-300">
              Powered by Luma
            </h3>
            <p className="text-green-400 mb-4 text-sm">
              All our events are managed through Luma for seamless registration
              and updates.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black"
            >
              Connect with Luma
            </Button>
          </Card>
        </div>
      </div>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll var(--animation-duration, 40s) linear infinite var(--animation-direction, forwards);
        }
      `}</style>
    </section>
  );
};

export default NewEvents;