import { Share2 } from 'lucide-react';
import { TelegramIcon, WhatsAppIcon } from './SocialJoinStrip';

interface PostShareBarProps {
  title: string;
  vacancyId: string;
  totalPosts: string;
  lastDate: string;
  lang?: 'en' | 'hi';
  className?: string;
}

export function PostShareBar({
  title,
  vacancyId,
  totalPosts,
  lastDate,
  lang = 'en',
  className = '',
}: PostShareBarProps) {
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?vacancy=${encodeURIComponent(vacancyId)}`
      : `https://rajasthanvacancy.online/?vacancy=${encodeURIComponent(vacancyId)}`;

  const shareSummary = [
    title,
    `📌 पदों की संख्या / लाभ: ${totalPosts}`,
    `📅 अंतिम तिथि: ${lastDate}`,
  ].join('\n');

  const whatsappMessage = `${shareSummary}\n🔗 ${shareUrl}`;
  const whatsappShareHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappMessage)}`;
  const telegramShareHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareSummary)}`;
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title,
        text: shareSummary,
        url: shareUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const isHindi = lang === 'hi';

  return (
    <div
      lang={lang}
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      <a
        href={whatsappShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isHindi ? 'WhatsApp पर शेयर करें' : 'Share on WhatsApp'}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <a
        href={telegramShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isHindi ? 'Telegram पर शेयर करें' : 'Share on Telegram'}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0"
      >
        <TelegramIcon className="w-4 h-4 shrink-0" />
        <span>Telegram</span>
      </a>

      {canNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#9B1C1C] hover:bg-[#7F1D1D] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isHindi ? 'शेयर' : 'Share'}</span>
        </button>
      )}
    </div>
  );
}
