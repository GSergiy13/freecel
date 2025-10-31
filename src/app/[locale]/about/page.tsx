import About from "@/components/About/About";
import {Metadata} from "next";
import {headers} from "next/headers";
import {getMessages} from "next-intl/server";

export async function generateMetadata({ params }: { params: { locale: string} & Promise<never> }): Promise<Metadata> {
  const { locale } = await params;
  const currentLang = locale || 'en';
  
  const messages = await getMessages()
  
  const headerData = await headers();
  const host = headerData.get('host') || '';
  const baseUrl = `https://${host}`;
  
  return {
    title: messages['metaTitleAbout'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
    description: messages['metaDescriptionAbout'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
    openGraph: {
      title:
        (messages['metaTitleAbout'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
      description:
        (messages['metaDescriptionAbout'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
      type: 'website',
        url: `${baseUrl}/about`,
      siteName: 'Freecell Solitaire Card Game',
        locale: locale,
        images: [
        {
          url: `${baseUrl}/logo.png`,
          width: 1200,
          height: 630,
          alt: 'Freecell Logo',
        },
      ],
    },
    
    alternates: {
      canonical: currentLang === 'en' ? `${baseUrl}/about` : `${baseUrl}/${currentLang}/about`,
      languages: {
        en: `${baseUrl}/about`,
        uk: `${baseUrl}/uk/about`,
        de: `${baseUrl}/de/about`,
        es: `${baseUrl}/es/about`,
        fr: `${baseUrl}/fr/about`,
        it: `${baseUrl}/it/about`,
        pt: `${baseUrl}/pt/about`,
        ru: `${baseUrl}/ru/about`,
        ar: `${baseUrl}/ar/about`,
        'x-default': `${baseUrl}/about`,
      },
    },
  }
}

export default function AboutPage() {
  return <About />
}