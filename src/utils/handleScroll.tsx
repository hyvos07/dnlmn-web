'use client';

export default function handleScroll(to: string) {
  const section = document.getElementById(to);
  if (section) {
    const offset = section.getBoundingClientRect().top + window.scrollY - 50;
    window.scrollTo({
      top: offset,
      behavior: 'smooth'
    });
  }
};
