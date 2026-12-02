import { useState } from 'react';
import './FAQ.css';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is Evostackr and what does the studio do?',
    answer:
      'Evostackr is an independent software studio. We build and operate our own utilities while taking on custom web applications, Android systems, multi-tenant SaaS backends, and Google Play closed testing tracks for clients.',
  },
  {
    id: 'faq-2',
    question: 'What software products has Evostackr engineered and launched?',
    answer:
      'Evostackr operates four core products: SMS Campaign Manager (a native Android Dual-SIM bulk dispatch engine), WhatsApp Past Member Extractor (a browser utility for exporting historical WhatsApp Web group members), 24IDChat (an anonymous messaging platform with 24-hour disposable identities), and TempEmailFree (an instant disposable inbox with OTP detection), alongside EvoEdu Pro in our software store.',
  },
  {
    id: 'faq-3',
    question: 'How does the Google Play Closed Testing service work?',
    answer:
      'We assign 20 verified opt-in human testers to your Android closed track for 14+ continuous days to meet Google Play Console requirements. You receive daily device feedback, WhatsApp and email coordination, and production review preparation for a flat ₹1,245 INR.',
  },
  {
    id: 'faq-4',
    question: 'What custom software engineering capabilities do you offer?',
    answer:
      'We build custom web apps with React 19, TypeScript, and Vite, native Android apps using persistent Foreground Services and Room SQLite, cloud APIs, real-time WebSocket services, and workflow automation tools.',
  },
  {
    id: 'faq-5',
    question: 'Do I own 100% of the source code and commercial rights?',
    answer:
      'Yes. Every custom client build includes full commercial ownership and complete source code handover via private Git repositories, with zero vendor lock-in or ongoing runtime licensing fees.',
  },
  {
    id: 'faq-6',
    question: 'How does Evostackr build differently from conventional agencies?',
    answer:
      'We write typed, maintainable code instead of assembling WordPress themes or slow template builders. Every build ships with clean architectural boundaries and verified Core Web Vitals.',
  },
  {
    id: 'faq-7',
    question: 'How does your project pricing and milestone model work?',
    answer:
      'Every project uses fixed deliverables and milestone-based pricing agreed upfront. You can generate an instant estimate with our 4-step quote configurator before booking a kickoff call.',
  },
  {
    id: 'faq-8',
    question: 'How can we hire Evostackr or collaborate on an engineering project?',
    answer:
      'Generate an instant estimate with the quote configurator above, message our engineering team on WhatsApp (+91 62028 50596), or email support@evostackr.in with your scope and timeline.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="faq section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq__layout">
          {/* Left Column */}
          <div className="faq__sidebar">
            <h2 id="faq-heading" className="faq__title">
              Frequently asked <br />
              questions
            </h2>
          </div>

          {/* Right Column: Clean Accordion */}
          <div className="faq__list" role="region" aria-label="Frequently Asked Questions">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.id}
                  className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq__question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-btn-${item.id}`}
                  >
                    <span className="faq__question-text">{item.question}</span>
                    <span className="faq__indicator" aria-hidden="true">
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${item.id}`}
                    className="faq__answer-wrapper"
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    style={{ maxHeight: isOpen ? '360px' : '0px' }}
                  >
                    <div className="faq__answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
