import { useState } from "react";
import { motion } from "framer-motion";

export default function MathGame() {
  const cards = [
    { id: 1, q: "Назови 3 натуральных числа." },
    { id: 2, q: "Назови 3 целых числа." },
    { id: 3, q: "Назови 3 рациональных числа." },
    { id: 4, q: "Прочитай дробь: 3,001." },
    { id: 5, q: "Прочитай дробь: 5,(6)." },
    { id: 6, q: "Прочитай дробь: 98,0123." },
    { id: 7, q: "Прочитай дробь: 13,4(19)." },
    { id: 8, q: "Назови любое алгебраическое выражение." },
    { id: 9, q: "Реши пример: 4 - 8 = ?" },
    { id: 10, q: "Реши пример: -3 + 5 = ?" },
    { id: 11, q: "Реши пример: -4 - 8 = ?" },
    { id: 12, q: "Реши пример: 9 - 11 = ?" }
  ];

  const [flipped, setFlipped] = useState(Array(12).fill(false));
  const [show13, setShow13] = useState(false);

  const handleFlip = (index) => {
    const updated = [...flipped];
    updated[index] = true;
    setFlipped(updated);
    if (updated.every((f) => f)) setShow13(true);
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gray-100 p-4 select-none">
      <div className="grid grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            onClick={() => handleFlip(index)}
            className="w-40 h-40 cursor-pointer [perspective:1000px]"
          >
            <motion.div
              animate={{ rotateY: flipped[index] ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full rounded-2xl shadow-lg"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold rounded-2xl"
                style={{
                  background: `hsl(${index * 30}, 70%, 50%)`,
                  backfaceVisibility: "hidden",
                }}
              >
                {card.id}
              </div>

              <div
                className="absolute inset-0 flex items-center justify-center text-center text-xl p-3 font-semibold rounded-2xl bg-white"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                {card.q}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {show13 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-2xl font-bold bg-white shadow-xl p-6 rounded-2xl border"
        >
          13. Что такое коэффициент?
        </motion.div>
      )}
    </div>
  );
}
