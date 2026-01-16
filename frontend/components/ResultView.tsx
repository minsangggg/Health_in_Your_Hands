"use client";

import { useEffect, useMemo, useState } from "react";
import CTAButton from "./CTAButton";
import ResultList from "./ResultList";
import ResultFilters from "./ResultFilters";
import Skeleton from "./Skeleton";
import EmptyState from "./EmptyState";
import SharePanel from "./SharePanel";
import { createConsultRequest, getQuoteResults } from "../lib/api";
import { getOrCreateUserKey } from "../lib/storage";

const PRICE_BANDS = [
  { id: "under-100", label: "100만원 미만", min: 0, max: 1000000 },
  { id: "100-150", label: "100~150만원", min: 1000000, max: 1500000 },
  { id: "150-plus", label: "150만원 이상", min: 1500000, max: Number.POSITIVE_INFINITY }
];

export default function ResultView({ quoteId }: { quoteId: string }) {
  const [results, setResults] = useState<Awaited<ReturnType<typeof getQuoteResults>> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [callbackTime, setCallbackTime] = useState("anytime");
  const [status, setStatus] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedPriceBands, setSelectedPriceBands] = useState<string[]>([]);
  const [ratingOnly, setRatingOnly] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getQuoteResults(quoteId)
      .then((data) => {
        if (!active) return;
        setResults(data);
        setError("");
      })
      .catch(() => {
        if (!active) return;
        setError("잠시 후 다시 시도해 주세요.");
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quoteId]);

  const handleConsult = async (hospitalId: number) => {
    setStatus("");
    if (!phone) {
      setStatus("콜백 받을 전화번호를 입력해 주세요.");
      return;
    }

    try {
      const userKey = getOrCreateUserKey();
      await createConsultRequest({
        user_key: userKey,
        quote_request_id: Number(quoteId),
        phone,
        callback_time: callbackTime
      });
      setStatus(`병원 #${hospitalId}에 콜백 요청을 보냈습니다.`);
    } catch (consultError) {
      setStatus("콜백 요청 전송에 실패했습니다.");
    }
  };

  const availableRegions = useMemo(() => {
    if (!results) return [];
    const unique = new Set(results.results.map((item) => item.region));
    return Array.from(unique);
  }, [results]);

  const filteredResults = useMemo(() => {
    if (!results) return [];
    let items = results.results;

    if (selectedRegions.length > 0) {
      items = items.filter((item) => selectedRegions.includes(item.region));
    }

    if (selectedPriceBands.length > 0) {
      items = items.filter((item) => {
        const priceValue = item.price_min;
        return selectedPriceBands.some((bandId) => {
          const band = PRICE_BANDS.find((entry) => entry.id === bandId);
          if (!band) return false;
          return priceValue >= band.min && priceValue < band.max;
        });
      });
    }

    if (ratingOnly) {
      items = items.filter((item) => item.rating >= 4.5);
    }

    return items;
  }, [ratingOnly, results, selectedPriceBands, selectedRegions]);

  const hasFilters =
    selectedRegions.length > 0 || selectedPriceBands.length > 0 || ratingOnly;

  const resetFilters = () => {
    setSelectedRegions([]);
    setSelectedPriceBands([]);
    setRatingOnly(false);
  };

  if (loading) {
    return <Skeleton />;
  }

  if (error) {
    return <EmptyState title="결과를 불러오지 못했습니다" description={error} />;
  }

  if (!results || results.results.length === 0) {
    return (
      <EmptyState
        title="조건에 맞는 병원이 아직 없습니다"
        description="콜백 요청을 남겨주시면 맞춤 옵션으로 안내드립니다."
      />
    );
  }

  return (
    <div className="form-grid">
      <div className="card form-shell">
        <div className="result-head">
          <div>
            <h2>견적 결과</h2>
            <p className="note">견적 수 → 평점 → 리뷰 순으로 정렬했습니다.</p>
          </div>
        </div>

        <SharePanel quoteId={quoteId} />

        <div className="form-grid" style={{ marginTop: "16px" }}>
          <label className="label">콜백 받을 전화번호</label>
          <input
            className="input"
            type="tel"
            placeholder="01012345678"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <label className="label">원하는 연락 시간</label>
          <select
            className="select"
            value={callbackTime}
            onChange={(event) => setCallbackTime(event.target.value)}
          >
            <option value="anytime">상관없음</option>
            <option value="morning">오전</option>
            <option value="afternoon">오후</option>
            <option value="evening">저녁</option>
          </select>
          {status && <p className="note">{status}</p>}
        </div>
      </div>

      <ResultFilters
        regions={availableRegions}
        priceBands={PRICE_BANDS.map(({ id, label }) => ({ id, label }))}
        selectedRegions={selectedRegions}
        selectedPriceBands={selectedPriceBands}
        ratingOnly={ratingOnly}
        onToggleRegion={(region) =>
          setSelectedRegions((prev) =>
            prev.includes(region) ? prev.filter((value) => value !== region) : [...prev, region]
          )
        }
        onTogglePriceBand={(bandId) =>
          setSelectedPriceBands((prev) =>
            prev.includes(bandId) ? prev.filter((value) => value !== bandId) : [...prev, bandId]
          )
        }
        onToggleRating={() => setRatingOnly((prev) => !prev)}
        onReset={resetFilters}
      />

      {filteredResults.length === 0 ? (
        <div className="card empty">
          <p className="empty-emoji">🔍</p>
          <h2>필터 조건에 맞는 결과가 없습니다</h2>
          <p className="note">필터를 줄이거나 초기화해 주세요.</p>
          {hasFilters ? (
            <CTAButton variant="secondary" onClick={resetFilters}>
              필터 초기화
            </CTAButton>
          ) : null}
        </div>
      ) : (
        <ResultList results={filteredResults} onRequest={handleConsult} />
      )}
    </div>
  );
}
