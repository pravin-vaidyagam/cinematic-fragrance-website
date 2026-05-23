import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Lifestyle() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    // GSAP ScrollTrigger grid entrance
    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, scale: 0.9, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  const images = [
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxm1d9IRJc0tLBvJqRxY4OUct4B6JyLIHyqyxEpn2Wow84NjtphRMC4tXUOSNTwa87IEcujt0V-aFv3cuiWiaeIV55tamFTTzv-x_jiD681KJZ6St6fiKvFvHnvxWfZE0_2UZu9J2bONC_ZORcRi7zmRipi5J1aDk_2aAznnVZh6ZxgOKqZdPz8I0KJpnKNezrHihYm0tH-5jGETq34_TdrMDHh-xwRyAkeNFaopXUg0AdB9roLpELE09oSnMq4WEY0G7XMLVVD4MX',
      alt: 'Sleek sports car at night',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2Fe2Wo10HXo9Gm7EStNfthnCmipcn1ziDUgRCqegGVfM41nmC1cxPl0vXMq9LDAOHT-fNSExXw207yKrsJmPfkYrYb2Fr8osrzD37qhRSoHB6B7Ezm_MtwCEi4N0vsAoRe-H5ezAsTU8Xz-UC9ux1nQR8algdqc6u041I949NoMZelys_AdH1ICRk7wQ7tD27SEF9AbUDZLlqw5mTdANw29XdwV4a1cPRGfjcoUbecQr7ZHCMfiJeNrQ2vaYF0INn1OAB2iBZ7K5x',
      alt: 'City lights skyline',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnLbTtFxyAmlY6kR59GdOVACkHzylKCFGTFEO-uxw9B3GN5FKY_IXZpkG7ILnIH5lg_RDJ0CGQCk7jtEnqqlRsXXYfltMgc0iypy45o2dO-8tltEzQyWZEzB-Ej84JqeCRvbpOwJmZ-CVNbfGeoMuXhbLezXRrA4XhwQ554Kwh18yGuYpuHS19yjLYgv7ioAF8HHIaJJ0Kyz3pPBbj2uBEM9zQ3LAeRuDz_F25ki3xLd1qz3bHjQmHI422FLasVTwlVTBxwGNiNzAM',
      alt: 'Man in a sharp suit',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnSqKu1giKpkTPpog9aIx35iQfR5cwRbfEWY5Z4ehDQ0reup9xHiZzLsD7Br0UzAzX0ot33xC0Z8kfF-1JYnMJhz97DblceM0qr401wPlWoTdae05svJF9Jo4JlPqlYqO_YPUoZR6m2n3JFbyB5p4AkVdI1phsV-azVkKETphw-wTyl6qMaoLoujFurove2Nz2Aw5dr2B24lIniPDKCcI9RnqhHYh016nbKaIf4UogSO7fwcsQgM1pyE-iNSSA4krZrgLJaKX27NKW',
      alt: 'Abstract dark moody texture',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="py-4 bg-background-dark overflow-hidden"
      id="lifestyle"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-6">
        {images.map((img, idx) => (
          <div
            key={idx}
            ref={addToRefs}
            className="relative aspect-[3/4] rounded-xl overflow-hidden bg-black/40 group border border-white/[0.03]"
          >
            {/* Dark tint overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700 z-10"></div>
            
            {/* Image with scale and rotate hover effects */}
            <img
              alt={img.alt}
              className="object-cover w-full h-full opacity-70 group-hover:opacity-100 transition-all duration-700 ease-out transform group-hover:scale-110 group-hover:rotate-1 select-none"
              src={img.url}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
