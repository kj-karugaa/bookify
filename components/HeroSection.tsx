const HeroSection = () => {
  return (
    <main className="bg-[#fdf8f1]">
      {/* wrapper controls width + side padding; pt/mb controls spacing around hero */}
      <section className="wrapper pt-28 mb-10 md:mb-16">
        {/* keep your hero card styles here */}
        <div className="w-full bg-[#f7e9d3] rounded-2xl shadow-xl p-12 flex flex-col md:flex-row items-center gap-10">
          {/* Left */}
          <div className="flex-1 text-left">
            <h1 className="text-5xl font-extrabold leading-tight text-gray-900">Your Library</h1>
            <p className="mt-5 text-lg text-gray-800 leading-relaxed">
              Convert your books into interactive AI conversations.
              <br />
              Listen, learn, and discuss your favorite reads.
            </p>
            <button className="mt-8 inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-xl shadow-md hover:bg-gray-100 transition">
              + Add new book
            </button>
          </div>

          {/* Center */}
          <div className="flex-1 flex justify-center">
            <img
              src="/assets/hero-illustration.png"
              alt="Vintage books and globe"
              className="w-80 h-auto object-contain rounded-lg shadow-lg"
            />
          </div>

          {/* Right */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <div className="space-y-8">
                {[
                  { num: 1, title: "Upload PDF", desc: "Add your book file" },
                  { num: 2, title: "AI Processing", desc: "We analyze the content" },
                  { num: 3, title: "Voice Chat", desc: "Discuss with AI" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center text-base font-semibold text-gray-700">
                      {step.num}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};

export default HeroSection;