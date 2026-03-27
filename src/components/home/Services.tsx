'use client';
import {memo} from 'react';
import {servicesItems} from '@components/data/services';
import {useTranslation} from 'react-i18next';
import {cn} from '@utils/CN';
import {motion} from 'framer-motion';

const cardVariants = {
  hidden: {opacity: 0, y: 28},
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {duration: 0.5, delay: i * 0.08, ease: 'easeOut'},
  }),
};

const Services = () => {
  const {t} = useTranslation();
  return (
    <section id={"services"} className={"bg-slate-50 py-24 dark:bg-gray-900"}>
      <div className={"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        {/* Header */}
        <motion.div
          className={"mb-14 text-center"}
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{duration: 0.5, ease: 'easeOut'}}>
          <span className={"text-primary dark:text-accent-dark mb-3 inline-block text-sm font-semibold tracking-widest uppercase"}>
            {t('Usluge')}
          </span>
          <h2 className={"mb-4 text-4xl sm:text-5xl dark:text-white"}>{t('Naše Usluge')}</h2>
          <p className={"mx-auto max-w-2xl text-lg text-gray-500 dark:text-gray-400"}>
            {t('Kompletna ponuda spa & wellness tretmana za vaše opuštanje i obnovu')}
          </p>
        </motion.div>

        {/* Image cards grid */}
        <div className={"grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          {servicesItems.map((service, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial={"hidden"}
              whileInView={"visible"}
              viewport={{once: true, margin: '-40px'}}
              className={"group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"}>
              <div className={"relative h-52 overflow-hidden"}>
                <img
                  src={service.image}
                  alt={t(service.title)}
                  className={"h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"}
                  loading={"lazy"}
                />
                <div className={"absolute inset-0 bg-linear-to-t from-white/20 via-transparent to-transparent dark:from-gray-800/20"} />
              </div>
              <div className={"p-6"}>
                <h3 className={cn("mb-2 text-lg font-semibold", service.textClassName)}>
                  {t(service.title)}
                </h3>
                <p className={"text-sm leading-relaxed text-gray-500 dark:text-gray-400"}>
                  {t(service.description)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Services);
