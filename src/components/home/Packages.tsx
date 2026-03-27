'use client';
import {memo} from 'react';
import Link from 'next/link';
import {cn} from '@utils/CN';
import {packages} from '@components/data/packages';
import {useTranslation} from 'react-i18next';
import {motion} from 'framer-motion';

const Packages = () => {
  const {t} = useTranslation();
  const featured = packages.find(p => p.highlighted);
  const rest = packages.filter(p => !p.highlighted);

  return (
    <section id={"packages"} className={"bg-[#071724] py-24"}>
      <div className={"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        {/* Header */}
        <motion.div
          className={"mb-16 text-center"}
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{duration: 0.5, ease: 'easeOut'}}>
          <span className={"text-accent-dark mb-3 inline-block text-sm font-semibold tracking-widest uppercase"}>
            {t('Ponuda')}
          </span>
          <h2 className={"mb-4 text-4xl text-white sm:text-5xl"}>{t('Naša Ponuda')}</h2>
          <p className={"mx-auto max-w-2xl text-lg text-white/50"}>
            {t('Transparentne cene bez skrivenih troškova — izaberite paket koji odgovara vašim željama')}
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className={"grid gap-4 lg:grid-cols-3 lg:grid-rows-2"}>
          {/* Featured — slides in from left, spans 2 rows */}
          {featured && (
            <motion.div
              className={"lg:row-span-2"}
              initial={{opacity: 0, x: -30}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.6, ease: 'easeOut'}}>
              <Link
                href={{hash: 'contact', query: {package: featured.title}}}
                className={"group relative block h-full overflow-hidden rounded-3xl"}>
                <img src={featured.image} alt={t(featured.title)} className={"absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} loading={"lazy"} />
                <div className={"absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent"} />
                {featured.priceNote && (
                  <div className={"absolute top-5 left-5"}>
                    <span className={"rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-900"}>{"✦ "}{t(featured.priceNote)}</span>
                  </div>
                )}
                <div className={"absolute inset-x-0 bottom-0 p-7"}>
                  <p className={"mb-1 text-xs font-medium tracking-widest text-white/50 uppercase"}>{t(featured.subtitle)}</p>
                  <h3 className={"mb-3 text-2xl font-semibold text-white"}>{t(featured.title)}</h3>
                  <ul className={"mb-5 space-y-1.5"}>
                    {featured.features.slice(0, 4).map((f, i) => (
                      <li key={i} className={"flex items-center gap-2 text-sm text-white/75"}>
                        <span className={"h-1 w-1 shrink-0 rounded-full bg-accent-dark"} />{t(f)}
                      </li>
                    ))}
                  </ul>
                  <div className={"flex items-center justify-between"}>
                    <span className={"text-2xl font-light text-white"}>{t(featured.price)}</span>
                    <span className={"rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary transition group-hover:bg-accent"}>{t(featured.cta)}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Smaller cards — staggered */}
          {rest.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.5, delay: index * 0.1, ease: 'easeOut'}}>
              <Link
                href={{hash: 'contact', query: {package: pkg.title}}}
                className={"group relative block min-h-56 overflow-hidden rounded-3xl"}>
                <img src={pkg.image} alt={t(pkg.title)} className={"absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} loading={"lazy"} />
                <div className={"absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"} />
                <div className={"absolute inset-x-0 bottom-0 p-5"}>
                  <p className={"mb-0.5 text-[10px] font-medium tracking-widest text-white/50 uppercase"}>{t(pkg.subtitle)}</p>
                  <h3 className={"mb-2 text-base font-semibold text-white"}>{t(pkg.title)}</h3>
                  <div className={"flex items-center justify-between"}>
                    <span className={"text-lg font-light text-white/90"}>{t(pkg.price)}</span>
                    <span className={cn("rounded-full px-4 py-1.5 text-xs font-semibold transition", "bg-white/15 text-white backdrop-blur-sm group-hover:bg-white group-hover:text-primary")}>
                      {t(pkg.cta)}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Packages);
