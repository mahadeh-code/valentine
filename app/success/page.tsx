"use client";

import { useEffect, useState, useRef } from "react";

type Emoji = {
  id: number;
  left: number;
  emoji: string;
};

export default function Success() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setEmojis((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
          emoji: Math.random() > 0.5 ? "💖" : "🌸",
        },
      ]);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Auto-play background music
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.3; // Set volume to 30%
      // Try to play the audio
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Auto-play was prevented, user needs to interact first
          console.log("Auto-play prevented. User interaction may be required.");
        });
      }
    }
  }, []);

  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!note.trim()) {
      setMessage("Please write something! 💭");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: note }),
      });

      if (response.ok) {
        setMessage("💌 Your note was sent! Thank you! 💖");
        setNote("");
      } else {
        setMessage("Something went wrong. Please try again! 😔");
      }
    } catch (error) {
      setMessage("Failed to send note. Please try again! 😔");
    } finally {
      setLoading(false);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-pink-200 overflow-hidden text-center px-4">
      {/* Background Audio */}
      <audio
        ref={audioRef}
        loop
        src="/love.mpeg"
      />

      {/* Mute Button */}
      <button
        onClick={toggleMute}
        className="fixed top-6 right-6 z-50 bg-white hover:bg-pink-100 text-pink-600 rounded-full p-3 shadow-lg transition-all duration-300 text-xl"
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      <h1 className="text-4xl md:text-6xl font-bold text-red-600 mb-6 z-10">
        Yaaay!!! 💕
      </h1>

      <p className="text-xl md:text-2xl mb-6 z-10">
        You just made my day the happiest ever! 💘
      </p>

      <img
        src="https://will-you-b-my-valentine.vercel.app/_next/image?url=%2Fcelebrate.gif&w=640&q=75"
        alt="Celebration GIF"
        className="w-72 md:w-96 rounded-xl shadow-lg z-10 mb-12"
      />

      {/* Note Box Section */}
      <div className="relative z-10 w-full max-w-md">
        <form onSubmit={handleSendNote} className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-300">
          <label className="block text-left mb-3">
            <span className="text-pink-600 font-semibold text-lg">Leave me a sweet note 💌</span>
          </label>
          
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write something sweet..."
            disabled={loading}
            className="w-full p-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-300 resize-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
            rows={4}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">✨</span>
                Sending...
              </>
            ) : (
              <>
                Send Note
                <span>📬</span>
              </>
            )}
          </button>

          {message && (
            <p className={`mt-4 text-sm font-semibold ${message.includes("sent") ? "text-green-600" : "text-red-600"}`}>
              {message}
            </p>
          )}
        </form>
      </div>

      {emojis.map((item) => (
        <span
          key={item.id}
          className="absolute text-3xl"
          style={{
            top: "-50px",
            left: `${item.left}%`,
            animation: "fall 4s linear forwards",
          }}
        >
          {item.emoji}
        </span>
      ))}

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(110vh);
          }
        }
      `}</style>

    </main>
  );
}