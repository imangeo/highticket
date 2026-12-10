import { useEffect, useState } from "react";

export default function TypeWriter({
  text = "",
  speed = 36,
  className = "",
  as: Tag = "span",
  highlightWord = "",
  highlightClass = "grad",
}) {
  const [shownCount, setShownCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setShownCount(0);
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShownCount(i);
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  const currentText = text.slice(0, shownCount);

  // Si on a un mot ou groupe de mots à mettre en valeur avec un dégradé
  if (highlightWord && text.includes(highlightWord)) {
    const splitIndex = text.indexOf(highlightWord);
    const part1 = text.slice(0, splitIndex);
    const part1Shown = currentText.slice(0, part1.length);
    const part2Shown =
      currentText.length > part1.length ? currentText.slice(part1.length) : "";

    return (
      <Tag className={className}>
        {part1Shown}
        {part2Shown && <span className={highlightClass}>{part2Shown}</span>}
        <span
          className={`inline-block w-[0.06em] h-[0.8em] ml-1 align-middle bg-[#22d3ee] ${
            done ? "opacity-0" : "caret-blink"
          }`}
          aria-hidden
        />
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {currentText}
      <span
        className={`inline-block w-[0.06em] h-[0.8em] ml-1 align-middle bg-[#22d3ee] ${
          done ? "opacity-0" : "caret-blink"
        }`}
        aria-hidden
      />
    </Tag>
  );
}
