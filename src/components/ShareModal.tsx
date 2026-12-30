import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Link2,
  MoonStar,
  Scale,
  SunMedium,
  X,
} from 'lucide-react';
import {
  Button,
  Dialog,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { encodeSharePayload } from '../engine/shareCodec';
import type { ReportResult, TestMode } from '../types/personality';

interface ShareModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  report: ReportResult;
  answers: Record<string, number>;
  mode: TestMode;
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
      `VERITAS — Test de personalitate fără filtru`,
      `Arhetip: ${report.archetype.name} (${report.archetype.tagline})`,
      `• Lumini: ${report.light.score}% — ${report.light.calloutText}`,
      `• Umbre: ${report.shadow.score}% — ${report.shadow.calloutText}`,
      `• Privire moderată: ${report.moderate.score}% — ${report.moderate.calloutText}`,
      `„${report.archetype.conclusionQuote}”`,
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
      <Modal className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none dark:border-slate-700 dark:bg-[#131b29]">
        <Dialog className="outline-none">
          {({ close }) => (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Heading
                    slot="title"
                    className="text-[18px] font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >
                    Distribuie rezultatele
                  </Heading>
                  <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    Dacă ai curaj să arăți și umbra, nu doar luminile.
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
                <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-slate-500 dark:text-slate-400">
                  VERITAS · 3 perspective
                </div>
                <div className="mt-1.5 text-[18px] font-extrabold uppercase tracking-wide text-slate-900 dark:text-white">
                  {report.archetype.name}
                </div>
                <p className="mt-0.5 text-[12.5px] text-slate-600 dark:text-slate-300">
                  {report.archetype.tagline}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/80 p-2.5 text-center dark:border-emerald-500/25 dark:bg-emerald-500/12">
                    <SunMedium className="mx-auto h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
                    <div className="mt-1 tabular-nums text-[16px] font-extrabold text-emerald-800 dark:text-emerald-200">
                      {report.light.score}%
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-700/80 dark:text-emerald-300/80">
                      Lumini
                    </div>
                  </div>
                  <div className="rounded-xl border border-rose-200/80 bg-rose-50/80 p-2.5 text-center dark:border-rose-500/25 dark:bg-rose-500/12">
                    <MoonStar className="mx-auto h-3.5 w-3.5 text-rose-600 dark:text-rose-300" />
                    <div className="mt-1 tabular-nums text-[16px] font-extrabold text-rose-800 dark:text-rose-200">
                      {report.shadow.score}%
                    </div>
                    <div className="text-[10px] font-semibold text-rose-700/80 dark:text-rose-300/80">
                      Umbre
                    </div>
                  </div>
                  <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/80 p-2.5 text-center dark:border-indigo-500/25 dark:bg-indigo-500/12">
                    <Scale className="mx-auto h-3.5 w-3.5 text-indigo-600 dark:text-indigo-300" />
                    <div className="mt-1 tabular-nums text-[16px] font-extrabold text-indigo-800 dark:text-indigo-200">
                      {report.moderate.score}%
                    </div>
                    <div className="text-[10px] font-semibold text-indigo-700/80 dark:text-indigo-300/80">
                      Moderat
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[12px] italic leading-relaxed text-slate-600 dark:text-slate-300">
                  „{report.archetype.conclusionQuote}”
                </p>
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
                      Rezumat copiat!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiază rezumatul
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
                      Link copiat!
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" />
                      Copiază linkul profilului
                    </>
                  )}
                </Button>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-900 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Linkul conține răspunsurile tale codificate direct în URL
                  (după <code className="font-mono">#profil=</code>), ca să
                  poată fi deschis fără server. Notițele din jurnal{' '}
                  <strong>nu</strong> sunt incluse.
                </span>
              </div>
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
