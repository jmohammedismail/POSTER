import React from 'react';
import { PosterSection } from './components/PosterSection';
import { MathBlock } from './components/MathBlock';
import { CompressionDemo } from './components/CompressionDemo';
import { ChatPresenter } from './components/ChatPresenter';
import { 
  PROJECT_TITLE, 
  PROJECT_AUTHORS, 
  PROJECT_INSTITUTION,
  PROJECT_ABSTRACT,
  PROJECT_METHODOLOGY,
  PROJECT_CONCLUSION 
} from './constants';
import { Activity, Database, Cpu, Image as ImageIcon } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-200 p-4 md:p-8 font-sans">
      
      {/* Poster Container */}
      <main className="max-w-7xl mx-auto bg-white shadow-2xl overflow-hidden rounded-xl border border-gray-300">
        
        {/* Header */}
        <header className="bg-poster-primary text-white p-8 text-center border-b-8 border-poster-accent">
          <h1 className="text-3xl md:text-5xl font-bold font-serif mb-4 leading-tight uppercase">
            {PROJECT_TITLE}
          </h1>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 text-blue-100">
            <p className="text-xl font-semibold">{PROJECT_AUTHORS}</p>
            <span className="hidden md:inline">•</span>
            <p className="text-lg italic">{PROJECT_INSTITUTION}</p>
          </div>
        </header>

        {/* Poster Grid */}
        <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Column 1: Intro & Theory */}
          <div className="flex flex-col gap-6">
            <PosterSection title="Abstract">
              <p className="text-justify mb-4">{PROJECT_ABSTRACT}</p>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-poster-primary">
                <h4 className="font-bold text-poster-primary flex items-center gap-2 mb-2">
                  <Activity size={18}/> Key Objective
                </h4>
                <p className="text-sm">
                  Preserve essential visual features while minimizing storage via low-rank matrix approximation.
                </p>
              </div>
            </PosterSection>

            <PosterSection title="Theory: Linear Algebra">
              <p className="mb-2">We treat the image as a matrix <span className="font-serif italic">A</span>. The correlation between features is captured by the covariance-like matrix:</p>
              <MathBlock label="Covariance Matrix" formula={<span>C = A<sup>T</sup>A</span>} />
              
              <p className="mb-2">We then calculate eigenvalues <span className="font-serif italic">λ</span> and eigenvectors <span className="font-serif italic">V</span>. The reconstruction uses the top <span className="font-serif italic">k</span> components:</p>
              <MathBlock label="Reconstruction" formula={<span>A<sub>k</sub> = A V<sub>k</sub> V<sub>k</sub><sup>T</sup></span>} />
            </PosterSection>
          </div>

          {/* Column 2: Methodology & Simulation */}
          <div className="flex flex-col gap-6">
            <PosterSection title="Methodology Flow">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-poster-accent text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-bold">Image to Matrix</h4>
                    <p className="text-sm text-gray-600">Convert grayscale image to 2D array intensities.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-poster-accent text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-bold">Decomposition</h4>
                    <p className="text-sm text-gray-600">Compute eigenvectors of the covariance matrix.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-poster-accent text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h4 className="font-bold">Selection</h4>
                    <p className="text-sm text-gray-600">Keep top <span className="italic">k</span> vectors with largest eigenvalues.</p>
                  </div>
                </li>
              </ul>
            </PosterSection>

            <PosterSection title="Interactive Simulation">
              <p className="mb-4 text-sm text-gray-600">
                Adjust the slider below to observe how the value of <span className="italic font-bold">k</span> affects image reconstruction quality (visual approximation).
              </p>
              <CompressionDemo />
            </PosterSection>
          </div>

          {/* Column 3: Results & Conclusion */}
          <div className="flex flex-col gap-6">
            <PosterSection title="Results Analysis">
               <div className="space-y-4">
                 <div className="bg-gray-50 p-3 rounded border border-gray-200">
                    <h4 className="font-bold text-poster-text mb-1">k = 5 to 20</h4>
                    <p className="text-sm">Significant blurring. Only major contrast boundaries (sky vs ground, coat silhouette) are preserved. High compression ratio.</p>
                 </div>
                 <div className="bg-gray-50 p-3 rounded border border-gray-200">
                    <h4 className="font-bold text-poster-text mb-1">k = 50</h4>
                    <p className="text-sm">Reconstruction is nearly identical to original. Fine details emerge. Optimal balance point found in MATLAB trials.</p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="text-center p-2 bg-blue-100 rounded">
                        <div className="text-2xl font-bold text-poster-primary">2.56:1</div>
                        <div className="text-xs uppercase font-semibold text-gray-500">Comp. Ratio</div>
                    </div>
                    <div className="text-center p-2 bg-blue-100 rounded">
                        <div className="text-2xl font-bold text-poster-primary">98%</div>
                        <div className="text-xs uppercase font-semibold text-gray-500">Visual Fidelity</div>
                    </div>
                 </div>
               </div>
            </PosterSection>

            <PosterSection title="Applications & Conclusion">
              <p className="text-sm mb-4">{PROJECT_CONCLUSION}</p>
              <h4 className="font-bold text-sm uppercase text-gray-500 mb-2">Real-world Impact</h4>
              <div className="grid grid-cols-2 gap-2">
                 <div className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 transition-colors">
                    <Cpu size={20} className="text-poster-accent"/>
                    <span className="text-xs font-semibold">Machine Learning (PCA)</span>
                 </div>
                 <div className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 transition-colors">
                    <Database size={20} className="text-poster-accent"/>
                    <span className="text-xs font-semibold">Mobile Storage</span>
                 </div>
                 <div className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 transition-colors">
                    <Activity size={20} className="text-poster-accent"/>
                    <span className="text-xs font-semibold">Medical Imaging</span>
                 </div>
                 <div className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 transition-colors">
                    <ImageIcon size={20} className="text-poster-accent"/>
                    <span className="text-xs font-semibold">Satellite Data</span>
                 </div>
              </div>
            </PosterSection>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="bg-gray-100 text-center p-4 text-xs text-gray-500 border-t">
          <p>Generated via React & Tailwind CSS • Research based on MATLAB Simulation</p>
        </footer>
      </main>

      {/* AI Presenter Chat */}
      <ChatPresenter />
    </div>
  );
};

export default App;