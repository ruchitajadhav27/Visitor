import { useState, useEffect } from 'react';
import logo from '../assets/logo.png'; 
import logo2 from '../assets/logo2.png'; 

export default function Splash() {
  const [stage, setStage] = useState('white');

  useEffect(() => {
    // 1. White Stage (1s)
    const timer1 = setTimeout(() => setStage('static-gradient'), 1000);
    // 2. Transition to 3rd screen (Starts at 3s)
    const timer2 = setTimeout(() => setStage('final-animate'), 2000); 

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div 
      className={`relative min-h-screen w-full flex flex-col items-center justify-center transition-all duration-1000 overflow-hidden font-Montserrat ${
        stage === 'white' 
          ? 'bg-white' 
          : stage === 'static-gradient'
            ? 'bg-gradient-to-b from-[#FF6929] to-[#B53600]' 
            : 'bg-[#0F172A]'
      }`}
    >
      
      {/* LOGO WRAPPER - Responsive Scale for Mobile S */}
      <div className={`flex flex-col items-center -mt-10 transition-all duration-[1500ms] ease-in-out ${
        stage === 'final-animate' 
          ? '-translate-y-[22vh] sm:-translate-y-[18vh] scale-[0.55] sm:scale-[0.65]' 
          : 'translate-y-0 scale-100'
      }`}>
        
        {/* LOGO CONTAINER */}
        <div className={`relative w-32 h-32 sm:w-40 sm:h-40 md:w-50 md:h-50 transition-all duration-[1500ms] ${
          stage === 'white' ? 'opacity-0' : 'opacity-100'
        }`}>
          <img 
            src={logo2} 
            alt="Logo" 
            className={`w-full h-full object-contain transition-all ease-in-out ${
              stage === 'final-animate' 
                ? 'brightness-100 invert-0 duration-[1500ms] delay-[500ms]' 
                : 'brightness-0 invert duration-0'
            }`} 
          />
        </div>

        {/* 2nd SCREEN TEXT - MeetIn */}
        <div className={`mt-2 transition-opacity duration-[1000ms] ${
          stage === 'static-gradient' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-white tracking-tight">
            MeetIn
          </h1>
        </div>
      </div>

    {/* 3rd SCREEN CONTENT - Fades in as logo moves up */}
      <div className={`absolute inset-x-0 transition-all duration-[1200ms] delay-700 flex flex-col items-center text-center px-8 ${
        stage === 'final-animate' 
          /* I changed bottom-[8vh] to bottom-[38vh] to push everything up */
          ? 'opacity-100 translate-y-0 bottom-[30vh] sm:bottom-[15vh] md:bottom-[24vh]' 
          : 'opacity-0 translate-y-20 bottom-0 pointer-events-none'
      }`}>
        
        <h2 className="text-3xl md:text-6xl font-bold text-white tracking-tight leading-tight">
          Welcome to MeetIn
        </h2>
        
        <p className="text-slate-500 mt-1 mb-2 md:mb-0 text-sm md:text-xl font-medium">
          Your gate to Smart management
        </p>

        <button className="
          /* Responsive margin-top to prevent overlap on small screens */
          mt-28 sm:mt-30 md:mt-20  
          bg-[#E25A45] hover:bg-[#d14d3a] active:scale-95 text-white w-full 
          max-w-[280px] sm:max-w-[300px] md:max-w-[350px] py-3.5 md:py-4.5 rounded-2xl font-bold text-lg md:text-xl transition-all shadow-xl
        ">
          Get Started
        </button>
        
        <p className="text-white/40 mt-6 md:mt-8 text-xs md:text-sm">
          Already have an account? <span className="text-white font-bold cursor-pointer hover:underline">Log In</span>
        </p>
      </div>

    </div>
  );
}