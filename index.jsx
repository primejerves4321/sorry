export default function SorryPakhiWebsite() { const slides = [ // Cinematic romantic slides { title: "I’m Sorry, Pakhi 🐼💖", text: "My little panda... I know I hurt you. I was stubborn, careless, and I made you worried. I truly regret everything.", }, { title: "I Know I Was Wrong 🥺", text: "I know I made mistakes. I was stubborn and careless even after you warned me. You cared for me deeply, and instead of understanding your worries, I hurt you. I truly regret it.", }, { title: "Our Memory 📸", text: "Every moment with you is special to me.", image: "file_0000000096a472099d3b259c2492ed40", }, { title: "Our Song 🎶", text: "Bura na mano baat ka... ❤️", music: true, }, { title: "My Promise To You 🌸", text: "I promise I will never repeat these mistakes again. I will listen to you properly, care about your feelings, and never make you this worried again.", }, { title: "Why You Are So Special To Me 💖", text: "Because you stayed, cared, worried, loved, and understood me even when I was difficult. Your love feels like peace to me, Pakhi.", }, { title: "Will You Forgive Me, My Pakhi? 🐼💖", text: "I know sorry cannot fix everything instantly, but I truly want to become better for you. Please give this stupid boy one more chance.", }, { title: "A Letter For You 💌", text: "Dear Pakhi,

I never wanted to become the reason behind your tears or anger. I know I acted carelessly and ignored the things you told me not to do. At that time I didn’t understand how much you were worrying about me. But now I realize your anger came from love and care.

I am truly sorry for hurting your heart. You are precious to me in ways I cannot fully explain. Your presence makes my days softer, brighter, and peaceful.

I know I cannot erase my mistakes with just words, but I promise I will try to become better little by little. I never want to lose someone as special as you.

No matter how angry you are right now, I will still wait patiently because I love you so much.

— Yours, always 💖", }, ];

return ( <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-gray-100 scroll-smooth relative"> {/* Floating Hearts */} <div className="fixed inset-0 overflow-hidden pointer-events-none z-0"> {[...Array(25)].map((_, i) => ( <div key={i} className="absolute text-pink-300 opacity-30 animate-bounce" style={{ top: ${Math.random() * 100}%, left: ${Math.random() * 100}%, fontSize: ${Math.random() * 20 + 10}px, animationDuration: ${Math.random() * 5 + 4}s, }} > 💖 </div> ))} </div>

{/* Entry Screen */}
  <section className="snap-start min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

    <div className="relative z-10 max-w-3xl bg-white/10 backdrop-blur-2xl p-12 rounded-[40px] border border-white/20 shadow-[0_0_100px_rgba(255,255,255,0.15)]">
      <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-400 via-purple-300 to-pink-200 bg-clip-text text-transparent animate-pulse leading-tight">
        Only Pakhi Can Enter 🐼💖
      </h1>

      <p className="mt-8 text-xl md:text-2xl text-gray-200 leading-loose">
        This little world was made only for you... with love, regret, and hope.
      </p>

      <button
        className="mt-10 px-10 py-5 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-xl font-semibold shadow-2xl hover:scale-105 transition duration-500"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        Enter, My Panda 🐼
      </button>
    </div>
  </section>
  {slides.map((slide, index) => (
    <section
      key={index}
      className="snap-start min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden bg-black/10"
    >
      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: ${Math.random() * 100}%,
              left: ${Math.random() * 100}%,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl bg-white/10 backdrop-blur-2xl p-10 rounded-[40px] shadow-[0_0_100px_rgba(255,255,255,0.15)] border border-white/20 animate-fadeIn hover:scale-[1.01] transition duration-700">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-400 bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl animate-pulse">
          {slide.title}
        </h1>

        <p className="text-xl md:text-2xl leading-loose text-gray-100 max-w-3xl mx-auto tracking-wide animate-pulse">
          {slide.text}
        </p>

        {slide.image && (
          <div className="mt-10 flex justify-center">
            <img
              src={slide.image}
              alt="memory"
              className="w-[320px] md:w-[450px] rounded-[30px] shadow-[0_0_50px_rgba(255,192,203,0.7)] border-4 border-white hover:scale-105 transition duration-700"
            />
          </div>
        )}

        {index === 1 && (
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <img
              src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"
              alt="love"
              className="rounded-3xl shadow-2xl h-40 object-cover hover:scale-105 transition duration-700"
            />
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
              alt="couple"
              className="rounded-3xl shadow-2xl h-40 object-cover hover:scale-105 transition duration-700"
            />
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop"
              alt="romantic"
              className="rounded-3xl shadow-2xl h-40 object-cover hover:scale-105 transition duration-700"
            />
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
              alt="cute"
              className="rounded-3xl shadow-2xl h-40 object-cover hover:scale-105 transition duration-700"
            />
          </div>
        )}

        {slide.music && (
          <div className="mt-10">
            <iframe
              className="w-full max-w-2xl h-[315px] rounded-[30px] mx-auto shadow-2xl"
              src="https://www.youtube.com/embed/prYPG-05udg?start=44"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}
      </div>

      {index === slides.length - 1 && (
        <div className="relative z-10 mt-12">
          <p className="text-2xl md:text-4xl text-pink-200 italic leading-loose mb-10 animate-pulse">
            “No matter how angry you are...<br/>I’ll still love you forever, Pakhi.”
          </p>
        <div className="mt-10 flex flex-col md:flex-row gap-6 z-10">
          <button
            onClick={() => alert('YAYYY 💖 Pakhi forgave you!')}
            className="px-8 py-4 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-lg font-semibold shadow-xl transition duration-300"
          >
            I forgive you & giving you another chance 💕
          </button>

          <button
            onClick={() => alert('It’s okay... give her some more time ❤️')}
            className="px-8 py-4 rounded-full bg-gray-700 hover:bg-black text-white text-lg font-semibold shadow-xl transition duration-300"
          >
            I’m still angry 😤
          </button>
        </div>
      )}

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

      <div className="absolute bottom-6 text-pink-500 animate-bounce text-lg z-10 tracking-widest">
        ✨ Scroll Through Our Story ✨
      </div>
    </section>
  ))}
</div>

); }
