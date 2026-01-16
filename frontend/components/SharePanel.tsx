"use client";

import { useMemo, useState } from "react";

const SHARE_TITLE = "시니어 무료견적 결과";
const SHARE_TEXT = "결과를 확인해 주세요.";

export default function SharePanel({ quoteId }: { quoteId: string }) {
  const [status, setStatus] = useState("");
  const shareLink = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }, [quoteId]);

  const shareMessage = shareLink ? `${SHARE_TEXT} ${shareLink}` : SHARE_TEXT;
  const smsHref = shareLink ? `sms:?&body=${encodeURIComponent(shareMessage)}` : "#";
  const mailHref = shareLink
    ? `mailto:?subject=${encodeURIComponent(SHARE_TITLE)}&body=${encodeURIComponent(shareMessage)}`
    : "#";

  const handleCopy = async (sourceLabel: string) => {
    if (!shareLink) {
      setStatus("공유 링크를 불러오는 중입니다.");
      return;
    }
    try {
      await navigator.clipboard.writeText(shareLink);
      setStatus(`${sourceLabel} 전송용 링크를 복사했습니다.`);
    } catch (copyError) {
      setStatus("이 브라우저에서는 링크 복사가 지원되지 않습니다.");
    }
  };

  return (
    <div className="share-panel">
      <div className="share-panel__head">
        <p className="share-panel__title">결과 전달</p>
        <p className="share-panel__desc">카카오 전송처럼 보이는 링크 공유입니다.</p>
      </div>

      <div className="share-panel__actions">
        <button
          type="button"
          className="share-pill share-pill--kakao"
          onClick={() => handleCopy("카카오톡")}
          disabled={!shareLink}
        >
          카카오로 보내기
        </button>
        <a
          className="share-pill"
          href={smsHref}
          onClick={() => {
            if (!shareLink) setStatus("공유 링크를 불러오는 중입니다.");
          }}
        >
          문자로 보내기
        </a>
        <a
          className="share-pill"
          href={mailHref}
          onClick={() => {
            if (!shareLink) setStatus("공유 링크를 불러오는 중입니다.");
          }}
        >
          이메일로 보내기
        </a>
        <button
          type="button"
          className="share-pill"
          onClick={() => handleCopy("링크")}
          disabled={!shareLink}
        >
          링크 복사
        </button>
      </div>

      <div className="share-panel__link">
        <input
          className="share-panel__input"
          value={shareLink}
          readOnly
          placeholder="공유 링크를 생성하는 중..."
        />
        <button
          type="button"
          className="share-panel__copy"
          onClick={() => handleCopy("링크")}
          disabled={!shareLink}
        >
          복사
        </button>
      </div>

      {status && <p className="note">{status}</p>}
      <p className="share-panel__hint">현재는 링크 공유 방식이며, 추후 카카오 연동을 붙일 수 있습니다.</p>
    </div>
  );
}
