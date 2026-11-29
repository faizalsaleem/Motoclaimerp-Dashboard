import React, { useState, useEffect } from 'react';
import { Globe, X, Check, Save } from 'lucide-react';
import { MasterItem } from '../../types';

interface TranslationModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MasterItem | null;
  onSaveTranslation: (itemId: string, langCode: string, name: string, content?: string) => void;
}

export const TranslationModal: React.FC<TranslationModalProps> = ({
  isOpen,
  onClose,
  item,
  onSaveTranslation,
}) => {
  const [hindiName, setHindiName] = useState('');
  const [hindiContent, setHindiContent] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (item) {
      setHindiName(item.translations?.hi?.name || '');
      setHindiContent(item.translations?.hi?.content || '');
      setSavedSuccess(false);
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const handleSave = () => {
    onSaveTranslation(item.id, 'hi', hindiName, hindiContent);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl shadow-2xl text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/60">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">Master Multilingual Translation</h3>
              <p className="text-xs text-slate-400">Item: <span className="text-cyan-300 font-mono font-semibold">{item.code}</span> • {item.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-xs">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 text-slate-300">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">English Default (System Primary)</p>
            <p className="font-bold text-sm text-white mt-1">{item.name}</p>
            {item.content && <p className="text-xs text-slate-400 mt-0.5">{item.content}</p>}
          </div>

          {/* Hindi Translation Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-200 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>हिन्दी अनुवाद (Hindi Name)</span>
              </label>
              <span className="text-[10px] text-slate-400 font-mono">lang: hi</span>
            </div>
            <input
              type="text"
              value={hindiName}
              onChange={e => setHindiName(e.target.value)}
              placeholder="e.g. अगला बम्पर कवर / मारुति सुजुकी..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              autoFocus
            />

            <div>
              <label className="font-bold text-slate-300 block mb-1">
                विस्तृत विवरण (Hindi Description / Content)
              </label>
              <textarea
                rows={3}
                value={hindiContent}
                onChange={e => setHindiContent(e.target.value)}
                placeholder="वैकल्पिक विवरण या रिपेयर नोट्स..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs font-medium focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/40 flex justify-between items-center">
          <span className="text-[11px] text-slate-400">
            Translations sync live to workshop platform and job card forms.
          </span>
          <div className="flex space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-semibold text-xs transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className={`px-5 py-2 rounded-xl font-bold text-xs shadow-lg transition flex items-center space-x-1.5 ${
                savedSuccess
                  ? 'bg-emerald-500 text-white'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-cyan-500/20'
              }`}
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Translation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
