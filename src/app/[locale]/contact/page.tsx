import Contact from "@/components/Contact/Contact";
import {Metadata} from "next";
import {headers} from "next/headers";

export async function generateMetadata({ params }: { params: { locale: string} & Promise<never> }): Promise<Metadata> {
  const { locale } = await params;
  const currentLang = locale || 'en';
  
  const headerData = await headers();
  const host = headerData.get('host') || '';
  const baseUrl = `https://${host}`;
  
  return {
    alternates: {
      canonical: currentLang === 'en' ? `${baseUrl}/contact` : `${baseUrl}/${currentLang}/contact`,
      languages: {
        en: `${baseUrl}/contact`,
        uk: `${baseUrl}/uk/contact`,
        de: `${baseUrl}/de/contact`,
        es: `${baseUrl}/es/contact`,
        fr: `${baseUrl}/fr/contact`,
        it: `${baseUrl}/it/contact`,
        pt: `${baseUrl}/pt/contact`,
        ru: `${baseUrl}/ru/contact`,
        ar: `${baseUrl}/ar/contact`,
        'x-default': `${baseUrl}/contact`,
      },
    },
  }
}

export default function ContactPage() {
  return <Contact />
}