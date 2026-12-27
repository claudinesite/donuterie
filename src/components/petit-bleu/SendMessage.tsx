"use client";

import { business, instagramMessageUrl } from "./business";
import { display } from "./format";
import { useLanguage } from "./LanguageProvider";

/**
 * Envoi sans serveur. Courriel prérempli dès que `business.orderEmail` est vérifié,
 * sinon message copié à coller dans une conversation Instagram.
 */
export async function prepareMessage(subject: string, message: string) {
  if (business.orderEmail) {
    window.location.href = `mailto:${business.orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    return false;
  }
  try {
    await navigator.clipboard.writeText(message);
    return true;
  } catch {
    return false;
  }
}

export function MessageReady({ message, isCopied, onEdit }: { message: string; isCopied: boolean; onEdit: () => void }) {
  const { language } = useLanguage();
  const fr = language === "fr";
  const byEmail = Boolean(business.orderEmail);

  return (
    <div role="status" className="text-pb-ink">
      <p className="font-heading text-[clamp(26px,2.4vw,36px)] leading-[1.05]">
        {display(fr ? "Plus qu’à l’envoyer" : "Ready to send")}
      </p>
      <p className="mt-3 text-[18px] leading-[1.5]">
        {byEmail
          ? fr ? "Ton courriel est prêt dans ta messagerie. Envoie-le et on te confirme." : "Your email is ready. Send it and we’ll confirm."
          : isCopied
            ? fr ? "Ton message est copié. Colle-le dans notre conversation Instagram, on te confirme là-bas." : "Your message is copied. Paste it in our Instagram chat and we’ll confirm there."
            : fr ? "Copie ce message, puis colle-le dans notre conversation Instagram." : "Copy this message, then paste it in our Instagram chat."}
      </p>
      <textarea readOnly rows={8} value={message} aria-label={fr ? "Ton message" : "Your message"} className="pb-field mt-4 h-auto resize-none py-3 text-[16px] leading-[1.45]" />
      <div className="mt-4 flex flex-wrap gap-3">
        {byEmail ? null : (
          <a href={instagramMessageUrl} target="_blank" rel="noreferrer" className="pb-button h-14 px-7 text-[18px]">{fr ? "Ouvrir Instagram" : "Open Instagram"}</a>
        )}
        <button type="button" className="h-14 cursor-pointer px-3 text-[17px] font-bold underline underline-offset-4" onClick={onEdit}>{fr ? "Modifier" : "Edit"}</button>
      </div>
    </div>
  );
}
