import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Send, MessageSquare } from "lucide-react";

const faqs = [
  {
    question: "What is your typical engagement model?",
    answer:
      "We primarily operate on a co-engineering retained model or milestone-based fixed agreements. Depending on the scale and complexity of the digital infrastructure, our technical directors map out a dedicated team protocol to ensure continuous alignment and delivery predictability.",
  },
  {
    question: "How do you handle intellectual property (IP)?",
    answer:
      "All core IP developed during our active milestones immediately transfers to the client construct. We operate under strict NDA and assign direct authorship rights once the build is fully compiled and handed over.",
  },
  {
    question: "Do you provide post-deployment telemetry and support?",
    answer:
      "Yes, our latency and payload ingestion matrices run continuously post-launch. We provide a stabilization phase followed by optional ongoing maintenance contracts to ensure the autonomous agents and user interfaces remain performant at scale.",
  },
  {
    question: "What technology stack do you specialize in?",
    answer:
      "We design robust, edge-ready applications utilizing React ecosystems, Next.js, and TypeScript on the client side, paired with Node.js, Python, or Go for server operations. We heavily integrate advanced AI models (like Gemini) directly into the server logic.",
  },
  {
    question: "How soon can we initiate a system compilation?",
    answer:
      "Once the preliminary inquiry is routed through our Dispatch System and green-lit, we typically undergo a two-week sprint zero to architect the system wireframes before active development commences.",
  },
];

interface FaqSectionProps {
  onInquirySubmit?: (inquiry: {
    name: string;
    email: string;
    company: string;
    projectBrief: string;
    budget: string;
  }) => void;
}

export function FaqSection({ onInquirySubmit }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAskForm, setShowAskForm] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectBrief: "I have a question that is not covered in the FAQ:\n\n",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.projectBrief) return;

    if (onInquirySubmit) {
      onInquirySubmit({
        name: formState.name,
        email: formState.email,
        company: "Individual/Not Provided",
        projectBrief: formState.projectBrief,
        budget: "TBD",
      });
    }
    setIsSubmitted(true);
    setTimeout(() => {
      setShowAskForm(false);
      setIsSubmitted(false);
      setFormState((prev) => ({
        ...prev,
        projectBrief: "I have a question that is not covered in the FAQ:\n\n",
      }));
    }, 3000);
  };

  return (
    <section className="py-20 lg:py-32 w-full bg-slate-50 border-t border-slate-200/60 transition-colors relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-xs font-mono font-bold text-sky-600 uppercase tracking-widest mb-2">
              09. FREQUENTLY ASKED INQUIRIES
            </div>
            <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
              System Guidelines & Clarifications
            </h2>
          </motion.div>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleOpen(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-display font-bold text-slate-900 text-lg sm:text-xl pr-8">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-shrink-0 text-sky-500 bg-sky-50 p-2 rounded-full"
                    >
                      {isOpen ? (
                        <Minus className="w-5 h-5" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                          <p className="font-sans text-slate-500 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Ask Question Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          {!showAskForm ? (
            <div className="flex flex-col items-center justify-center p-8 bg-sky-50/50 rounded-2xl border border-sky-100/50">
              <MessageSquare className="w-8 h-8 text-sky-400 mb-3" />
              <h3 className="text-lg font-display font-bold text-slate-900 mb-2">
                Question not covered?
              </h3>
              <p className="text-sm font-sans text-slate-500 mb-4 max-w-md">
                Our active dispatchers are on standby. Submit a detailed query
                and an agent will reply shortly.
              </p>
              <button
                onClick={() => setShowAskForm(true)}
                className="px-6 py-2.5 bg-slate-900 text-white text-sm font-mono font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <span>ASK A QUESTION</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-sky-100 shadow-[0_0_40px_rgba(56,189,248,0.1)] text-left"
            >
              {isSubmitted ? (
                <div className="py-8 text-center bg-green-50/50 rounded-xl border border-green-100">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-900 mb-1">
                    Signal Received
                  </h4>
                  <p className="text-sm text-slate-500 font-sans">
                    We will return your query within the next operations cycle.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                    <h4 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-sky-500" />
                      Inquiry Dispatch
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowAskForm(false)}
                      className="text-xs font-mono font-bold text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      [CANCEL]
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400 focus:bg-white transition-colors"
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase mb-1">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400 focus:bg-white transition-colors"
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase mb-1">
                      Specify Inquiry (Pre-filled)
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-400 focus:bg-white transition-colors custom-scrollbar"
                      value={formState.projectBrief}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          projectBrief: e.target.value,
                        }))
                      }
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-sky-500 text-white font-mono font-bold text-xs rounded-lg hover:bg-sky-600 transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    DISPATCH INQUIRY
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
