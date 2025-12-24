// components/FAQSection.tsx
'use client';

import { useState } from 'react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First FAQ open by default

  const faqs = [
    {
      id: 1,
      question: 'How does this work?',
      answer: 'Yet bed any for assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment. Our process involves initial consultation, detailed planning, expert execution, and post-project support.'
    },
    {
      id: 2,
      question: 'Are there any additional fees?',
      answer: 'We believe in transparent pricing. All costs are discussed upfront during the quotation phase. There are no hidden fees or surprise charges. Any additional work requested beyond the original scope will be discussed and approved by you before proceeding.'
    },
    {
      id: 3,
      question: 'How can I get started?',
      answer: 'Getting started is simple! Contact us through our website, email, or phone. We\'ll schedule a free consultation to understand your requirements, provide initial recommendations, and prepare a detailed project proposal tailored to your needs.'
    },
    {
      id: 4,
      question: 'What features do you offer and what not?',
      answer: 'We offer comprehensive MEP engineering services including HVAC design, electrical systems, plumbing solutions, fire protection, and sustainable engineering. We specialize in commercial, industrial, and large residential projects. We do not handle small residential repairs or non-engineering construction work.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6">
            Have any questions?
          </h2>
          <p className="text-lg text-gray-600">
            We are here to help.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 md:px-8 md:py-6 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-20"
                aria-expanded={openIndex === index}
              >
                <div className="flex items-center gap-4">
                  {/* Question Number */}
                  <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {index + 1}
                  </div>
                  
                  {/* Question */}
                  <h3 className="text-lg md:text-xl font-bold text-black">
                    {faq.question}
                  </h3>
                </div>

                {/* Toggle Icon */}
                <div className="flex-shrink-0 ml-4">
                  <svg
                    className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              {/* Answer */}
              <div
                className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? 'max-h-96 pb-6 md:pb-8 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pl-14 pr-4">
                  <div className="border-l-2 border-gray-200 pl-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-8">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:info@contrivers.com"
                className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 rounded-lg font-bold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Us
              </a>
              
              <a
                href="tel:+923001234567"
                className="inline-flex items-center justify-center bg-white text-black border-2 border-black px-8 py-3.5 rounded-lg font-bold hover:bg-black hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;