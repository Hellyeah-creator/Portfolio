import { useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUpRight } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { credentials } from '../data/credentials';
import { pages } from '../data/pages';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { CredentialCategory, CredentialItem } from '../types';
import { resolveAsset } from '../utils/resolveAsset';

const CREDENTIAL_BADGES: Record<string, string> = {
  'nptel-understanding-incubation-entrepreneurship-2026': 'Elite + Gold · Top 1%',
  'nptel-research-methodology-2026': 'Elite + Silver · Top 5%',
};

export default function Credentials() {
  useDocumentMeta({
    title: pages.credentials.meta.title,
    description: pages.credentials.meta.description,
    path: '/credentials',
  });

  const categories = pages.credentials.categories;
  const [selectedCategory, setSelectedCategory] = useState<'All' | CredentialCategory>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [activeCredential, setActiveCredential] = useState<CredentialItem | null>(null);

  const verifiedCredentials = useMemo(() => getVisibleItems(credentials), []);

  const filteredAndSorted = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? verifiedCredentials
        : verifiedCredentials.filter((c) => c.category === selectedCategory);

    return [...filtered].sort((a, b) =>
      sortOrder === 'newest'
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate)
    );
  }, [verifiedCredentials, selectedCategory, sortOrder]);

  const getCount = (cat: 'All' | CredentialCategory) =>
    cat === 'All'
      ? verifiedCredentials.length
      : verifiedCredentials.filter((c) => c.category === cat).length;

  return (
    <PageTransition>
      <div className="bg-canvas text-ink">
        {/* Page Header */}
        <section className="border-b border-hairline bg-canvas py-16 md:py-20">
          <div className="framer-container">
            <Reveal immediate>
              <p className="framer-eyebrow">{pages.credentials.header.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[40px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[48px] lg:text-[54px]">
                {pages.credentials.header.title}
              </h1>
              <p className="mt-5 max-w-[62ch] font-sans text-[15px] leading-[1.75] text-muted md:text-[16px]">
                {pages.credentials.header.description}
              </p>
            </Reveal>

            {/* Controls */}
            <Reveal immediate delay={0.1}>
              <div className="mt-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div
                  role="tablist"
                  aria-label="Credential categories"
                  className="flex flex-wrap gap-2"
                >
                  {categories.map((category) => {
                    const count = getCount(category);
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`cursor-pointer border px-4 py-2 font-sans text-[12px] font-semibold transition-colors ${
                          active
                            ? 'border-accent bg-accent text-white'
                            : 'border-hairline bg-canvas text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {category} ({count})
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
                  }
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start border border-hairline bg-canvas px-4 py-2 font-sans text-[12px] font-semibold text-ink transition-colors hover:border-ink"
                >
                  <ArrowUpDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>
                    {sortOrder === 'newest'
                      ? pages.credentials.sortNewestLabel
                      : pages.credentials.sortOldestLabel}
                  </span>
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Grid */}
        <section className="bg-subtle py-16 md:py-20">
          <div className="framer-container">
            {filteredAndSorted.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2">
                {filteredAndSorted.map((cert, idx) => {
                  const badge = CREDENTIAL_BADGES[cert.id];
                  return (
                    <Reveal key={cert.id} delay={(idx % 2) * 0.06}>
                      <article className="group flex h-full flex-col border border-hairline bg-canvas transition-colors duration-200 hover:border-strong">
                        {cert.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveCredential(cert)}
                            className="aspect-[16/11] w-full cursor-pointer overflow-hidden border-b border-hairline bg-subtle"
                            aria-label={`Preview ${cert.title} certificate`}
                          >
                            <img
                              src={resolveAsset(cert.imageUrl)}
                              alt={`${cert.title} — ${cert.issuer}`}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </button>
                        )}

                        <div className="flex flex-1 flex-col justify-between p-7">
                          <div>
                            <p className="framer-eyebrow">
                              {cert.issuer} · {cert.completionDate}
                            </p>
                            <h2 className="mt-3 font-serif text-[24px] leading-[1.22] tracking-[-0.02em] text-ink md:text-[26px]">
                              {cert.title}
                            </h2>
                            {badge && (
                              <p className="mt-2 font-sans text-[12px] font-semibold text-accent">
                                {badge}
                              </p>
                            )}
                            <p className="mt-3 font-sans text-[14px] leading-[1.65] text-muted">
                              {cert.description}
                            </p>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-hairline pt-5">
                            <button
                              type="button"
                              onClick={() => setActiveCredential(cert)}
                              className="framer-link inline-flex cursor-pointer items-center gap-1 font-sans text-[13px] font-semibold"
                            >
                              <span>View Certificate</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            {cert.pdfUrl && (
                              <a
                                href={resolveAsset(cert.pdfUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="framer-link inline-flex items-center gap-1 font-sans text-[12px] font-normal text-muted hover:text-ink"
                              >
                                <span>Download PDF</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="border border-hairline bg-canvas p-10 text-center">
                <p className="font-sans text-[15px] text-muted">
                  {pages.credentials.emptyCategoryPrefix} {selectedCategory}.
                </p>
              </div>
            )}
          </div>
        </section>

        <CertificateModal
          credential={activeCredential}
          onClose={() => setActiveCredential(null)}
        />
      </div>
    </PageTransition>
  );
}
