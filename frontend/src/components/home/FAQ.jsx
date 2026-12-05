import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    question: 'How do I know a product is genuinely handmade?',
    answer:
      'Every artisan is reviewed by our team — identity documents, workshop photos, and a sample of their craft. Each listing also carries a Craft Passport with a scannable QR code linking to the maker, their location, and their story. If something feels off, buyers can report a listing and our moderation team investigates.',
  },
  {
    question: 'What does the transparent price breakdown mean?',
    answer:
      'Every price is split into three honest parts: the artisan’s cut, the cost of materials, and our small platform fee. You can see the exact numbers on each product page and in the interactive demo above — no hidden middleman markup.',
  },
  {
    question: 'How long does shipping take?',
    answer:
      'Most handmade pieces are packed and dispatched within 2–4 business days. Orders inside Nepal usually arrive in 3–6 days, while international delivery takes 7–14 days depending on the destination and customs. You will receive tracking details as soon as your order leaves the workshop.',
  },
  {
    question: 'Can I return a product?',
    answer:
      'Yes. If a piece arrives damaged or is materially different from its listing, contact support within 7 days of delivery with photos. We will arrange a replacement or refund with the artisan. Because each item is handmade, tiny variations in colour and texture are part of its character.',
  },
  {
    question: 'How do artisans get paid?',
    answer:
      'Payments are released directly to the artisan after delivery is confirmed. There are no intermediaries holding the money, and the artisan’s cut is always shown up front. Fair, predictable income is the whole point.',
  },
  {
    question: 'How can I become a verified artisan?',
    answer:
      'Create an artisan account, share your craft story, and upload a few photos of your workshop and recent work. Our verification team reviews applications within 2–3 business days. Once approved, you can list products and start selling directly to buyers.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              isOpen
                ? 'border-accent/40 bg-white shadow-sm'
                : 'border-craft-200 bg-white/70 hover:border-craft-300'
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span
                  className={`text-sm font-semibold transition-colors sm:text-base ${
                    isOpen ? 'text-accent-700' : 'text-craft-900'
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 bg-accent text-white'
                      : 'bg-craft-100 text-craft-700'
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-craft-600 sm:px-6 sm:pb-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQ;
