import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { Calendar, MapPin, Clock, ExternalLink, Users } from "lucide-react";

const EventsTimeline = () => {
  const events = [
    {
      id: 1,
      title: "dApps and Mini-Apps Day | KBW 2025",
      date: "Sep 22",
      weekday: "Monday",
      time: "8:30 AM - 12:00 PM GMT+9",
      location: "Cociety",
      status: "upcoming",
      description: "Join industry leaders for a day of groundbreaking discussions on the future of Web3 technology.",
      attendees: 759,
      price: 29,
      lumaId: "evt-web3-summit-2024",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Real-World Adoption Day | Token2049 Singapore",
      date: "Sep 30",
      weekday: "Tuesday", 
      time: "8:30 AM - 11:00 AM GMT+8",
      location: "Guoco Midtown Network Hub",
      status: "upcoming",
      description: "Technical deep-dive into blockchain development with hands-on workshops and networking.",
      attendees: 425,
      price: 45,
      lumaId: "evt-blockchain-dev-2024",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "DeFi & NFT Expo 2024",
      date: "Oct 15",
      weekday: "Tuesday",
      time: "11:00 AM - 7:00 PM GMT+0", 
      location: "London Tech Hub",
      status: "upcoming",
      description: "Explore the latest trends in DeFi protocols and NFT marketplaces.",
      attendees: 892,
      price: 35,
      lumaId: "evt-defi-nft-expo-2024",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=300&h=200&fit=crop"
    }
  ];

  return (
    <section id="events" className="py-20 relative overflow-hidden" style={{ background: 'var(--gradient-luma)' }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-black">
            Upcoming
          </h2>
          <h3 className="text-5xl md:text-7xl font-light text-black/60 -mt-4">
            events
          </h3>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {events.map((event, index) => (
            <Card 
              key={event.id}
              className="bg-black/80 backdrop-blur-sm border-0 rounded-3xl overflow-hidden hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center p-6">
                {/* Date Circle */}
                <div className="flex-shrink-0 mr-6">
                  <div className="w-4 h-4 bg-white rounded-full mb-4"></div>
                  <div className="text-white font-medium text-lg">{event.date}</div>
                  <div className="text-gray-400 text-sm">{event.weekday}</div>
                </div>
                
                {/* Event Details */}
                <div className="flex-1">
                  <div className="flex items-center text-sm text-gray-400 mb-2">
                    <Clock className="h-4 w-4 mr-1" />
                    {event.time}
                  </div>
                  
                  <h3 className="text-white text-xl md:text-2xl font-semibold mb-2">
                    {event.title}
                  </h3>
                  
                  <div className="flex items-center text-sm text-gray-400 mb-3">
                    <div className="flex items-center mr-4">
                      <div className="w-5 h-5 bg-primary rounded-full mr-2"></div>
                      By AgentsClan
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-400">
                    <MapPin className="h-4 w-4 mr-1" />
                    {event.location}
                  </div>
                  
                  <div className="flex items-center mt-4">
                    <div className="text-primary font-bold text-lg mr-4">
                      ${event.price}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="font-medium">+{event.attendees}</span>
                    </div>
                  </div>
                </div>
                
                {/* Event Image */}
                <div className="flex-shrink-0 ml-6">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Luma Integration CTA */}
        <div className="text-center mt-16">
          <Card className="max-w-md mx-auto bg-black/60 backdrop-blur-sm border-gray-600 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-2 text-white">Powered by Luma</h3>
            <p className="text-gray-300 mb-4 text-sm">
              All our events are managed through Luma for seamless registration and updates.
            </p>
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-black">
              Connect with Luma
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EventsTimeline;