import React from 'react';
import { Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-label="Avaliação no Google">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.1A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.1z"
    />
    <path
      fill="#EA4335"
      d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.1C6.23 6.87 8.88 4.76 12 4.76z"
    />
  </svg>
);

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="sl-below-fold overflow-x-clip bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <ParallaxReveal direction="up">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[42px] text-balance">
            <span className="font-normal">O que falam</span> sobre{'\u00A0'}nós
          </h2>
        </ParallaxReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, index) => (
            <ParallaxReveal key={review.id} direction="up" delay={index * 0.06}>
              <article className="sl-review-card flex h-full flex-col rounded-[20px] border border-[#E2ECF7] bg-[#F8FBFF] p-7">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatarSrc}
                      alt={`Foto de ${review.author}`}
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#D4E3F5]"
                    />
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-[#0F244D]">
                        {review.author}
                      </h3>
                      <p className="text-[12px] text-[#64748B]">{review.relativeDate}</p>
                    </div>
                  </div>
                  <GoogleMark />
                </div>

                <div
                  className="mt-4 flex items-center gap-1"
                  aria-label={`${review.rating} de 5 estrelas`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-[#1E293B] text-pretty">
                  {review.text}
                </p>
              </article>
            </ParallaxReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
