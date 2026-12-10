import { cabinetIcons } from '@/components/icons';
import { TeamGrid } from '@/components/TeamGrid';
import { ContentTemplate } from '@/components/templates/ContentTemplate';
import { cabinetPages, cabinetPath } from '@/content/cabinet';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return cabinetPages.map((page) => ({ slug: page.slug }));
}

const find = (slug: string) => cabinetPages.find((page) => page.slug === slug)!;

export async function generateMetadata({ params }: Props) {
  const page = find((await params).slug);
  return pageMetadata({ title: page.title, description: page.description, path: cabinetPath(page.slug) });
}

export default async function Page({ params }: Props) {
  const page = find((await params).slug);
  const aside = page.slug === 'equipe' ? <TeamGrid compact /> : undefined;

  return (
    <ContentTemplate
      page={page}
      icon={cabinetIcons[page.slug]}
      aside={aside}
      crumbs={[
        { name: 'Le cabinet', path: '/cabinet' },
        { name: page.name, path: cabinetPath(page.slug) },
      ]}
    />
  );
}
