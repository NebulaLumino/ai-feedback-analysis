'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function FeedbackAnalysisPage() {
  const [form, setForm] = useState({ feedback: '', themes: '', productArea: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate a thematic analysis report from the following product feedback:

**Raw Feedback:** ${form.feedback}
**Themes to Explore:** ${form.themes}
**Product Area:** ${form.productArea}

Include:
1. Executive summary of feedback themes
2. Theme clustering (group related feedback)
3. Sentiment scoring (positive, neutral, negative breakdown)
4. Top 5 actionable insights ranked by impact
5. Verbatim quotes supporting key themes
6. Prioritization matrix (impact vs. frequency)
7. Recommended next steps`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error analyzing feedback.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-2">AI Feedback Analysis Report Generator</h1>
        <p className="text-slate-400 mb-8">Generate thematic analysis from customer feedback with sentiment scoring and actionable insights</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Raw Customer Feedback</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-32" placeholder="Paste customer feedback quotes, survey responses, support tickets here..." value={form.feedback} onChange={e => setForm({ ...form, feedback: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Specific Themes to Explore</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Pricing, onboarding, feature gaps, customer support" value={form.themes} onChange={e => setForm({ ...form, themes: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Product Area</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Mobile app, Dashboard, Billing, Integrations" value={form.productArea} onChange={e => setForm({ ...form, productArea: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Analyzing Feedback...' : 'Generate Analysis Report'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-teal-300">Feedback Analysis</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your feedback analysis will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
