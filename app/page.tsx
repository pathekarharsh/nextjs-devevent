import React from "react";
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
//directly importing events from constants.ts
import { events } from "@/lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups & Conferences, Al in one place
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            //now we dont need to pass parameters one by one, we can just spread the event object
            <li key={event.title}><EventCard {...event}/></li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
