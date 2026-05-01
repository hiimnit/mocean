import { motion } from "motion/react";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { useMemo, useState } from "react";
import { Button } from "./ui/button";

export default function AnimatedText() {
  const [duration, setDuration] = useState([2]);
  const [delay, setDelay] = useState([0.2]);
  const [keyframes, setKeyframes] = useState([0.1, 0.9]);

  const fullKeyframes = useMemo(() => [0, ...keyframes, 1], [keyframes]);

  const [stateKey, setStateKey] = useState(0);

  return (
    <div>
      <div className="h-px w-full bg-foreground" />

      <div className="overflow-hidden font-bold text-4xl space-x-2 font-serif">
        {"LOADING".split("").map((e, i) => (
          <AnimatedChar
            key={`${stateKey}-${i}`}
            char={e}
            duration={duration[0]}
            delay={i * delay[0]}
            keyframes={fullKeyframes}
          />
        ))}
      </div>

      <div className="h-px w-full bg-foreground" />

      <motion.div
        className="flex flex-col gap-2 mt-2"
        initial={false}
        animate={{ filter: "blur(2px)", opacity: 0.7 }}
        whileHover={{ filter: "blur(0px)", opacity: 1 }}
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-row justify-between">
            <Label htmlFor="slider-duration">Duration</Label>
            <span className="text-xs/relaxed leading-none font-medium">
              {duration}
            </span>
          </div>
          <Slider
            id="slider-duration"
            min={0}
            step={0.1}
            max={10}
            value={duration}
            onValueChange={setDuration}
          />
        </div>

        <div className="flex flex-row justify-between">
          <Label htmlFor="slider-delay">Delay</Label>
          <span className="text-xs/relaxed leading-none font-medium">
            {delay}
          </span>
        </div>
        <Slider
          id="slider-delay"
          min={0}
          step={0.05}
          max={3}
          value={delay}
          onValueChange={setDelay}
        />

        <div className="flex flex-row justify-between">
          <Label htmlFor="slider-keyframes">Keyframes</Label>
          <span className="text-xs/relaxed leading-none font-medium">
            {keyframes[0]} - {keyframes[1]}
          </span>
        </div>
        <Slider
          id="slider-keyframes"
          min={0}
          step={0.05}
          max={1}
          value={keyframes}
          onValueChange={setKeyframes}
        />

        <Button onClick={() => setStateKey(Math.random())}>Apply</Button>
      </motion.div>
    </div>
  );
}

function AnimatedChar({
  char,
  duration,
  delay,
  keyframes,
}: {
  char: string;
  duration: number;
  delay: number;
  keyframes: number[];
}) {
  return (
    <motion.div
      className="inline-block"
      animate={{ translateY: [-50, 0, 0, 50] }}
      transition={{
        repeat: Infinity,
        repeatType: "loop",
        times: keyframes,
        duration,
        delay,
      }}
    >
      {char}
    </motion.div>
  );
}
