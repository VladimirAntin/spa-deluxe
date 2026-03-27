'use client';
import {memo, Suspense} from 'react';
import {Controller, useForm} from 'react-hook-form';
import SendIcon from '@/icons/SendIcon';
import Link from 'next/link';
import {contactItems} from '@/components/data/contact';
import Icon from '@/icons/Icon';
import {useTranslation} from 'react-i18next';
import {motion} from 'framer-motion';

const ContactForm = () => {
  const {t} = useTranslation();
  const {
    handleSubmit,
    control,
    formState: {isSubmitted},
  } = useForm<MailData>({
    defaultValues: {name: '', email: '', message: ''},
  });

  const onSubmit = (data: MailData) => {
    console.log('Submitting contact form with data:', data);
  };

  if (isSubmitted) {
    return (
      <div className={"flex flex-col items-center justify-center py-16 text-center"}>
        <div className={"mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/20"}>
          <SendIcon height={32} width={32} className={"text-primary dark:text-accent-dark"} />
        </div>
        <h4 className={"mb-2 text-2xl font-light dark:text-white"}>{t('Uspešno poslato!')}</h4>
        <p className={"text-gray-500 dark:text-gray-400"}>
          {t('Javićemo vam se u najkraćem mogućem roku radi dogovora o terminu.')}
        </p>
      </div>
    );
  }

  return (
    <form className={"space-y-4"} onSubmit={handleSubmit(onSubmit)}>
      <div className={"grid gap-4 sm:grid-cols-2"}>
        <Controller
          name={"name"}
          control={control}
          rules={{required: true}}
          render={({field}) => (
            <div className={"relative"}>
              <input
                {...field}
                placeholder={" "}
                className={"peer w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 pt-6 pb-2 text-sm text-gray-900 transition focus:border-primary focus:bg-white focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-accent-dark dark:focus:bg-gray-700"}
              />
              <label className={"pointer-events-none absolute top-2 left-4 text-[10px] font-semibold tracking-widest text-primary uppercase transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-widest peer-focus:text-primary dark:text-accent-dark dark:peer-focus:text-accent-dark"}>
                {t('Ime i prezime')}
              </label>
            </div>
          )}
        />
        <Controller
          name={"email"}
          control={control}
          rules={{required: true}}
          render={({field}) => (
            <div className={"relative"}>
              <input
                {...field}
                type={"email"}
                placeholder={" "}
                className={"peer w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 pt-6 pb-2 text-sm text-gray-900 transition focus:border-primary focus:bg-white focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-accent-dark dark:focus:bg-gray-700"}
              />
              <label className={"pointer-events-none absolute top-2 left-4 text-[10px] font-semibold tracking-widest text-primary uppercase transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-widest peer-focus:text-primary dark:text-accent-dark dark:peer-focus:text-accent-dark"}>
                {t('Email adresa')}
              </label>
            </div>
          )}
        />
      </div>
      <Controller
        name={"message"}
        control={control}
        rules={{required: true}}
        render={({field}) => (
          <div className={"relative"}>
            <textarea
              {...field}
              rows={4}
              placeholder={" "}
              className={"peer w-full resize-none rounded-2xl border border-gray-200 bg-slate-50 px-4 pt-6 pb-2 text-sm text-gray-900 transition focus:border-primary focus:bg-white focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-accent-dark dark:focus:bg-gray-700"}
            />
            <label className={"pointer-events-none absolute top-2 left-4 text-[10px] font-semibold tracking-widest text-primary uppercase transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-widest peer-focus:text-primary dark:text-accent-dark dark:peer-focus:text-accent-dark"}>
              {t('Poruka')}
            </label>
          </div>
        )}
      />
      <button
        type={"submit"}
        className={"group flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark"}>
        {t('Pošalji Poruku')}
        <SendIcon className={"transition group-hover:translate-x-1"} height={16} width={16} />
      </button>
    </form>
  );
};

const Contact = () => {
  const {t} = useTranslation();
  return (
    <section id={"contact"} className={"bg-slate-50 py-24 dark:bg-gray-900"}>
      <div className={"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        {/* Section header */}
        <motion.div
          className={"mb-12 text-center"}
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{duration: 0.5, ease: 'easeOut'}}>
          <span className={"text-primary dark:text-accent-dark mb-3 inline-block text-sm font-semibold tracking-widest uppercase"}>
            {t('Kontakt')}
          </span>
          <h2 className={"mb-3 text-4xl sm:text-5xl dark:text-white"}>{t('Rezervišite Termin')}</h2>
          <p className={"mx-auto max-w-xl text-gray-500 dark:text-gray-400"}>
            {t('Kontaktirajte nas i rezervišite termin — odgovaramo u najkraćem roku')}
          </p>
        </motion.div>

        {/* Single tile */}
        <motion.div
          initial={{opacity: 0, y: 28}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.6, delay: 0.1, ease: 'easeOut'}}
          className={"overflow-hidden rounded-3xl border border-gray-100 shadow-xl dark:border-gray-700 lg:grid lg:grid-cols-5"}>
          {/* Left panel — form + contact info */}
          <div className={"bg-white p-8 lg:col-span-3 lg:p-10 dark:bg-gray-800"}>
            {/* Contact info grid */}
            <div className={"mb-8 grid grid-cols-2 gap-3"}>
              {contactItems.map((item, index) => (
                <Link
                  key={'ci-' + index}
                  href={item.href || '#'}
                  className={"flex items-center gap-3 rounded-2xl border border-gray-100 bg-slate-50 p-3 transition hover:border-primary/30 hover:bg-accent dark:border-gray-700 dark:bg-gray-700 dark:hover:border-primary/50 dark:hover:bg-primary/10"}>
                  <div className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10"}>
                    <Icon name={item.icon} height={16} width={16} className={"fill-current text-primary dark:text-accent-dark"} />
                  </div>
                  <div className={"min-w-0"}>
                    <div className={"text-[10px] font-semibold tracking-wider text-gray-400 uppercase dark:text-gray-500"}>{t(item.title)}</div>
                    <div className={"truncate text-xs font-semibold text-gray-700 dark:text-gray-200"}>{t(item.value)}</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className={"mb-8 border-t border-dashed border-gray-200 dark:border-gray-700"} />

            {/* Form */}
            <Suspense fallback={<div className={"h-48 animate-pulse rounded-2xl bg-gray-100 dark:bg-gray-700"} />}>
              <ContactForm />
            </Suspense>
          </div>

          {/* Right panel — map, full height */}
          <div className={"relative min-h-72 lg:col-span-2"}>
            <iframe
              title={"Spa Deluxe lokacija"}
              src={"https://www.openstreetmap.org/export/embed.html?bbox=21.88%2C43.31%2C21.91%2C43.33&layer=mapnik&marker=43.3209%2C21.8954"}
              className={"absolute inset-0 h-full w-full border-0"}
              loading={"lazy"}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Contact);
