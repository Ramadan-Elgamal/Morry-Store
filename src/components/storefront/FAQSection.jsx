import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "How can I pay for my order?",
    answer: "We like to make paying easy. You can pay with Vodafone Cash from your phone, or you can choose Cash on Delivery and pay the driver when your games arrive at your door."
  },
  {
    question: "What kind of games do you sell?",
    answer: "We sell physical, fun, and safe games for kids. Right now, we have a great selection of puzzles, and we are always adding new things like building blocks and learning games."
  },
  {
    question: "How does shipping work?",
    answer: "We deliver the games straight to your home. When you buy a game, just give us your full name, phone number, and exact address. We will pack your order and send it to you quickly."
  },
  {
    question: "Do I need to make an account to buy a game?",
    answer: "No, you do not need an account. You can easily buy games as a guest. Just fill in your shipping details at checkout, and we will take care of the rest."
  },
  {
    question: "What if there is a problem with my order?",
    answer: "We want you and your child to be happy. If a game is missing a piece or arrives damaged, just call us or send us a message. We will work with you to fix the problem fast."
  }
]

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div 
      className="border border-[var(--morry-outline-variant)] rounded-2xl overflow-hidden mb-4 transition-all duration-300"
      style={{ 
        background: isOpen ? 'var(--morry-surface-lowest)' : 'transparent',
        boxShadow: isOpen ? 'var(--morry-shadow-sm)' : 'none'
      }}
    >
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <h3 
          className="font-bold text-lg pr-4" 
          style={{ 
            color: isOpen ? 'var(--morry-primary)' : 'var(--morry-on-surface)',
            fontFamily: 'Plus Jakarta Sans, sans-serif'
          }}
        >
          {faq.question}
        </h3>
        <div 
          className={`transform transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          <ChevronDown size={20} />
        </div>
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden`}
        style={{ 
          maxHeight: isOpen ? '300px' : '0px',
          opacity: isOpen ? 1 : 0
        }}
      >
        <div className="p-6 pt-0 text-base leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
          {faq.answer}
        </div>
      </div>
    </div>
  )
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-24" style={{ background: 'var(--morry-surface-container)' }}>
      <div className="morry-container">
        <div className="text-center mb-16">
          <h2
            className="font-extrabold mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            Frequently Asked Questions
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: 'var(--morry-on-surface-variant)' }}>
            Everything you need to know about buying games for your little ones.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index} 
              faq={faq} 
              isOpen={index === openIndex} 
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}
