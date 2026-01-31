"use client";

import { useState, useEffect } from "react";

const adhkar = [
  {
    id: 101,
    text: "آية الكرسي",
    count: 1,
    source: "البخاري",
  },
  {
    id: 102,
    text: "قل هو الله أحد",
    count: 3,
    source: "مسلم",
  },
  {
    id: 103,
    text: "قل أعوذ برب الفلق",
    count: 3,
    source: "مسلم",
  },
  {
    id: 104,
    text: "قل أعوذ برب الناس",
    count: 3,
    source: "مسلم",
  },
];

export default function EveningAdhkar() {
  return (
    <main dir="rtl" className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-green-700 mb-2">
        أذكار المساء
      </h2>

      <p className="text-gray-500 mb-6">
        ﴿فَاذْكُرُونِي أَذْكُرْكُمْ﴾
      </p>

      {adhkar.map((z) => (
        <Zikr
          key={z.id}
          id={z.id}
          text={z.text}
          max={z.count}
          source={z.source}
        />
      ))}
    </main>
  );
}

function Zikr({
  id,
  text,
  max,
  source,
}: {
  id: number;
  text: string;
  max: number;
  source: string;
}) {
  const storageKey = `zikr-${id}`;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setCount(Number(saved));
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, String(count));
  }, [count, storageKey]);

  const done = count === max;

  return (
    <div
      className={`rounded-2xl p-5 mb-4 transition ${
        done ? "bg-green-50 border border-green-300" : "border"
      }`}
    >
      <p className="text-lg leading-loose mb-3 text-gray-800">
        {text}
      </p>

      <p className="text-sm text-gray-500 mb-4">
        المصدر: {source}
      </p>

      <button
        onClick={() => count < max && setCount(count + 1)}
        className={`w-full py-3 rounded-xl text-lg font-medium ${
          done
            ? "bg-green-200 text-green-900"
            : "bg-green-600 text-white"
        }`}
      >
        {done ? "تمّ ✔️" : `${count} / ${max}`}
      </button>
    </div>
  );
}
