import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Volume2, VolumeX } from "lucide-react";

export default function ValentineSite() {
  const [answer, setAnswer] = useState(null);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [playing, setPlaying] = useState(true);
  const audioRef = useRef(null);

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoPos({ x, y });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-red-100 to-pink-300 flex items-center justify-center p-6">
      <audio ref={audioRef} loop src="/music/love-letter-from-the-sea.mp3" />

      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3 + Math.random() * 3, repeat: Infinity }}
        >
          ❤️
        </motion.div>
      ))}

      <AnimatePresence>
        {answer === "yes" && (
          <motion.div
            className="pointer-events-none absolute inset-0 flex flex-wrap justify-center items-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...Array(40)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{ x: 0, y: 0, rotate: 0, scale: 0.5 }}
                animate={{
                  x: Math.random() * 600 - 300,
                  y: Math.random() * 600 - 300,
                  rotate: Math.random() * 720,
                  scale: 1,
                  opacity: 0
                }}
                transition={{ duration: 2 }}
              >
                🎉
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={toggleMusic}
        className="absolute top-4 right-4 bg-white/80 backdrop-blur p-3 rounded-full shadow"
      >
        {playing ? <Volume2 /> : <VolumeX />}
      </button>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="rounded-2xl shadow-xl max-w-md w-full text-center">
          <CardContent className="p-8 space-y-6">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex justify-center"
            >
              <Heart className="w-16 h-16 text-red-500 fill-red-500" />
            </motion.div>

            <h1 className="text-3xl font-bold text-gray-800">Hey Cee Cee 💖</h1>
            <p className="text-lg text-gray-600">
              I’ve been meaning to ask you something really special...
            </p>

            {!answer && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-pink-600">
                  Will you be my Valentine? 🌹
                </h2>
                <div className="relative flex justify-center gap-6 mt-4">
                  <Button
                    className="rounded-xl px-6 text-lg"
                    onClick={() => setAnswer("yes")}
                  >
                    Yes 😍
                  </Button>

                  <motion.div
                    animate={{ x: noPos.x, y: noPos.y }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Button
                      variant="outline"
                      className="rounded-xl px-6 text-lg"
                      onMouseEnter={moveNoButton}
                      onClick={moveNoButton}
                    >
                      No 🙈
                    </Button>
                  </motion.div>
                </div>
              </div>
            )}

            {answer === "yes" && (
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="space-y-4"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-4xl"
                >
                  💖💖💖
                </motion.div>
                <h2 className="text-3xl font-bold text-red-500">YAY CEE CEE!!! 🥰💘</h2>
                <p className="text-lg text-gray-700">
                  You just made my day. I can’t wait to spend Valentine’s with you ❤️
                </p>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
