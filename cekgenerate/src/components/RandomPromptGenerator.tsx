import { useState, useEffect } from 'react';
import {
  getRandomPrompts,
  getCategories,
  getHighScorePrompts,
  getTrendingPrompts,
  analyzePromptForSales,
  PromptTemplate,
} from '../utils/randomPrompts';

interface RandomPromptGeneratorProps {
  onSelectPrompt: (prompt: string, style: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function RandomPromptGenerator({
  onSelectPrompt,
  isOpen,
  onClose,
}: RandomPromptGeneratorProps) {
  const [prompts, setPrompts] = useState<PromptTemplate[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAnalysis, setShowAnalysis] = useState<string | null>(null);
  const categories = getCategories();

  useEffect(() => {
    if (isOpen) {
      refreshPrompts();
    }
  }, [isOpen, selectedCategory]);

  const refreshPrompts = () => {
    let newPrompts: PromptTemplate[];
    switch (selectedCategory) {
      case 'trending':
        newPrompts = getTrendingPrompts().slice(0, 6);
        break;
      case 'high-score':
        newPrompts = getHighScorePrompts(90).slice(0, 6);
        break;
      case 'all':
        newPrompts = getRandomPrompts(6);
        break;
      default:
        newPrompts = getRandomPrompts(6);
    }
    setPrompts(newPrompts);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 95) return '🔥 Hot!';
    if (score >= 90) return '⭐ Excellent';
    if (score >= 80) return '👍 Good';
    if (score >= 70) return '📊 Average';
    return '💡 Needs work';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-purple-50 to-pink-50">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span className="text-3xl">🎲</span> Random Prompt Generator
            </h2>
            <p className="text-gray-600 mt-1">
              High-converting prompts optimized for Adobe Stock sales
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/50 rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Category Filter */}
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                  : 'bg-white text-gray-700 hover:bg-purple-50 border border-gray-200'
              }`}
            >
              🎲 Random All
            </button>
            <button
              onClick={() => setSelectedCategory('trending')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === 'trending'
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                  : 'bg-white text-gray-700 hover:bg-orange-50 border border-gray-200'
              }`}
            >
              🔥 Trending Now
            </button>
            <button
              onClick={() => setSelectedCategory('high-score')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === 'high-score'
                  ? 'bg-green-600 text-white shadow-lg shadow-green-200'
                  : 'bg-white text-gray-700 hover:bg-green-50 border border-gray-200'
              }`}
            >
              ⭐ Top Sellers
            </button>
            <div className="w-px bg-gray-300 mx-2 hidden sm:block" />
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                    : 'bg-white text-gray-700 hover:bg-indigo-50 border border-gray-200'
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
          <button
            onClick={refreshPrompts}
            className="mt-3 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Shuffle Prompts
          </button>
        </div>

        {/* Prompts Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prompts.map((prompt) => (
              <div
                key={prompt.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all group"
              >
                {/* Card Header */}
                <div className="p-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{prompt.categoryIcon}</span>
                      <div>
                        <span className="text-sm font-medium text-gray-900">{prompt.category}</span>
                        {prompt.trending && (
                          <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full font-medium">
                            🔥 Trending
                          </span>
                        )}
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(prompt.salesScore)}`}>
                      {prompt.salesScore}% {getScoreLabel(prompt.salesScore)}
                    </div>
                  </div>
                </div>

                {/* Prompt Content */}
                <div className="p-4">
                  <p className="text-gray-800 text-sm leading-relaxed mb-4">
                    "{prompt.prompt}"
                  </p>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {prompt.keywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4">
                    <div>
                      <span className="font-medium">Target:</span> {prompt.targetAudience}
                    </div>
                    <div>
                      <span className="font-medium">Use for:</span> {prompt.useCase}
                    </div>
                    <div>
                      <span className="font-medium">Style:</span>{' '}
                      <span className="capitalize">{prompt.style.replace('_', ' ')}</span>
                    </div>
                  </div>

                  {/* Analysis Toggle */}
                  <button
                    onClick={() => setShowAnalysis(showAnalysis === prompt.id ? null : prompt.id)}
                    className="text-xs text-purple-600 hover:text-purple-800 font-medium flex items-center gap-1 mb-3"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    {showAnalysis === prompt.id ? 'Hide Analysis' : 'Show Sales Analysis'}
                  </button>

                  {/* Analysis Panel */}
                  {showAnalysis === prompt.id && (
                    <div className="bg-purple-50 rounded-lg p-3 mb-4 text-xs">
                      <AnalysisPanel prompt={prompt.prompt} />
                    </div>
                  )}

                  {/* Action Button */}
                  <button
                    onClick={() => {
                      onSelectPrompt(prompt.prompt, prompt.style);
                      onClose();
                    }}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Use This Prompt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Tips */}
        <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-100">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div className="text-sm text-amber-800">
              <span className="font-semibold">Pro Tip for Adobe Stock:</span> Images with people, 
              technology themes, and business concepts tend to sell best. Add specific lighting 
              details and emotional context to increase appeal!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisPanel({ prompt }: { prompt: string }) {
  const analysis = analyzePromptForSales(prompt);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'A': return 'bg-green-100 text-green-800 border-green-300';
      case 'B': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'C': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'Very High': return 'text-emerald-600';
      case 'High': return 'text-green-600';
      case 'Medium': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-3">
      {/* Score & Grade */}
      <div className="flex items-center justify-between pb-2 border-b border-purple-200">
        <div className="flex items-center gap-2">
          <span className="font-medium text-purple-800">Sales Potential</span>
          <span className={`px-2 py-0.5 rounded text-xs font-bold ${getGradeColor(analysis.grade)}`}>
            Grade: {analysis.grade}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full font-bold ${
          analysis.score >= 90 ? 'bg-green-200 text-green-800' :
          analysis.score >= 80 ? 'bg-blue-200 text-blue-800' :
          'bg-yellow-200 text-yellow-800'
        }`}>
          {analysis.score}/100
        </span>
      </div>

      {/* Estimated Demand */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-purple-700">📈 Estimated Demand:</span>
        <span className={`font-semibold ${getDemandColor(analysis.estimatedDemand)}`}>
          {analysis.estimatedDemand}
        </span>
      </div>

      {/* Insights */}
      {analysis.insights.length > 0 && (
        <div className="space-y-1 text-sm">
          <p className="font-medium text-purple-800">✨ Strengths:</p>
          {analysis.insights.map((insight, idx) => (
            <p key={idx} className="text-purple-700 pl-2">{insight}</p>
          ))}
        </div>
      )}

      {/* Best Selling Seasons */}
      {analysis.bestSellingSeasons.length > 0 && (
        <div className="text-sm">
          <p className="font-medium text-purple-800">📅 Best Selling Seasons:</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {analysis.bestSellingSeasons.map((season, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs">
                {season}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Competitor Analysis */}
      <div className="bg-indigo-50 rounded-lg p-2 text-sm">
        <p className="font-medium text-indigo-800">🎯 Market Insight:</p>
        <p className="text-indigo-700">{analysis.competitorAnalysis}</p>
      </div>

      {/* Suggestions */}
      {analysis.suggestedImprovements.length > 0 && (
        <div className="space-y-1 pt-2 border-t border-purple-200 text-sm">
          <p className="font-medium text-purple-800">💡 Suggestions:</p>
          {analysis.suggestedImprovements.map((suggestion, idx) => (
            <p key={idx} className="text-purple-600 pl-2">{suggestion}</p>
          ))}
        </div>
      )}

      {/* Category Matches */}
      {analysis.matchingCategories.length > 0 && (
        <div className="pt-2 border-t border-purple-200">
          <p className="font-medium text-purple-800 text-sm">📂 Category Matches:</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {analysis.matchingCategories.map((cat, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-purple-200 text-purple-800 rounded-full text-xs">
                {cat}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
