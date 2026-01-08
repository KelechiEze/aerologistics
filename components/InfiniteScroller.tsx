
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const InfiniteScroller: React.FC = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const words = [
    "RELIABILITY",
    "PROFESSIONALISM",
    "INTEGRITY",
    "EXCELLENCE",
    "CUSTOMER FIRST",
    "LOGISTICS MASTERY",
    "GLOBAL REACH",
    "INNOVATION",
    "TRUSTED PARTNER"
  ];

  useEffect(() => {
    const scrollerContent = contentRef.current;
    if (!scrollerContent) return;

    // Duplicate content for seamless loop
    const clone = scrollerContent.cloneNode(true);
    scrollerRef.current?.appendChild(clone);

    const totalWidth = scrollerContent.offsetWidth;

    // GSAP infinite animation
    const animation = gsap.to(scrollerRef.current, {
      x: -totalWidth,
      duration: 30, // Adjust speed as needed
      ease: "none",
      repeat: -1
    });

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <div className="bg-[#0D1B2A] py-8 border-y border-[#F4C430]/20 overflow-hidden relative z-20">
      <div className="flex whitespace-nowrap" ref={scrollerRef}>
        <div className="flex items-center" ref={contentRef}>
          {words.map((word, index) => (
            <React.Fragment key={index}>
              <span className="text-[#F4C430] font-black text-2xl md:text-3xl tracking-tighter mx-8 uppercase italic">
                {word}
              </span>
              <span className="w-3 h-3 bg-[#F4C430] rounded-full mx-4 opacity-50"></span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteScroller;
