// src/app/page.tsx
'use client';

import { useState } from 'react';
import OpenAI from 'openai';
import toast from 'react-hot-toast';

const openai = new OpenAI({ apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY });

export default function Home() {
  const [dream, setDream] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInterpret = async () => {
    if (!dream.trim()) return toast.error('Please describe your dream first.');
    setLoading(true);
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a wise, biblically-grounded dream interpreter. Provide encouraging, scripture-based insights in a compassionate tone. Structure: 1. Summary, 2. Spiritual Meaning, 3. Key Symbols with Bible refs, 4. Prayer Points, 5. Encouraging Verse.'
          },
          { role: 'user', content: `Interpret this dream: ${dream}` }
        ],
      });
      setInterpretation(completion.choices[0]?.message?.content || 'No interpretation available.');
      toast.success('Interpretation received!');
    } catch (error) {
      toast.error('Interpretation failed — check your OpenAI key.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8 flex flex-col items-center">
      <h1 className="text-5xl font-bold text-indigo-800 mb-8 text-center">Visions of the Night</h1>
      <p className="text-lg text-gray-600 mb-6 text-center">A Biblical Dream & Vision Interpreter</p>
      <textarea
        value={dream}
        onChange={(e) => setDream(e.target.value)}
        placeholder="Describe your dream or vision in detail..."
        className="w-full max-w-2xl p-4 border border-gray-300 rounded-lg mb-4 h-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        onClick={handleInterpret}
        disabled={loading || !dream.trim()}
        className="w-full max-w-2xl bg-indigo-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
      >
        {loading ? 'Interpreting with Wisdom...' : 'Seek Interpretation'}
      </button>
      {interpretation && (
        <div className="mt-8 w-full max-w-2xl p-6 bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-800">Your Interpretation</h2>
          <div className="prose max-w-none">{interpretation.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
        </div>
      )}
    </main>
  );
}