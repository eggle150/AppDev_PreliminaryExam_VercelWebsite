// src/components/LegalCards.js
'use client';

import { useState } from 'react';
import { Gavel, Scale, BookOpen, ShieldCheck } from 'lucide-react';

const topics = [
  {
    id: 1,
    title: "Constitutional Law",
    icon: <Scale size={32} />,
    desc: "The fundamental principles by which the government exercises its authority.",
    details: "Includes the Bill of Rights, separation of powers, and due process. It limits the power of the government and protects individual liberties."
  },
  {
    id: 2,
    title: "Criminal Law",
    icon: <Gavel size={32} />,
    desc: "A system of laws concerned with punishment of individuals who commit crimes.",
    details: "Covers felonies and misdemeanors. Requires 'mens rea' (guilty mind) and 'actus reus' (guilty act) for conviction."
  },
  {
    id: 3,
    title: "Civil Rights",
    icon: <ShieldCheck size={32} />,
    desc: "Guarantees of equal social opportunities and protection under the law.",
    details: "Protects against discrimination based on race, gender, or religion. Includes freedom of speech, press, and assembly."
  },
  {
    id: 4,
    title: "Intellectual Property",
    icon: <BookOpen size={32} />,
    desc: "Protections for creations of the mind, like inventions and artistic works.",
    details: "Divided into copyright, trademark, patent, and trade secrets. Encourages innovation by granting monopoly rights for a limited time."
  }
];

export default function LegalCards() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {topics.map((topic) => (
        <div 
          key={topic.id}
          onClick={() => setActiveId(activeId === topic.id ? null : topic.id)}
          className={`cursor-pointer relative overflow-hidden rounded-2xl p-6 transition-all duration-300 border border-slate-200 shadow-sm hover:shadow-xl
            ${activeId === topic.id ? 'bg-slate-900 text-white scale-[1.02]' : 'bg-white text-slate-800 hover:bg-slate-50'}
          `}
        >
          <div className="flex items-center gap-4 mb-3">
            <div className={`p-3 rounded-lg ${activeId === topic.id ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-600'}`}>
              {topic.icon}
            </div>
            <h3 className="text-xl font-bold">{topic.title}</h3>
          </div>
          
          <p className={`text-sm mb-4 ${activeId === topic.id ? 'text-slate-300' : 'text-slate-600'}`}>
            {topic.desc}
          </p>

          {/* Interactive Reveal Section */}
          <div className={`transition-all duration-500 ease-in-out overflow-hidden
            ${activeId === topic.id ? 'max-h-40 opacity-100 mt-4 pt-4 border-t border-slate-700' : 'max-h-0 opacity-0'}
          `}>
            <p className="text-blue-300 font-semibold mb-1">Deep Dive:</p>
            <p className="text-sm leading-relaxed text-slate-300">{topic.details}</p>
          </div>
        </div>
      ))}
    </div>
  );
}