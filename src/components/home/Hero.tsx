'use client';
import {FC, memo, ReactNode, useEffect, useState} from 'react';
import ArrowIcon from '@icons/ArrowIcon';
import Link from 'next/link';
import {Trans, useTranslation} from 'react-i18next';
import {cn} from '@utils/CN';

const SLIDES = [
  'https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/3985335/pexels-photo-3985335.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/3997996/pexels-photo-3997996.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

const Highlight: FC<{children?: ReactNode}> = ({children}) => (
  <span className={'text-accent-dark'}>{children}</span>
);

const Hero = () => {
  const {t} = useTranslation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={'relative flex min-h-screen flex-col items-center justify-center overflow-hidden'}>
      {/* Sliding image background */}
      <div className={'absolute inset-0'}>
        {SLIDES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={''}
            aria-hidden={'true'}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000',
              i === current ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        {/* Dark gradient overlay */}
        <div className={'absolute inset-0 bg-linear-to-br from-[#0a1f2e]/90 via-[#0e3a52]/70 to-[#071724]/80'} />
      </div>

      {/* Content */}
      <div className={'relative z-10 mx-auto max-w-4xl px-4 pt-24 pb-16 text-center sm:px-6 lg:px-8'}>
        {/* Heading */}
        <h1 className={'mb-6 text-4xl leading-tight font-light text-white sm:text-5xl lg:text-7xl'}>
          <Trans
            i18nKey={'Vaš prostor za <0>savršeno opuštanje</0>'}
            components={[<Highlight key={'h'} />]}
          />
        </h1>

        {/* Subtitle */}
        <p className={'mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl'}>
          {t('Premium spa & wellness centar u srcu Niša. Prepustite se opuštanju, obnavljanju i luksuzu koji zaslužujete.')}
        </p>

        {/* CTA buttons */}
        <div className={'flex flex-col items-center justify-center gap-4 sm:flex-row'}>
          <Link
            href={'/#contact'}
            className={'group text-primary hover:bg-accent hover:text-primary-dark flex items-center gap-2 rounded-full bg-white px-8 py-4 font-medium shadow-lg transition'}>
            {t('Rezervišite Termin')}
            <ArrowIcon height={20} width={20} className={'rotate-90 transition-transform duration-200 group-hover:translate-x-1'} />
          </Link>
          <Link
            href={'tel:+38118123456'}
            className={'group flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-4 font-medium text-white backdrop-blur-sm transition hover:border-white/70 hover:bg-white/20'}>
            {t('Pozovite Nas')}
            <ArrowIcon height={20} width={20} className={'rotate-90 transition-transform duration-200 group-hover:translate-x-1'} />
          </Link>
        </div>

        {/* Slide dots */}
        <div className={'mt-12 flex items-center justify-center gap-2'}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slika ${i + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === current ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);
