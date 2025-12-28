
import React, { useState, useMemo, useEffect } from 'react';
import { 
  MAIN_QUESTIONS, 
  FUZZY_QUESTIONS, 
  SCALE_MAP, 
  AXES_ORDER, 
  AXIS_X_THRESHOLD 
} from './constants.ts';
import { Step, Axis, QuizScores } from './types.ts';
import { getStaticTypeData } from './typeData.ts';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('home');
  const [layer1Answers, setLayer1Answers] = useState<Record<number, number>>({});
  const [layer2Answers, setLayer2Answers] = useState<Record<string, number>>({});
  const [currentLayer1Index, setCurrentLayer1Index] = useState(0);
  const [unresolvedAxes, setUnresolvedAxes] = useState<Axis[]>([]);
  const [currentLayer2Index, setCurrentLayer2Index] = useState(0);
  const [viewingCode, setViewingCode] = useState<string | null>(null);

  const calculateScores = (l1: Record<number, number>, l2: Record<string, number>): QuizScores => {
    const s: QuizScores = { S_I: 0, O_C: 0, D_S: 0, F_R: 0, A_E: 0 };
    MAIN_QUESTIONS.forEach(q => s[q.axis] += (l1[q.id] || 0) * q.weight);
    
    Object.keys(l2).forEach(axisKey => {
      const axis = axisKey as Axis;
      s[axis] += (l2[axisKey] === 3 ? 10 : -10);
    });
    return s;
  };

  const generatedCode = useMemo(() => {
    const scores = calculateScores(layer1Answers, layer2Answers);
    const p1 = scores['S_I'] >= 0 ? 'I' : 'S';
    const isS = scores['D_S'] >= 0;
    const p2 = !isS ? 'O' : (p1 === 'S' ? 'I' : 'S');
    const p3 = scores['O_C'] >= 0 ? 'C' : 'D';
    const p4 = scores['F_R'] >= 0 ? 'R' : 'F';
    const p5 = scores['A_E'] >= 0 ? 'E' : 'A';
    return `${p1}${p2}${p3}${p4}${p5}`;
  }, [layer1Answers, layer2Answers]);

  const diagnosisData = useMemo(() => {
    const activeCode = viewingCode || generatedCode;
    return getStaticTypeData(activeCode);
  }, [viewingCode, generatedCode]);

  const handleLayer1Answer = (val: number) => {
    const qId = MAIN_QUESTIONS[currentLayer1Index].id;
    const nextAnswers = { ...layer1Answers, [qId]: val };
    setLayer1Answers(nextAnswers);

    if (currentLayer1Index < MAIN_QUESTIONS.length - 1) {
      setCurrentLayer1Index(prev => prev + 1);
    } else {
      const scores = calculateScores(nextAnswers, {});
      const pending: Axis[] = AXES_ORDER.filter(axis => Math.abs(scores[axis]) < AXIS_X_THRESHOLD);

      if (pending.length === 0) {
        setStep('result');
      } else {
        setUnresolvedAxes(pending);
        setStep('layer2');
      }
    }
  };

  const handleLayer2Answer = (val: number) => {
    const axis = unresolvedAxes[currentLayer2Index];
    const nextLayer2Answers = { ...layer2Answers, [axis]: val };
    setLayer2Answers(nextLayer2Answers);

    if (currentLayer2Index < unresolvedAxes.length - 1) {
      setCurrentLayer2Index(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  const handleNavigateToType = (targetCode: string) => {
    setViewingCode(targetCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetViewing = () => {
    setViewingCode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 min-h-screen flex flex-col justify-center">
      {step === 'home' && (
        <div className="text-center space-y-12 animate-fade-in">
          <div className="relative inline-block">
            <div className="absolute -inset-10 bg-indigo-500/10 blur-[120px] rounded-full"></div>
            <div className="relative w-32 h-32 bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 rounded-[2.5rem] flex items-center justify-center shadow-2xl mx-auto">
              <i className="fas fa-heart text-6xl text-white"></i>
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter text-white leading-tight">
              フェチ沼診断
            </h1>
            <p className="text-slate-400 leading-relaxed text-xl max-w-lg mx-auto font-light">
              あなたの深層心理に刻まれた「反復の形式」を特定し、<br/>
              逃れられない愛着の構造を可視化します。
            </p>
          </div>
          <button 
            onClick={() => setStep('layer1')}
            className="w-full max-w-sm mx-auto py-7 bg-white text-slate-950 font-black rounded-3xl shadow-2xl transition-all transform hover:scale-[1.05] active:scale-95 text-2xl tracking-[0.2em] uppercase"
          >
            診断を開始する
          </button>
        </div>
      )}

      {(step === 'layer1' || step === 'layer2') && (
        <div className="animate-fade-in space-y-10">
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-xs font-black text-indigo-400 uppercase tracking-[0.4em]">
                {step === 'layer1' ? 'Structural Inquiry' : 'X-Resolution Matrix'}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {step === 'layer1' ? `${currentLayer1Index + 1} / ${MAIN_QUESTIONS.length}` : `${currentLayer2Index + 1} / ${unresolvedAxes.length}`}
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full transition-all duration-700 ease-out" 
                style={{ width: `${step === 'layer1' ? ((currentLayer1Index + 1) / MAIN_QUESTIONS.length) * 100 : ((currentLayer2Index + 1) / unresolvedAxes.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="glass-panel p-14 rounded-[3.5rem] min-h-[250px] flex items-center justify-center text-center border-white/5 shadow-inner">
            <p className="text-2xl md:text-3xl font-bold leading-relaxed text-slate-100">
              {step === 'layer1' ? MAIN_QUESTIONS[currentLayer1Index].text : FUZZY_QUESTIONS[unresolvedAxes[currentLayer2Index]].text}
            </p>
          </div>

          <div className="grid gap-3">
            {step === 'layer1' ? (
              Object.entries(SCALE_MAP).map(([label, val]) => (
                <button
                  key={label}
                  onClick={() => handleLayer1Answer(val)}
                  className="w-full p-6 glass-panel hover:bg-white text-slate-300 hover:text-slate-950 text-left rounded-2xl transition-all duration-300 border border-white/5 font-bold flex items-center justify-between"
                >
                  <span className="text-lg">{label}</span>
                  <i className="fas fa-chevron-right"></i>
                </button>
              ))
            ) : (
              <div className="grid grid-cols-2 gap-6">
                <button 
                  onClick={() => handleLayer2Answer(3)}
                  className="py-10 bg-indigo-600/10 hover:bg-indigo-600 border border-indigo-500/30 rounded-[2.5rem] text-indigo-300 hover:text-white font-black transition-all shadow-lg uppercase tracking-widest"
                >
                  YES
                </button>
                <button 
                  onClick={() => handleLayer2Answer(-3)}
                  className="py-10 bg-rose-600/10 hover:bg-rose-600 border border-rose-500/30 rounded-[2.5rem] text-rose-300 hover:text-white font-black transition-all shadow-lg uppercase tracking-widest"
                >
                  NO
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 'result' && diagnosisData && (
        <div className="animate-fade-in space-y-16 pb-32">
          {viewingCode && viewingCode !== generatedCode && (
            <button 
              onClick={handleResetViewing}
              className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-2xl flex items-center space-x-2 animate-bounce"
            >
              <i className="fas fa-arrow-left"></i>
              <span>自分の診断結果に戻る</span>
            </button>
          )}

          <div className="text-center space-y-8 pt-12">
            <div className="inline-flex items-center space-x-3 px-8 py-3 bg-white/5 border border-white/10 rounded-full">
              <span className="text-indigo-400 text-xs font-black tracking-[0.5em] uppercase">Identity Code</span>
              <span className="text-white text-sm font-mono font-bold tracking-widest">{diagnosisData.mbtiCode}</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter filter drop-shadow-[0_0_50px_rgba(99,102,241,0.5)]">
              {diagnosisData.typeName}
            </h1>
          </div>

          <div className="glass-panel p-12 md:p-16 rounded-[4rem] space-y-24 border-white/5 shadow-2xl">
             <div className="p-10 bg-indigo-500/10 rounded-[3rem] border border-indigo-500/20 italic text-2xl text-center prose-text shadow-inner">
                "{diagnosisData.quote}"
             </div>

             <div className="space-y-20">
                <section className="relative pl-12 border-l-2 border-indigo-500/30">
                  <div className="absolute top-0 -left-[1.25rem] w-10 h-10 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    <i className="fas fa-search-plus text-sm"></i>
                  </div>
                  <h3 className="text-indigo-400 text-2xl md:text-4xl font-black tracking-tight mb-6">フェチ沼タイプの総論</h3>
                  <p className="prose-text text-xl md:text-2xl opacity-90">{diagnosisData.overview}</p>
                </section>
                
                <section className="relative pl-12 border-l-2 border-indigo-500/30">
                  <div className="absolute top-0 -left-[1.25rem] w-10 h-10 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    <i className="fas fa-fingerprint text-sm"></i>
                  </div>
                  <h3 className="text-indigo-400 text-2xl md:text-4xl font-black tracking-tight mb-6">フェチ沼タイプの核心</h3>
                  <p className="prose-text text-xl md:text-2xl opacity-90">{diagnosisData.core}</p>
                </section>
                
                <section className="relative pl-12 border-l-2 border-rose-500/30">
                  <div className="absolute top-0 -left-[1.25rem] w-10 h-10 rounded-full bg-slate-950 border-2 border-rose-500 flex items-center justify-center text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]">
                    <i className="fas fa-sync text-sm"></i>
                  </div>
                  <h3 className="text-rose-400 text-2xl md:text-4xl font-black tracking-tight mb-6">フェチ沼の構造</h3>
                  <p className="prose-text text-xl md:text-2xl opacity-90">{diagnosisData.swampStructure}</p>
                </section>
             </div>
          </div>

          <div className="space-y-12 pt-8">
            <h2 className="text-5xl font-black text-white px-8 tracking-tighter uppercase opacity-50">Relational Dynamics</h2>
            <div className="space-y-10">
              <div className="glass-panel p-12 rounded-[3.5rem] border-l-8 border-rose-500/40 border-white/5">
                <h3 className="text-rose-400 text-xl font-black tracking-[0.2em] mb-10 flex items-center">
                  <span className="mr-6">あなたが沼る相手</span> <span className="flex-grow h-[1px] bg-rose-500/20"></span>
                </h3>
                <div className="space-y-12">
                  {diagnosisData.sinkDetails.map((s, i) => (
                    <div key={i} className="group">
                      <button 
                        onClick={() => handleNavigateToType(s.typeCode)}
                        className="text-left block w-full group focus:outline-none"
                      >
                        <h4 className="text-4xl font-black text-white mb-4 group-hover:text-rose-400 transition-colors flex items-baseline">
                          <span className="border-b-4 border-transparent group-hover:border-rose-500/50 pb-1">{s.name}</span>
                          <span className="text-xs font-mono opacity-40 ml-4">[{s.typeCode}]</span>
                        </h4>
                      </button>
                      <p className="prose-text text-lg border-t border-white/5 pt-4 opacity-80">{s.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-12 rounded-[3.5rem] border-l-8 border-indigo-500/40 border-white/5">
                <h3 className="text-indigo-400 text-xl font-black tracking-[0.2em] mb-10 flex items-center">
                  <span className="mr-6">あなたに沼ってくる相手</span> <span className="flex-grow h-[1px] bg-indigo-500/20"></span>
                </h3>
                <div className="space-y-12">
                  {diagnosisData.sourceDetails.map((s, i) => (
                    <div key={i} className="group">
                      <button 
                        onClick={() => handleNavigateToType(s.typeCode)}
                        className="text-left block w-full group focus:outline-none"
                      >
                        <h4 className="text-4xl font-black text-white mb-4 group-hover:text-indigo-400 transition-colors flex items-baseline">
                          <span className="border-b-4 border-transparent group-hover:border-indigo-500/50 pb-1">{s.name}</span>
                          <span className="text-xs font-mono opacity-40 ml-4">[{s.typeCode}]</span>
                        </h4>
                      </button>
                      <p className="prose-text text-lg border-t border-white/5 pt-4 opacity-80">{s.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="w-full py-10 glass-panel hover:bg-white text-slate-400 hover:text-slate-900 rounded-[3.5rem] text-sm font-black tracking-[0.7em] uppercase transition-all duration-700 shadow-2xl border border-white/10"
          >
            Restart Analysis
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
