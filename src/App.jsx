import React from 'react'
import InfiniteScroll from './components/InfiniteScroll';
import Card from './components/Card';
import DraggableCard from './components/DraggableCard';
import EventsTimeline from './components/EventTimeline';
import Events from './components/events';
import BookACall from './components/BookACall';
import Testimonial from './components/Testimonial';
import Community from './components/Community';
import NewEvents from './components/NewEvents';


const App = () => {
  
  return (
    <>
      <NewEvents/>
      <Community/> 
      <BookACall calendlyUrl="https://calendly.com/" />
  </>
  )
}

export default App