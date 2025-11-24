




// 'use client';

// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import FormBuilder from '@/components/FormBuilder';

// export default function Home() {
//   const [prompt, setPrompt] = useState('');
//   const [schema, setSchema] = useState(null);
//   const [loading, setLoading] = useState(false);

//   async function handleGenerate() {
//     if (!prompt) return;
//     setLoading(true);

//     try {
//       const response = await fetch('/api/generate', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ prompt }),
//       });

//       if (!response.ok) throw new Error('API Error');

//       const data = await response.json();
//       setSchema(data);
//     } catch (error) {
//       console.error(error);
//       alert("Something went wrong!");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen w-full bg-black text-white">

//       <header className="w-full border-b border-white/10 backdrop-blur-xl sticky top-0 z-50">
//         <div className="max-w-8xl mx-auto px-6 py-4 flex items-center justify-between">
//           <div className="text-3xl font-extrabold tracking-tight">
//             <span className="text-yellow-400">Form</span>Forge.ai
//           </div>
          
          
//         </div>
//       </header>

//       <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-20">
//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="flex flex-col justify-start"
//         >
//           <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
//             Generate Smart Forms
//             <span className="block text-yellow-400">In Seconds.</span>
//           </h1>

//           <p className="mt-5 text-lg text-white/70 max-w-md">
//             Describe the form you want. AI instantly generates a clean, validated,
//             production-ready form schema you can embed anywhere.
//           </p>

//           <div className="mt-8 flex gap-3">
//             <input
//               type="text"
//               value={prompt}
//               onChange={(e) => setPrompt(e.target.value)}
//               placeholder="e.g., Employee onboarding form"
//               className="flex-1 p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
//             />
//             <button
//               onClick={handleGenerate}
//               disabled={loading}
//               className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold disabled:opacity-50 hover:bg-yellow-300 transition"
//             >
//               {loading ? "..." : "Generate"}
//             </button>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.92 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8 }}
//           className="rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-xl p-8"
//         >
//           <FormBuilder formSchema={schema} />
//         </motion.div>
//       </section>

//       <section className="border-t border-white/10 py-20">
//         <div className="max-w-6xl mx-auto px-6">
//           <h2 className="text-3xl font-bold mb-10">Why FormForge?</h2>

//           <div className="grid md:grid-cols-3 gap-10">
//             <div className="p-8 rounded-xl bg-white/5 border border-white/10">
//               <h3 className="text-xl font-semibold mb-3">AI-Powered Generation</h3>
//               <p className="text-white/70">Instantly build clean, structured schemas using natural language.</p>
//             </div>

//             <div className="p-8 rounded-xl bg-white/5 border border-white/10">
//               <h3 className="text-xl font-semibold mb-3">Developer-Friendly</h3>
//               <p className="text-white/70">JSON output optimized for real production use.</p>
//             </div>

//             <div className="p-8 rounded-xl bg-white/5 border border-white/10">
//               <h3 className="text-xl font-semibold mb-3">Drop-In Form UI</h3>
//               <p className="text-white/70">Auto-renders beautiful UI with modern components.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <footer className="border-t border-white/10 py-10 text-center text-white/50">
//         © 2025 FormForge – All rights reserved.
//       </footer>
//     </div>
//   );
// }






'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import FormBuilder from '@/components/FormBuilder';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [schema, setSchema] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!prompt) return;
    setLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      setSchema(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden">

      {/* FLOATING PARTICLES BEHIND HERO */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.08),transparent_60%)]"
        />
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 top-20 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-1/3 top-60 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px]"
        />
      </div>

      {/* HEADER */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full border-b border-white/10 backdrop-blur-xl sticky top-0 z-50"
      >
        <div className="max-w-8xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-extrabold tracking-tight"
          >
            <span className="text-yellow-400">Form</span>Forge.ai
          </motion.div>
        </div>
      </motion.header>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-20">

        {/* LEFT HERO with stagger animation */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } }
          }}
          className="flex flex-col justify-start"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.7, ease: "anticipate" }}
            className="text-5xl md:text-6xl font-extrabold leading-tight"
          >
            Generate Smart Forms
            <span className="block text-yellow-400">In Seconds.</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="mt-5 text-lg text-white/70 max-w-md"
          >
            Describe the form you want. AI instantly creates a production-ready schema.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.7 }}
            className="mt-8 flex gap-3"
          >
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Employee onboarding form"
              className="flex-1 p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={handleGenerate}
              disabled={loading}
              className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold disabled:opacity-50 hover:bg-yellow-300 transition"
            >
              {loading ? "..." : "Generate"}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE FORMBUILDER - PARALLAX SCALE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-xl p-8"
        >
          <FormBuilder formSchema={schema} />
        </motion.div>
      </section>

      {/* FEATURES WITH SCROLL-REVEAL */}
      <section className="border-t border-white/10 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl font-bold mb-10"
          >
            Why FormForge?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">
            {["AI-Powered Generation", "Developer-Friendly", "Drop-In Form UI"].map((title, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="p-8 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition backdrop-blur"
              >
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-white/70">
                  {i === 0 && "Instantly build structured schemas using natural language."}
                  {i === 1 && "Output optimized for real production applications."}
                  {i === 2 && "Auto-renders clean, modern UI from your schema."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-white/50">
        © 2025 FormForge – All rights reserved.
      </footer>
    </div>
  );
}
