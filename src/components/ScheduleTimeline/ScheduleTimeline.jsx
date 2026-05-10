import React, { useRef, useState } from 'react';
import './ScheduleTimeline.css';

const scheduleData = [
  {
    title: "Registrations and Idea\nSubmission Open",
    date: "Thu, Jul 04, 2025",
    active: true
  },
  {
    title: "Introductory and Problem\nStatement Explainer Session",
    date: "Thu, Jul 08, 2025",
    active: false
  },
  {
    title: "Mentor-Mentee\nConnects - Begins",
    date: "Thu, Jul 08, 2025",
    active: false
  },
  {
    title: "Mentor-Mentee\nConnects - Ends",
    date: "Tue, Jul 16, 2025",
    active: false
  }
];

const ScheduleTimeline = () => {
  const sliderRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDragging = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const handleDrag = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="schedule-timeline">
      <h2 className="section-title timeline-main-title">HACKATHON SCHEDULE</h2>
      
      <div 
        className={`timeline-slider ${isDragging ? 'active' : ''}`} 
        ref={sliderRef}
        onMouseDown={startDragging}
        onMouseLeave={stopDragging}
        onMouseUp={stopDragging}
        onMouseMove={handleDrag}
      >
        <div className="timeline-track-container">
          <div className="timeline-track-line"></div>
          <div className="timeline-track">
            {scheduleData.map((item, index) => (
              <div className="timeline-item" key={index}>
                <h3 className={`timeline-item-title ${item.active ? 'active-title' : ''}`}>
                  {item.title}
                </h3>
                <div className={`timeline-segment ${item.active ? 'active-segment' : ''}`}></div>
                <p className="timeline-item-date">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleTimeline;
