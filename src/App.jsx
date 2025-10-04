import React from 'react'
import InfiniteScroll from './components/InfiniteScroll';
import Card from './components/Card';
import DraggableCard from './components/DraggableCard';
import EventsTimeline from './components/EventTimeline';
import Events from './components/events';
import BookACall from './components/BookACall';

const App = () => {
  
  return (
    <>
      {/* <Events/> */}
      {/* <DraggableCard/> */}
      <div className="min-h-screen bg-background">
      <BookACall calendlyUrl="https://calendly.com/your-calendly-link" />
    </div>
  </>
  )
}

export default App