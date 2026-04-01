import { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Check, X, ExternalLink, Shield, Zap, Database, Sparkles, AlertTriangle } from 'lucide-react';
import { cn } from '../utils/cn';

export interface ApiKeys {
  openai: string;
  stability: string;
  leonardo: string;
  replicate: string;
  custom: {
    baseUrl: string;
    apiKey: string;
    modelName: string;
  };
}

export interface ApiProvider {
  id: keyof ApiKeys;
  name: string;
  icon: React.ReactNode;
  description: string;
  website: string;
  docsUrl: string;
  color: string;
  models: string[];
  pricing: string;
}

const API_PROVIDERS: ApiProvider[] = [
  {
    id: 'openai',
    name: 'OpenAI DALL-E',
    icon: <Sparkles className="w-5 h-5" />,
    description: 'DALL-E 3 produces the highest quality images with excellent prompt understanding.',
    website: 'https://platform.openai.com',
    docsUrl: 'https://platform.openai.com/docs/api-reference/images',
    color: 'from-green-500 to-emerald-600',
    models: ['dall-e-3', 'dall-e-2'],
    pricing: '~$0.04-0.08/image',
  },
  {
    id: 'stability',
    name: 'Stability AI',
    icon: <Zap className="w-5 h-5" />,
    description: 'Stable Diffusion XL offers fast generation with extensive style control.',
    website: 'https://platform.stability.ai',
    docsUrl: 'https://platform.stability.ai/docs/api-reference',
    color: 'from-purple-500 to-violet-600',
    models: ['stable-diffusion-xl-1024-v1-0', 'stable-diffusion-3-medium'],
    pricing: '~$0.02-0.04/image',
  },
  {
    id: 'leonardo',
    name: 'Leonardo AI',
    icon: <Database className="w-5 h-5" />,
    description: 'Leonardo AI provides fine-tuned models optimized for creative assets.',
    website: 'https://leonardo.ai',
    docsUrl: 'https://docs.leonardo.ai',
    color: 'from-blue-500 to-indigo-600',
    models: ['leonardo-vision-xl', 'leonardo-phoenix'],
    pricing: '~150 free/day, then paid',
  },
  {
    id: 'replicate',
    name: 'Replicate',
    icon: <Shield className="w-5 h-5" />,
    description: 'Run open-source models like Flux, SDXL, and more via a unified API.',
    website: 'https://replicate.com',
    docsUrl: 'https://replicate.com/docs',
    color: 'from-orange-500 to-red-600',
    models: ['black-forest-labs/flux-schnell', 'stability-ai/sdxl'],
    pricing: 'Pay per second of GPU time',
  },
];

interface ApiSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (keys: ApiKeys) => void;
  currentKeys: ApiKeys;
}

export default function ApiSettings({ isOpen, onClose, onSave, currentKeys }: ApiSettingsProps) {
  const [activeTab, setActiveTab] = useState<keyof ApiKeys>('openai');
  const [apiKeys, setApiKeys] = useState<ApiKeys>(currentKeys);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [selectedModel, setSelectedModel] = useState<Record<string, string>>({
    openai: 'dall-e-3',
    stability: 'stable-diffusion-xl-1024-v1-0',
    leonardo: 'leonardo-vision-xl',
    replicate: 'black-forest-labs/flux-schnell',
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setApiKeys(currentKeys);
  }, [currentKeys, isOpen]);

  const toggleShowKey = (key: string) => {
    setShowKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    // Save to localStorage
    localStorage.setItem('pro-image-gen-api-keys', JSON.stringify(apiKeys));
    localStorage.setItem('pro-image-gen-models', JSON.stringify(selectedModel));
    await new Promise(resolve => setTimeout(resolve, 500));
    onSave(apiKeys);
    setSaveStatus('saved');
    setTimeout(() => {
      setSaveStatus('idle');
      onClose();
    }, 800);
  };

  const handleReset = () => {
    const emptyKeys: ApiKeys = {
      openai: '',
      stability: '',
      leonardo: '',
      replicate: '',
      custom: { baseUrl: '', apiKey: '', modelName: '' },
    };
    setApiKeys(emptyKeys);
    localStorage.removeItem('pro-image-gen-api-keys');
    localStorage.removeItem('pro-image-gen-models');
  };

  const hasAnyKey = Object.values(apiKeys).some(v => {
    if (typeof v === 'string') return v.length > 0;
    return v.apiKey.length > 0;
  });

  if (!isOpen) return null;

  const activeProvider = API_PROVIDERS.find(p => p.id === activeTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <Key className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">API Configuration</h2>
              <p className="text-xs text-gray-500">Connect your AI providers for real image generation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Provider Tabs */}
        <div className="px-6 pt-4 border-b border-gray-100">
          <div className="flex gap-1 overflow-x-auto pb-0 scrollbar-hide">
            {API_PROVIDERS.map(provider => (
              <button
                key={provider.id}
                onClick={() => setActiveTab(provider.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-sm font-medium transition-all whitespace-nowrap border-b-2",
                  activeTab === provider.id
                    ? "border-gray-900 text-gray-900 bg-gray-50"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50"
                )}
              >
                <span className={cn(
                  "w-6 h-6 rounded-md bg-gradient-to-br flex items-center justify-center text-white",
                  provider.color
                )}>
                  {provider.icon}
                </span>
                {provider.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeProvider && (
            <div className="space-y-5">
              {/* Provider Info */}
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-3">{activeProvider.description}</p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <span className="px-2 py-1 bg-white rounded-md border border-gray-200 text-gray-600">
                    💰 {activeProvider.pricing}
                  </span>
                  <a
                    href={activeProvider.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-1 bg-white rounded-md border border-gray-200 text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    Website <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={activeProvider.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-1 bg-white rounded-md border border-gray-200 text-purple-600 hover:text-purple-700 flex items-center gap-1"
                  >
                    API Docs <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Model Selection */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Model
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProvider.models.map(model => (
                    <button
                      key={model}
                      onClick={() => setSelectedModel(prev => ({ ...prev, [activeTab]: model }))}
                      className={cn(
                        "px-3 py-2.5 rounded-lg border text-sm text-left transition-all",
                        selectedModel[activeTab] === model
                          ? "border-gray-900 bg-gray-50 text-gray-900 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {selectedModel[activeTab] === model && (
                          <Check className="w-4 h-4 text-gray-900" />
                        )}
                        <span className="truncate">{model}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* API Key Input */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  API Key
                </label>
                <div className="relative">
                  <input
                    type={showKeys[activeTab] ? 'text' : 'password'}
                    value={apiKeys[activeTab] as string}
                    onChange={e => setApiKeys(prev => ({ ...prev, [activeTab]: e.target.value }))}
                    placeholder={`Enter your ${activeProvider.name} API key...`}
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 outline-none transition-all text-sm font-mono"
                  />
                  <button
                    onClick={() => toggleShowKey(activeTab)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showKeys[activeTab] ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Your API key is stored locally in your browser and never sent to our servers.
                </p>
              </div>

              {/* How to get API key */}
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <h4 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  How to get your API key
                </h4>
                <ol className="text-xs text-blue-800 space-y-1.5 list-decimal list-inside">
                  <li>Visit <a href={activeProvider.website} target="_blank" rel="noopener noreferrer" className="underline font-medium">{activeProvider.website}</a></li>
                  <li>Create an account or sign in</li>
                  <li>Navigate to API Keys / Developer section</li>
                  <li>Generate a new API key</li>
                  <li>Copy and paste it above</li>
                </ol>
              </div>

              {/* Connection Test */}
              {(apiKeys[activeTab] as string)?.length > 0 && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm text-green-700 font-medium">
                    API key detected — {selectedModel[activeTab]}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50">
          <div className="flex items-center justify-between">
            <button
              onClick={handleReset}
              className="text-sm text-gray-500 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Reset All Keys
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">
                {hasAnyKey ? `${Object.values(apiKeys).filter(v => typeof v === 'string' && v.length > 0).length} provider(s) configured` : 'No API keys configured'}
              </span>
              <button
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className={cn(
                  "px-6 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2",
                  saveStatus === 'saved'
                    ? "bg-green-600 text-white"
                    : saveStatus === 'saving'
                    ? "bg-gray-300 text-gray-500 cursor-wait"
                    : "bg-gray-900 text-white hover:bg-gray-800"
                )}
              >
                {saveStatus === 'saving' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : saveStatus === 'saved' ? (
                  <>
                    <Check className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Save Configuration
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
