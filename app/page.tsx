"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

type Position = {
  top: number;
  left: number;
};

export default function Home() {
  const router = useRouter();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);

  const phrases: string[] = [
    "But what if? 🙃",
    "Wrong button 😅",
    "Think again 💭",
    "Pleaseee susmita? 💖",
    "Don't break my heart 💔",
  ];

  const [position, setPosition] = useState<Position>({
    top: 0,
    left: 0,
  });

  const [noText, setNoText] = useState<string>("No");
  const [isInitialized, setIsInitialized] = useState(false);

  // Position button to the right of the Yes button and recalculate on resize
  useEffect(() => {
    const updatePosition = () => {
      if (!buttonRef.current || !yesButtonRef.current) return;

      const yesRect = yesButtonRef.current.getBoundingClientRect();

      setPosition({
        top: yesRect.top,
        left: yesRect.right + 20, // 20px gap to the right of Yes button
      });
      
      setIsInitialized(true);
    };

    updatePosition();

    // Recalculate on window resize
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  const moveButton = () => {
    if (!buttonRef.current) return;

    const buttonWidth = buttonRef.current.offsetWidth;
    const buttonHeight = buttonRef.current.offsetHeight;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    setPosition({
      top: randomY,
      left: randomX,
    });

    const randomPhrase =
      phrases[Math.floor(Math.random() * phrases.length)];

    setNoText(randomPhrase);
  };

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-pink-100 overflow-hidden text-center">

      <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-6">
        Will you be my Valentine Susmita? 💘
      </h1>

      <img
        src="https://will-you-b-my-valentine.vercel.app/_next/image?url=%2Fplease.gif&w=384&q=75"
        alt="Valentine GIF"
        className="w-64 md:w-80 rounded-xl shadow-lg mb-8"
      />

      <div className="flex gap-4">
        {/* YES BUTTON */}
        <button
          ref={yesButtonRef}
          onClick={() => router.push("/success")}
          className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-full shadow-lg transition duration-300"
        >
          Yes 💖
        </button>

        {/* NO BUTTON */}
        <button
          ref={buttonRef}
          onMouseEnter={moveButton}
          onClick={moveButton}
          style={{
            position: isInitialized ? "fixed" : "relative",
            top: isInitialized ? position.top : "auto",
            left: isInitialized ? position.left : "auto",
            transition: "all 0.3s ease",
          }}
          className="px-8 py-3 bg-gray-300 hover:bg-gray-400 text-black font-semibold rounded-full shadow-lg z-50"
        >
          {noText}
        </button>
      </div>
    </main>
  );
}