import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

const Review = () => {
  const reviews = [
    {
      id: 1,
      name: "Ananya Sharma",
      rating: 5,
      review:
        "The booking process was super easy and quick! The doctor was professional and friendly. Highly recommend!",
      date: "2025-08-10",
    },
    {
      id: 2,
      name: "Rohit Mehta",
      rating: 4,
      review:
        "Great platform for finding doctors nearby. The telemedicine feature saved me a lot of time.",
      date: "2025-08-08",
    },
    {
      id: 3,
      name: "Priya Nair",
      rating: 5,
      review:
        "Very user-friendly and convenient. I booked my appointment in just a few minutes.",
      date: "2025-08-05",
    },
    {
      id: 4,
      name: "Amit Verma",
      rating: 3,
      review:
        "Good service overall, but the wait time at the clinic could have been shorter.",
      date: "2025-08-02",
    },
    {
      id: 5,
      name: "Sanya Kapoor",
      rating: 5,
      review:
        "I loved the instant confirmation and reminders. Will definitely use this again.",
      date: "2025-07-30",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  let touchStartX = 0;

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  // Handle swipe on mobile
  const handleTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextReview();
      } else {
        prevReview();
      }
    }
  };

  return (
    <div className="w-full px-10">
      <h2 className="font-semibold text-2xl my-20 text-center">
        What our Customer say
      </h2>
      <div className="relative max-w-6xl mx-auto my-10 px-4 sm:px-6">
        {/* Review Card */}
        <div
          className="bg-white rounded-2xl p-6 border md:min-h-60 flex flex-col justify-around text-center transition-all duration-500 ease-in-out"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex justify-center mb-3">
            {[...Array(reviews[currentIndex].rating)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-gray-700 italic text-lg mb-4">
            "{reviews[currentIndex].review}"
          </p>
          <h3 className="font-bold text-blue-700 text-lg">
            {reviews[currentIndex].name}
          </h3>
          <p className="text-sm text-gray-500">{reviews[currentIndex].date}</p>
        </div>

        {/* Navigation Buttons (hidden on mobile) */}
        <button
          onClick={prevReview}
          className="hidden sm:block absolute top-1/2 -translate-y-1/2  p-3 rounded-full shadow-lg hover:bg-blue-700 transition left-[-3rem]"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextReview}
          className="hidden sm:block absolute top-1/2 -translate-y-1/2 p-3 rounded-full shadow-lg hover:bg-blue-700 transition right-[-3rem]"
        >
          <ChevronRight />
        </button>

        {/* Dots for mobile */}
        <div className="flex justify-center mt-4 sm:hidden">
          {reviews.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`mx-1 w-3 h-3 rounded-full cursor-pointer transition ${
                currentIndex === index ? "bg-blue-600" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Review;
