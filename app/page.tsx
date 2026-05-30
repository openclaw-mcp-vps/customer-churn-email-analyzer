export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Customer Success Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict Churn Before{" "}
          <span className="text-[#58a6ff]">Customers Leave</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          ChurnScan connects to Gmail or Outlook, scans support emails for
          negative sentiment and cancellation keywords, and surfaces at-risk
          customers with a churn risk score — so you can act before it&apos;s
          too late.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $18/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">
          Cancel anytime &middot; No credit card required to try
        </p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Gmail & Outlook OAuth",
            "Sentiment Analysis",
            "Churn Risk Scores",
            "Automated Alerts",
            "At-Risk Dashboard",
          ].map((f) => (
            <span
              key={f}
              className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-1.5 rounded-full"
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">
            Pro Plan
          </p>
          <p className="text-5xl font-bold text-white mb-1">
            $18
            <span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </p>
          <p className="text-[#6e7681] text-sm mb-6">Everything you need</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Connect Gmail & Outlook",
              "Unlimited email scans",
              "Real-time churn risk scores",
              "Keyword & sentiment detection",
              "At-risk customer dashboard",
              "Email alerts for high-risk accounts",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started — $18/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {[
            {
              q: "How does ChurnScan connect to my email?",
              a: "ChurnScan uses OAuth 2.0 to securely connect to Gmail or Outlook. We never store your email credentials — only the access token needed to read support threads.",
            },
            {
              q: "How is the churn risk score calculated?",
              a: "We combine sentiment analysis (negative tone, frustration signals) with keyword detection (\"cancel\", \"refund\", \"disappointed\", etc.) and email frequency patterns to produce a 0–100 risk score per customer.",
            },
            {
              q: "Can I cancel my subscription at any time?",
              a: "Yes. You can cancel anytime from your billing portal. Your access continues until the end of the billing period with no hidden fees.",
            },
          ].map(({ q, a }) => (
            <div
              key={q}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-6"
            >
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#6e7681] text-xs pb-8">
        &copy; {new Date().getFullYear()} ChurnScan. All rights reserved.
      </footer>
    </main>
  );
}
