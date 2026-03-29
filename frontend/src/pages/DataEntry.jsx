import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mic, MicOff, Send, Loader2, Info } from 'lucide-react';

const DataEntry = () => {
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    // Setup Web Speech API for multilingual support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      // You can set to 'hi-IN' or 'mr-IN' for Hindi/Marathi, or let the browser detect
      rec.lang = 'en-US'; 
      
      rec.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          currentTranscript += transcript;
        }
        setText(prev => prev + ' ' + currentTranscript.trim());
      };
      
      rec.onerror = (event) => {
        console.error("Speech Recognition Error", event.error);
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, []);

  const toggleListening = () => {
    if (!recognition) return alert('Speech Recognition API not supported in this browser.');
    
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
    setIsListening(!isListening);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setFeedback(null);
    try {
      const response = await axios.post('http://localhost:5000/api/data', { text });
      setFeedback({ type: 'success', message: 'Successfully captured and structured by AI.' });
      setText('');
    } catch (error) {
      console.error(error);
      setFeedback({ type: 'error', message: 'Failed to process data.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Data Entry Portal</h1>
        <p className="text-gray-400">Capture unstructured field reports using text or multingual voice input.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            
            {/* Ambient recording glow */}
            {isListening && (
              <div className="absolute inset-0 bg-rose-500/5 animate-pulse pointer-events-none"></div>
            )}

            <form onSubmit={handleSubmit} className="relative z-10">
              <label className="block text-sm font-medium text-gray-300 mb-2">Unstructured Field Report</label>
              
              <div className="relative">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="e.g. 'There are roughly 120 people stranded near the East River without any medical supplies. We have 2 nurses on standby but need more resources...'"
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-4 min-h-[200px] text-gray-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none shadow-inner"
                />
                
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`absolute bottom-4 right-4 p-3 rounded-full shadow-lg transition-all ${
                    isListening 
                      ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/40' 
                      : 'bg-white/10 text-gray-400 hover:bg-indigo-500 hover:text-white'
                  }`}
                  title="Toggle Voice Input"
                >
                  {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
              </div>

              <div className="mt-6 flex justify-between items-center">
                <div className="text-sm text-gray-500 flex items-center gap-2">
                  <Info size={16} /> Gemini AI will structure and evaluate priority automatically.
                </div>
                <button
                  type="submit"
                  disabled={loading || !text.trim()}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                  <span>{loading ? 'Processing via AI...' : 'Submit to AI Engine'}</span>
                </button>
              </div>

              {feedback && (
                <div className={`mt-4 p-3 rounded-lg text-sm flex items-center border ${feedback.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                  {feedback.message}
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-2xl">
            <h3 className="font-medium text-white mb-4">How it works</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xs mt-0.5">1</div>
                <p>Speak or type any unstructured information from the field.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs mt-0.5">2</div>
                <p>Gemini AI extracts location, needs, urgency, and identifies missing intel.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 font-bold text-xs mt-0.5">3</div>
                <p>The system calculates a mathematical priority score via <code>(people × urgency) / resources</code>.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs mt-0.5">4</div>
                <p>View the structured results instantly on the Dashboard.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataEntry;
