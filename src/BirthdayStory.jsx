import React, { useState } from "react";
import { Heart, Gift, Sparkles, ArrowRight, Star } from "lucide-react";
import "./styles.css";

export default function BirthdayStory() {
  const [step, setStep] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [showVideo, setShowVideo] = useState(false);

  const stories = [
    {
      icon: <Gift className="story-icon" style={{ color: "#f472b6" }} />,
      title: "Happy Birthday, My Baby! 🎂",
      message:
        "Today is your special day, and even though miles separate us, my heart is right there with you. This is my gift to you. A story filled with love, memories, and dreams for our future together.",
      gradient: "pink-rose",
    },
    {
      icon: <Heart className="story-icon" style={{ color: "#f87171" }} />,
      title: "About Our Love ❤️",
      message:
        "Distance has never dimmed what we have. Every day apart makes my love for you grow stronger. I really wish i was there with you celebrating your birthday today and spend my times with you forever.",
      gradient: "red-pink",
    },
    {
      icon: <Sparkles className="story-icon" style={{ color: "#c084fc" }} />,
      title: "I'm Sorry, Baby 🥺",
      message:
        "I know I can be stubborn sometimes. I'm working on being better for you, for us. Your patience with me means everything, and I promise to keep growing. Thank you for being my everything.",
      gradient: "purple-pink",
    },
    {
      icon: <Star className="story-icon" style={{ color: "#facc15" }} />,
      title: "Your Special Day ✨",
      message:
        "Today, we celebrate YOU! The amazing person you are, the joy you bring, and all the wonderful things ahead. May this year bring you endless happiness, success, and all your dreams coming true.",
      gradient: "yellow-orange",
    },
    {
      icon: <Heart className="story-icon" style={{ color: "#f472b6" }} />,
      title: "Forever Yours 💕",
      message:
        "Happy Birthday, my beautiful baby! Can't wait until we're together. Until then, know that you're loved beyond measure. Here's to you and to us! 🎉🎈",
      gradient: "pink-purple",
    },
  ];

  const nextStep = () => {
    if (step < stories.length - 1) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const createHearts = () => {
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 3000);
    setShowVideo(true);
  };

  return (
    <div className="birthday-container">
      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Main card */}
      <div className="card-wrapper">
        <div className={`card-border gradient-${stories[step].gradient}`}>
          <div className="card-content">
            {/* Icon */}
            <div className="icon-container">{stories[step].icon}</div>

            {/* Title */}
            <h1 className="story-title">{stories[step].title}</h1>

            {/* Message */}
            <p className="story-message">{stories[step].message}</p>

            {/* Progress dots */}
            <div className="progress-dots">
              {stories.map((_, i) => (
                <div
                  key={i}
                  className={`dot ${i === step ? "dot-active" : ""}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="button-container">
              {step > 0 && (
                <button onClick={prevStep} className="btn btn-back">
                  Back
                </button>
              )}
              {step < stories.length - 1 ? (
                <button
                  onClick={nextStep}
                  className={`btn btn-next gradient-${stories[step].gradient}`}
                >
                  Next
                  <ArrowRight className="btn-icon" />
                </button>
              ) : (
                <button
                  onClick={createHearts}
                  className={`btn btn-celebrate gradient-${stories[step].gradient}`}
                >
                  Go the our G-Drive and click the newest video 💝
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer message */}
        <p className="footer-message">Tap to continue the story 💝</p>
      </div>
    </div>
  );
}
