import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Link2,
  X,
} from 'lucide-react';
import {
  Button,
  Dialog,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { TRAIT_ORDER } from '../data/traits';
import { encodeSharePayload } from '../engine/shareCodec';
import type { ReportResult, TestMode } from '../types/personality';
import { TraitSlider } from './ui/TraitSlider';

interface ShareModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  report: ReportResult;
  answers: Record<string, number>;
  mode: TestMode;
}

/** Titlurile sunt scrise la persoana a doua, așa că le cităm ca atare. */
function topTitles(insights: ReportResult['strengths']): string {
  return insights
    .slice(0, 3)
    .map((i) => `„${i.title.replace(/[„”]/g, '')}”`)
    .join(', ');
}

export function ShareModal({
  isOpen,
  onOpenChange,
  report,
  answers,
  mode,
}: ShareModalProps) {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopiedText(false);
      setCopiedLink(false);
    }
  }, [isOpen]);

  const summaryText = useMemo(() => {
    return [
      `Mi-a ieșit „${report.archetype.name}”: ${report.archetype.tagline.charAt(0).toLowerCase()}${report.archetype.tagline.slice(1)}.`,
      `Ce am bun: ${topTitles(report.strengths)}.`,
      `Ce mă încurcă: ${topTitles(report.pitfalls)}.`,
      `Tu ce zici, se potrivește?`,
    ].join('\n');
  }, [report]);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const encoded = encodeSharePayload(answers, mode);
    return `${window.location.origin}${window.location.pathname}#${encoded}`;
  }, [answers, mode]);

  const copyToClipboard = async (
    value: string,
    kind: 'text' | 'link',
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      if (kind === 'text') {
        setCopiedText(true);
        window.setTimeout(() => setCopiedText(false), 2200);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2200);
      }
    } catch {
      // Fallback simplu pentru medii fără Clipboard API
      const area = document.createElement('textarea');
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      if (kind === 'text') {
        setCopiedText(true);
        window.setTimeout(() => setCopiedText(false), 2200);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2200);
      }
    }
  };

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <Modal className="w-full max-h-[calc(100dvh-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none dark:border-slate-700 dark:bg-[#131b29]">
        <Dialog className="outline-none">
          {({ close }) => (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Heading
                    slot="title"
                    className="text-[18px] font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >
                    Trimite rezultatul
                  </Heading>
                  <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    Cu bune și cu rele. Nu se poate trimite doar jumătate.
                  </p>
                </div>
                <Button
                  onPress={close}
                  aria-label="Închide fereastra"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Card previzualizare */}
              <div className="mt-5 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-5 dark:border-slate-700/80 dark:from-[#0f1724] dark:via-[#141d2e] dark:to-[#1a1f36]">
                <div className="text-[20px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {report.archetype.name}
                </div>
                <p className="mt-0.5 text-[12.5px] text-slate-600 dark:text-slate-300">
                  {report.archetype.tagline}
                </p>

                <div className="mt-5 space-y-4">
                  {TRAIT_ORDER.map((id) => (
                    <TraitSlider
                      key={id}
                      trait={report.traits.find((t) => t.id === id)!}
                    />
                  ))}
                </div>

              </div>

              {/* Acțiuni copiere */}
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <Button
                  onPress={() => copyToClipboard(summaryText, 'text')}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  {copiedText ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Copiat!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiază ca text
                    </>
                  )}
                </Button>

                <Button
                  onPress={() => copyToClipboard(shareUrl, 'link')}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-[13px] font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
                      Copiat!
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" />
                      Copiază linkul
                    </>
                  )}
                </Button>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-900 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Cine primește linkul vede rezultatul complet și poate afla și
                  ce ai răspuns la fiecare întrebare. Ce ai scris la exerciții{' '}
                  <strong>nu</strong> e în link.
                </span>
              </div>
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
