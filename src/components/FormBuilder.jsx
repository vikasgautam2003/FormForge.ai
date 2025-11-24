import React, { useState } from 'react';

export default function FormBuilder({ formSchema }) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!formSchema) return null;

  const copySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(formSchema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportSchema = () => {
    const blob = new Blob([JSON.stringify(formSchema, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      `${formSchema?.title?.replace(/\s+/g, '_').toLowerCase() || 'form'}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-10">

      <div className="p-10 rounded-3xl bg-white/[0.07] backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
        <h2 className="text-4xl font-extrabold tracking-tight text-white mb-10">
          <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
            {formSchema.title}
          </span>
        </h2>

        <div className="space-y-8">
          {formSchema.fields.map((field, index) => (
            <div key={index} className="space-y-2">
              <label className="text-sm font-semibold text-white/70">
                {field.label}
              </label>

              {field.type === 'select' ? (
                <select className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400">
                  {field.options?.map((opt, i) => (
                    <option key={i} value={opt} className="text-black">
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="mt-10 w-full py-4 rounded-xl bg-yellow-400 text-black font-bold text-lg hover:bg-yellow-300 active:scale-[0.98] transition"
        >
          Submit
        </button>
      </div>

      <div className="flex gap-4 relative">
        <button
          onClick={copySchema}
          className="flex-1 py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition relative"
        >
          {copied ? "Copied!" : "Copy Schema"}
        </button>

        <button
          onClick={exportSchema}
          className="flex-1 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition relative"
        >
          {downloaded ? "Downloaded!" : "Export JSON"}
        </button>
      </div>
    </div>
  );
}
