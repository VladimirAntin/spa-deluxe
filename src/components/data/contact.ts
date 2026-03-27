const contactItems: ContactItem[] = [
  {
    title: 'Email',
    href: 'mailto:info@spadeluxe.rs',
    value: 'info@spadeluxe.rs',
    icon: 'mail',
    iconClassName: 'text-primary group-hover:text-white transition',
    containerClassName:
      'flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-accent dark:hover:bg-primary/20 transition group',
    iconContainerClassName:
      'w-12 h-12 bg-accent dark:bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary transition',
  },
  {
    title: 'Telefon',
    href: 'tel:+38118123456',
    value: '+381 18 123 456',
    icon: 'phone',
    iconClassName: 'text-secondary group-hover:text-white transition',
    containerClassName:
      'flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-secondary hover:bg-amber-50 dark:hover:bg-amber-950/30 transition group',
    iconContainerClassName:
      'w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center group-hover:bg-secondary transition',
  },
  {
    title: 'Adresa',
    href: 'https://maps.google.com/?q=Obrenovićeva+5+Niš',
    value: 'Obrenovićeva 5, Niš',
    icon: 'location',
    iconClassName: 'text-violet-500 group-hover:text-white transition',
    containerClassName:
      'flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30 transition group',
    iconContainerClassName:
      'w-12 h-12 bg-violet-100 dark:bg-violet-900/40 rounded-xl flex items-center justify-center group-hover:bg-violet-500 transition',
  },
  {
    title: 'Radno vreme',
    href: '',
    value: 'Pon–Sub 9–21h | Ned 10–18h',
    icon: 'calendar',
    iconClassName: 'text-amber-500 group-hover:text-white transition',
    containerClassName:
      'flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition group',
    iconContainerClassName:
      'w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center group-hover:bg-amber-500 transition',
  },
];

export {contactItems};
