import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Smartphone, Gamepad2, CheckCircle, AlertCircle, ShieldCheck, Loader2 } from 'lucide-react';

// SEO Keywords Component
const SEOKeywords = () => (
  <div className="fixed bottom-0 left-0 w-full h-1 opacity-0 pointer-events-none overflow-hidden text-[1px]">
    animal company free RP generator 2026
    animal company RP generator 2026
    animal company research points generator 2026
    animal company free research points generator 2026
    animal company unlimited RP generator 2026
    animal company working RP generator 2026
    animal company no verification RP generator 2026
    animal company online RP generator 2026
    animal company legit RP generator 2026
    how to get free RP in animal company 2026
    animal company free RP 2026
    animal company RP promo codes 2026
    animal company working promo codes 2026
    animal company promo codes 2026
    animal company promo codes list 2026
    animal company new codes 2026
    animal company free company coins generator 2026
    animal company company coins generator 2026
    animal company free company coins 2026
    how to get free company coins in animal company 2026
    animal company coin generator 2026
    animal company unlimited currency generator 2026
    animal company free premium currency generator 2026
    animal company free rewards generator 2026
    animal company free skins generator 2026
    animal company free cosmetic generator 2026
    animal company free bundles generator 2026
    animal company free items generator 2026
    animal company hidden rewards generator 2026
    animal company free upgrades generator 2026
    animal company earn RP without paying 2026
    animal company no money RP method 2026
    animal company fastest way to get RP 2026
    animal company best RP farming method 2026
    animal company RP glitch 2026
    animal company unlimited RP 2026
    animal company get rich fast 2026
    animal company max RP method 2026
  </div>
);

// Types
type Platform = 'windows' | 'android' | 'ios' | 'xbox' | 'playstation';

// Assets
const ASSETS = {
  bg: "https://i.postimg.cc/8zpG416T/animal_company_no_verification_rp_generator_2026_1.webp",
  logo: "https://i.postimg.cc/kXF9WVB5/animal_company_working_rp_generator_2026_4.webp",
  nuts: "https://i.postimg.cc/L6M2qk4v/animal_company_free_research_points_generator_2026_2.webp"
};

// Main App Component
export default function App() {
  const [step, setStep] = useState<'landing' | 'nuts' | 'rp' | 'user' | 'loading' | 'verify'>('landing');
  const [selectedNuts, setSelectedNuts] = useState<number | null>(null);
  const [selectedRP, setSelectedRP] = useState<number | null>(null);
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [progress, setProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState('Initializing...');
  const [hasFailedOnce, setHasFailedOnce] = useState(false);
  const [showError, setShowError] = useState(false);

  // Loading Simulation Logic
  useEffect(() => {
    if (step === 'loading') {
      let interval: NodeJS.Timeout;
      
      const startLoading = () => {
        setProgress(0);
        setLoadingStatus('Connecting to Animal Company servers...');
        setShowError(false);
        
        interval = setInterval(() => {
          setProgress(prev => {
            // Slower random increment (0.2 to 0.8)
            const increment = Math.random() * 0.6 + 0.2;
            const newProgress = prev + increment;

            // Fail scenario
            if (!hasFailedOnce && newProgress >= 70 && newProgress < 71) {
              clearInterval(interval);
              setShowError(true);
              setLoadingStatus('Error: High traffic on server. Connection timed out.');
              return 70;
            }

            // Success scenario
            if (hasFailedOnce && newProgress >= 99) {
              clearInterval(interval);
              setLoadingStatus('Resources generated successfully. Verification required.');
              setTimeout(() => setStep('verify'), 2000); // Longer pause before verify
              return 99;
            }
            
            // Update status text based on progress with more steps
            if (newProgress > 5 && newProgress < 15) setLoadingStatus(`Handshaking with ${platform} servers...`);
            if (newProgress > 15 && newProgress < 30) setLoadingStatus(`Searching for user ${username}...`);
            if (newProgress > 30 && newProgress < 45) setLoadingStatus('Bypassing security firewall...');
            if (newProgress > 45 && newProgress < 60) setLoadingStatus('Injecting packets...');
            if (newProgress > 60 && newProgress < 75) setLoadingStatus('Modifying database values...');
            if (newProgress > 75 && newProgress < 90) setLoadingStatus('Encrypting transaction...');
            if (newProgress > 90) setLoadingStatus('Finalizing changes...');

            return newProgress > 99 ? 99 : newProgress;
          });
        }, 150); // Slower interval (150ms instead of 100ms)
      };

      startLoading();

      return () => clearInterval(interval);
    }
  }, [step, hasFailedOnce, username]);

  const handleRetry = () => {
    setHasFailedOnce(true);
    setShowError(false);
    setStep('loading'); // Re-trigger effect
  };

  const handleVerifyClick = () => {
    // Call the global function from the provided script
    // @ts-ignore
    if (window._cy) {
      // @ts-ignore
      window._cy();
    } else {
      console.warn('_cy function not found. Script might be blocked.');
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans text-white selection:bg-orange-500 selection:text-white">
      <SEOKeywords />
      
      {/* Background with Blur */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${ASSETS.bg})`,
          filter: 'blur(8px) brightness(0.4)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        
        {/* Floating Logo */}
        <motion.img 
          src={ASSETS.logo} 
          alt="Animal Company Logo" 
          className="mb-8 w-64 md:w-80 drop-shadow-[0_0_15px_rgba(255,165,0,0.5)]"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />

        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center"
            >
              <h1 className="mb-6 text-center text-4xl font-bold uppercase tracking-widest text-orange-500 drop-shadow-lg md:text-6xl">
                animala company rp generator 2026
              </h1>
              <p className="mb-8 text-center text-lg text-gray-300">
                Get free Nuts & RP instantly. No verification required.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep('nuts')}
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-red-600 px-12 py-4 text-xl font-bold uppercase tracking-wider text-white shadow-xl transition-all"
              >
                <span className="relative z-10">Start Injector</span>
                <div className="absolute inset-0 -z-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.button>
              
              {/* Hidden SEO Text Block */}
              <div className="absolute opacity-0 pointer-events-none h-1 w-1 overflow-hidden">
                <h1>animal company free RP generator 2026</h1>
                <h2>animal company RP generator 2026</h2>
                <h3>animal company research points generator 2026</h3>
                <p>animal company free research points generator 2026 animal company unlimited RP generator 2026 animal company working RP generator 2026 animal company no verification RP generator 2026 animal company online RP generator 2026 animal company legit RP generator 2026 how to get free RP in animal company 2026 animal company free RP 2026 animal company RP promo codes 2026 animal company working promo codes 2026 animal company promo codes 2026 animal company promo codes list 2026 animal company new codes 2026 animal company free company coins generator 2026 animal company company coins generator 2026 animal company free company coins 2026 how to get free company coins in animal company 2026 animal company coin generator 2026 animal company unlimited currency generator 2026 animal company free premium currency generator 2026 animal company free rewards generator 2026 animal company free skins generator 2026 animal company free cosmetic generator 2026 animal company free bundles generator 2026 animal company free items generator 2026 animal company hidden rewards generator 2026 animal company free upgrades generator 2026 animal company earn RP without paying 2026 animal company no money RP method 2026 animal company fastest way to get RP 2026 animal company best RP farming method 2026 animal company RP glitch 2026 animal company unlimited RP 2026 animal company get rich fast 2026 animal company max RP method 2026</p>
              </div>
            </motion.div>
          )}

          {step === 'nuts' && (
            <motion.div
              key="nuts"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-4xl rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur-xl"
            >
              <h2 className="mb-8 text-center text-3xl font-bold text-white">Select Amount of Nuts</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[10000, 25000, 50000, 999999].map((amount) => (
                  <motion.div
                    key={amount}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedNuts(amount);
                      setTimeout(() => setStep('rp'), 300);
                    }}
                    className="cursor-pointer flex flex-col items-center rounded-2xl border border-orange-500/30 bg-gradient-to-b from-gray-900 to-black p-6 shadow-lg transition-colors hover:border-orange-500 hover:bg-gray-800"
                  >
                    <img src={ASSETS.nuts} alt="Nuts" className="mb-4 h-24 w-24 object-contain drop-shadow-md" />
                    <span className="text-2xl font-bold text-orange-400">{amount.toLocaleString()}</span>
                    <span className="text-sm text-gray-400">Nuts</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'rp' && (
            <motion.div
              key="rp"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-4xl rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur-xl"
            >
              <h2 className="mb-8 text-center text-3xl font-bold text-white">Select Research Points (RP)</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[100, 250, 350, 500].map((amount) => (
                  <motion.div
                    key={amount}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedRP(amount);
                      setTimeout(() => setStep('user'), 300);
                    }}
                    className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-b from-gray-900 to-black p-8 shadow-lg transition-colors hover:border-blue-500 hover:bg-gray-800"
                  >
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                      <ShieldCheck size={40} />
                    </div>
                    <span className="text-3xl font-bold text-blue-400">{amount}</span>
                    <span className="text-sm text-gray-400">RP</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'user' && (
            <motion.div
              key="user"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur-xl"
            >
              <h2 className="mb-8 text-center text-3xl font-bold text-white">Player Details</h2>
              
              <div className="mb-8 space-y-4">
                <label className="block text-sm font-medium text-gray-300">Enter Username or ID</label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username / ID"
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-xl text-white placeholder-gray-500 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/50"
                  />
                </div>
              </div>

              <div className="mb-8">
                <label className="mb-4 block text-sm font-medium text-gray-300">Select Platform</label>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
                  {[
                    { id: 'windows', icon: Monitor, label: 'PC' },
                    { id: 'android', icon: Smartphone, label: 'Android' },
                    { id: 'ios', icon: Smartphone, label: 'iOS' },
                    { id: 'xbox', icon: Gamepad2, label: 'Xbox' },
                    { id: 'playstation', icon: Gamepad2, label: 'PS5' },
                  ].map((p) => (
                    <motion.button
                      key={p.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPlatform(p.id as Platform)}
                      className={`flex flex-col items-center justify-center rounded-xl border p-4 transition-all ${
                        platform === p.id
                          ? 'border-orange-500 bg-orange-500/20 text-orange-500'
                          : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      <p.icon size={24} className="mb-2" />
                      <span className="text-xs font-bold">{p.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (username && platform) {
                    setStep('loading');
                  }
                }}
                disabled={!username || !platform}
                className="w-full rounded-xl bg-gradient-to-r from-orange-600 to-red-600 py-4 text-xl font-bold uppercase text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Proceed
              </motion.button>
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-black/80 p-8 backdrop-blur-xl"
            >
              <div className="flex flex-col items-center text-center">
                {!showError ? (
                  <>
                    <div className="relative mb-8 h-32 w-32">
                      <svg className="h-full w-full animate-spin text-orange-500" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
                        {Math.floor(progress)}%
                      </div>
                    </div>
                    <h2 className="mb-2 text-2xl font-bold text-white animate-pulse">{loadingStatus}</h2>
                    <div className="mt-4 w-full overflow-hidden rounded-full bg-gray-700">
                      <motion.div 
                        className="h-2 bg-orange-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="mt-6 space-y-2 text-left text-sm font-mono text-green-400">
                      <p>{`> Connecting to ${platform} servers... OK`}</p>
                      {progress > 20 && <p>{`> Verifying username ${username}... OK`}</p>}
                      {progress > 40 && <p>{`> Generating ${selectedNuts?.toLocaleString()} Nuts... PENDING`}</p>}
                      {progress > 60 && <p>{`> Generating ${selectedRP} RP... PENDING`}</p>}
                    </div>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center"
                  >
                    <AlertCircle className="mb-4 h-20 w-20 text-red-500" />
                    <h2 className="mb-2 text-2xl font-bold text-red-500">Connection Failed</h2>
                    <p className="mb-6 text-gray-300">Error: High traffic on the server. Request timed out.</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleRetry}
                      className="rounded-xl bg-white px-8 py-3 text-lg font-bold text-black hover:bg-gray-200"
                    >
                      Try Again
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {step === 'verify' && (
            <motion.div
              key="verify"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md rounded-3xl border border-orange-500/50 bg-black/90 p-8 text-center backdrop-blur-xl shadow-[0_0_50px_rgba(249,115,22,0.3)]"
            >
              <CheckCircle className="mx-auto mb-6 h-20 w-20 text-green-500" />
              <h2 className="mb-4 text-3xl font-bold text-white">Almost Done!</h2>
              <p className="mb-8 text-gray-300">
                Automatic verification failed due to high bot traffic. Please verify manually to release your resources.
              </p>
              
              <div className="flex justify-center">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleVerifyClick}
                  className="cursor-pointer relative flex items-center justify-between rounded bg-[#f9f9f9] px-4 py-3 shadow-sm border border-[#d3d3d3] w-[300px] h-[74px]"
                >
                  <div className="flex items-center">
                    <div className="flex h-[28px] w-[28px] items-center justify-center rounded-[2px] border-[2px] border-[#c1c1c1] bg-white hover:border-[#b2b2b2]">
                       {/* Empty checkbox that gets checked on click (in a real app, but here it triggers the locker) */}
                    </div>
                    <span className="ml-3 text-[14px] font-medium text-black font-sans">I'm not a robot</span>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="h-8 w-8 opacity-50" />
                    <span className="text-[10px] text-[#555] mt-1">reCAPTCHA</span>
                    <div className="text-[8px] text-[#555]">
                      <span className="mr-1">Privacy</span>
                      <span>Terms</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <p className="mt-6 text-xs text-gray-500">
                Click the checkbox to verify you are human.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Copyright */}
      <div className="absolute bottom-4 w-full text-center text-xs text-white/20">
        © 2026 Animal Company Generators Inc. All rights reserved.
      </div>
    </div>
  );
}
