import type { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { HourlyChauffeurPage } from '@/components/hourly/HourlyChauffeurPage';
import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';
import { getVehicles } from '@/lib/fleet';
import { fallbackPublicConfig, getPublicConfig } from '@/lib/public-config';

type HourlyPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: HourlyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HourlyChauffeur.metadata' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: { canonical: `/${locale}/hourly-chauffeur` },
  };
}

export default async function LocalizedHourlyChauffeurPage({ params }: HourlyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [messages, vehicles, publicConfig] = await Promise.all([
    getMessages(),
    getVehicles(),
    getPublicConfig().catch(() => fallbackPublicConfig()),
  ]);
  const content = messages.HourlyChauffeur as unknown as HourlyChauffeurContent;

  return <HourlyChauffeurPage content={content} vehicles={vehicles} phone={publicConfig.site.contact.phone} />;
}
