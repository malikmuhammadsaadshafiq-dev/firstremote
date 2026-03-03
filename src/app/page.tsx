'use client';

import { useState } from 'react';

export default function Home() {
  // ScamRisk Algorithm State
  const [scamInput, setScamInput] = useState('');
  const [scamLoading, setScamLoading] = useState(false);
  const [scamError, setScamError] = useState<string | null>(null);
  const [scamResult, setScamResult] = useState<any>(null);

  // TrueEntry Filter State
  const [entryInput, setEntryInput] = useState('');
  const [entryLoading, setEntryLoading] = useState(false);
  const [entryError, setEntryError] = useState<string | null>(null);
  const [entryResult, setEntryResult] = useState<any>(null);

  // Company DNA Profiles State
  const [companyInput, setCompanyInput] = useState('');
  const [companyLoading, setCompanyLoading] = useState(false);
  const [companyError, setCompanyError] = useState<string | null>(null);
  const [companyResult, setCompanyResult] = useState<any>(null);

  // Application Command Center State
  const [appInput, setAppInput] = useState('');
  const [appLoading, setAppLoading] = useState(false);
  const [appError, setAppError] = useState<string | null>(null);
  const [appResult, setAppResult] = useState<any>(null);

  const handleScamCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setScamLoading(true);
    setScamError(null);
    try {
      const res = await fetch('/api/scamrisk-algorithm-automated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: scamInput, options: {} }),
      });
      if (!res.ok) throw new Error('Analysis failed');
      const data = await res.json();
      setScamResult(data);
    } catch (err) {
      setScamError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setScamLoading(false);
    }
  };

  const handleEntrySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setEntryLoading(true);
    setEntryError(null);
    try {
      const res = await fetch('/api/trueentry-filter-ai-curated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: entryInput, options: {} }),
      });
      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();
      setEntryResult(data);
    } catch (err) {
      setEntryError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setEntryLoading(false);
    }
  };

  const handleCompanyLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setCompanyLoading(true);
    setCompanyError(null);
    try {
      const res = await fetch('/api/company-dna-profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: companyInput, options: {} }),
      });
      if (!res.ok) throw new Error('Lookup failed');
      const data = await res.json();
      setCompanyResult(data);
    } catch (err) {
      setCompanyError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setCompanyLoading(false);
    }
  };

  const handleAppTracker = async (e: React.FormEvent) => {
    e.preventDefault();
    setAppLoading(true);
    setAppError(null);
    try {
      const res = await fetch('/api/application-command-center', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: appInput, options: {} }),
      });
      if (!res.ok) throw new Error('Tracking failed');
      const data = await res.json();
      setAppResult(data);
    } catch (err) {
      setAppError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setAppLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">FirstRemote</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop cannot distinguish legitimate remote jobs from payment-fraud</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Zero-experience job seekers (students, stay-at-home parents, career switchers) looking for their first legitimate online income who immediate need for income without commuting costs</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Zero-experience job seekers (students, stay-at-home parents, career switchers) looking for their first legitimate online income</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Cannot distinguish legitimate remote jobs from payment-fraud schemes</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">ScamRisk Algorithm: Automated domain analysis + payment-term scanning that flags 'pay to work' schemes and MLM traps with 0-100 legitimacy scores</h3>
            <p className="text-slate-400 text-sm">Streamline your workflow with scamrisk algorithm: automated domain analysis + payment-term scanning that flags 'pay to work' schemes and mlm traps with 0-100 legitimacy scores.</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">TrueEntry Filter: AI-curated feed that excludes 'entry-level' jobs requiring 2+ years experience, showing only no-experience-required positions</h3>
            <p className="text-slate-400 text-sm">Streamline your workflow with trueentry filter: ai-curated feed that excludes 'entry-level' jobs requiring 2+ years experience, showing only no-experience-required positions.</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">Company DNA Profiles: Aggregated Glassdoor + BBB + Trustpilot ratings with visual 'red flag' badges for vague descriptions or missing contact info</h3>
            <p className="text-slate-400 text-sm">Streamline your workflow with company dna profiles: aggregated glassdoor + bbb + trustpilot ratings with visual 'red flag' badges for vague descriptions or missing contact info.</p>
          </div>
        </div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16">
        <div className="bg-slate-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">FirstRemote</h2>
          <p className="text-slate-300 mb-6">Curated entry-level remote job board with real-time scam detection and company verification for first-time online worker</p>
          
          <div className="space-y-8">
            {/* ScamRisk Tool */}
            <div className="border border-slate-700 rounded-xl p-6 bg-slate-900">
              <h3 className="text-lg font-semibold text-indigo-400 mb-4">ScamRisk Algorithm Check</h3>
              <form onSubmit={handleScamCheck} className="space-y-4">
                <input
                  type="text"
                  value={scamInput}
                  onChange={(e) => setScamInput(e.target.value)}
                  placeholder="Enter domain or job listing to analyze..."
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  required
                />
                <button
                  type="submit"
                  disabled={scamLoading}
                  className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 text-white font-medium"
                >
                  {scamLoading ? 'Analyzing...' : 'Check Legitimacy'}
                </button>
              </form>
              {scamError && <p className="mt-4 text-red-400 text-sm">{scamError}</p>}
              {scamResult && (
                <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-600">
                  <h4 className="font-semibold text-white mb-2">Analysis Result:</h4>
                  <pre className="text-xs text-slate-300 overflow-auto">{JSON.stringify(scamResult, null, 2)}</pre>
                </div>
              )}
            </div>

            {/* TrueEntry Tool */}
            <div className="border border-slate-700 rounded-xl p-6 bg-slate-900">
              <h3 className="text-lg font-semibold text-indigo-400 mb-4">TrueEntry Filter</h3>
              <form onSubmit={handleEntrySearch} className="space-y-4">
                <input
                  type="text"
                  value={entryInput}
                  onChange={(e) => setEntryInput(e.target.value)}
                  placeholder="Enter job search criteria..."
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  required
                />
                <button
                  type="submit"
                  disabled={entryLoading}
                  className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 text-white font-medium"
                >
                  {entryLoading ? 'Searching...' : 'Find Entry-Level Jobs'}
                </button>
              </form>
              {entryError && <p className="mt-4 text-red-400 text-sm">{entryError}</p>}
              {entryResult && (
                <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-600">
                  <h4 className="font-semibold text-white mb-2">Curated Results:</h4>
                  <pre className="text-xs text-slate-300 overflow-auto">{JSON.stringify(entryResult, null, 2)}</pre>
                </div>
              )}
            </div>

            {/* Company DNA Tool */}
            <div className="border border-slate-700 rounded-xl p-6 bg-slate-900">
              <h3 className="text-lg font-semibold text-indigo-400 mb-4">Company DNA Profile Lookup</h3>
              <form onSubmit={handleCompanyLookup} className="space-y-4">
                <input
                  type="text"
                  value={companyInput}
                  onChange={(e) => setCompanyInput(e.target.value)}
                  placeholder="Enter company name..."
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  required
                />
                <button
                  type="submit"
                  disabled={companyLoading}
                  className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 text-white font-medium"
                >
                  {companyLoading ? 'Looking up...' : 'Get Company Profile'}
                </button>
              </form>
              {companyError && <p className="mt-4 text-red-400 text-sm">{companyError}</p>}
              {companyResult && (
                <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-600">
                  <h4 className="font-semibold text-white mb-2">Company Analysis:</h4>
                  <pre className="text-xs text-slate-300 overflow-auto">{JSON.stringify(companyResult, null, 2)}</pre>
                </div>
              )}
            </div>

            {/* Application Command Center */}
            <div className="border border-slate-700 rounded-xl p-6 bg-slate-900">
              <h3 className="text-lg font-semibold text-indigo-400 mb-4">Application Command Center</h3>
              <form onSubmit={handleAppTracker} className="space-y-4">
                <input
                  type="text"
                  value={appInput}
                  onChange={(e) => setAppInput(e.target.value)}
                  placeholder="Enter application details or company name..."
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  required
                />
                <button
                  type="submit"
                  disabled={appLoading}
                  className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 text-white font-medium"
                >
                  {appLoading ? 'Processing...' : 'Track Application'}
                </button>
              </form>
              {appError && <p className="mt-4 text-red-400 text-sm">{appError}</p>}
              {appResult && (
                <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-600">
                  <h4 className="font-semibold text-white mb-2">Application Status:</h4>
                  <pre className="text-xs text-slate-300 overflow-auto">{JSON.stringify(appResult, null, 2)}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}