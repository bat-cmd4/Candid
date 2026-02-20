export default function WhatIsCandid() {
  return (
    <section id="what" className="px-20 py-28 bg-white scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}
        <h2 className="text-4xl font-bold bg-gradient-to-r from-[#f95bf6] via-[#532cf9] to-[#03f7eb] bg-clip-text text-transparent">
          What is CANDID?
        </h2>

        <p className="mt-3 text-gray-500 text-lg">
          How does the CANDID study work?
        </p>

        {/* TEXT BOX */}
        <div className="mt-10 p-8 rounded-2xl border border-[#532cf950] bg-white shadow-sm">
          <p className="text-gray-600 leading-relaxed">
            As an{" "}
            <span className="font-semibold text-gray-800">
              observational study
            </span>{" "}
            (and not interventional), participants are followed over several
            months during which they continue to receive their{" "}
            <span className="font-semibold text-gray-800">
              usual medications and specific care
            </span>
            .
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Participants with{" "}
            <span className="font-semibold text-gray-800">
              CDKL5 Deficiency Disorder (CDD)
            </span>{" "}
            and their parents complete an initial clinic visit at their
            preferred site, referred to as the{" "}
            <span className="font-semibold text-gray-800">baseline visit</span>.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            All subsequent study visits are conducted either{" "}
            <span className="font-semibold text-gray-800">
              on-site in the clinic
            </span>{" "}
            or{" "}
            <span className="font-semibold text-gray-800">
              remotely by phone
            </span>
            .
          </p>

          <div className="mt-6 border-t border-[#f95bf650] pt-4 text-sm text-gray-500">
            The study is ongoing and planned for{" "}
            <span className="font-semibold text-gray-800">3 years</span>.
          </div>
        </div>

        {/* TIMELINE */}
        <div className="mt-16">
          <div className="relative h-3 rounded-full bg-gradient-to-r from-[#f95bf6] via-[#532cf9] to-[#03f7eb]">
            <svg
              className="absolute -right-3 top-1/2 -translate-y-1/2"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 5l8 7-8 7"
                stroke="#03f7eb"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Ticks */}
          <div className="mt-6 grid grid-cols-8 gap-2 text-sm text-gray-600">
            {["Baseline", "3", "6", "12", "18", "24", "30", "36"].map(
              (label, i) => (
                <div key={label} className="text-center">
                  <div className="mx-auto h-4 w-px bg-gray-300 mb-2" />
                  <div className={i === 0 ? "font-medium" : ""}>
                    {i === 0 ? label : `${label} months`}
                  </div>
                </div>
              ),
            )}
          </div>

          <div className="mt-2 grid grid-cols-8 gap-2 text-center text-xs text-gray-400">
            {["", "(remote)", "", "(remote)", "", "", "(remote)", ""].map(
              (t, idx) => (
                <div key={idx}>{t}</div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
