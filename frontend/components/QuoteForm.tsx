"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CTAButton from "./CTAButton";
import ProgressBar from "./ProgressBar";
import { createQuoteRequest } from "../lib/api";
import { getOrCreateUserKey } from "../lib/storage";

const steps = ["기본 정보", "활동 수준", "지역 선택"];

export default function QuoteForm({
  defaultTreatment
}: {
  defaultTreatment: "cataract" | "implant";
}) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    treatment: defaultTreatment,
    ageGroup: "",
    activityLevel: "",
    region: ""
  });

  const stepTitle = useMemo(() => steps[stepIndex], [stepIndex]);

  const handleNext = async () => {
    setError("");

    if (stepIndex === 0 && (!form.treatment || !form.ageGroup)) {
      setError("치료와 연령을 선택해 주세요.");
      return;
    }

    if (stepIndex === 1 && !form.activityLevel) {
      setError("활동 수준을 선택해 주세요.");
      return;
    }

    if (stepIndex === 2 && !form.region) {
      setError("선호 지역을 선택해 주세요.");
      return;
    }

    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
      return;
    }

    try {
      setSubmitting(true);
      const userKey = getOrCreateUserKey();
      const treatmentId = form.treatment === "implant" ? 2 : 1;
      const response = await createQuoteRequest({
        user_key: userKey,
        treatment_id: treatmentId,
        age_group: form.ageGroup,
        activity_level: form.activityLevel,
        preferred_region: form.region
      });
      router.push(`/senior/result/${response.id}`);
    } catch (submitError) {
      setError("오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-shell">
      <h2>시니어 무료견적</h2>
      <p className="step-indicator">
        현재 {stepIndex + 1} / {steps.length} 단계 · {stepTitle}
      </p>
      <ProgressBar current={stepIndex + 1} total={steps.length} />

      <div className="form-grid" style={{ marginTop: "18px" }}>
        {stepIndex === 0 && (
          <>
            <label className="label">치료 선택</label>
            <select
              className="select"
              value={form.treatment}
              onChange={(event) =>
                setForm({ ...form, treatment: event.target.value as "cataract" | "implant" })
              }
            >
              <option value="cataract">백내장</option>
              <option value="implant">임플란트</option>
            </select>

            <label className="label">연령대</label>
            <select
              className="select"
              value={form.ageGroup}
              onChange={(event) => setForm({ ...form, ageGroup: event.target.value })}
            >
              <option value="">선택해 주세요</option>
              <option value="60-69">60~69세</option>
              <option value="70-79">70~79세</option>
              <option value="80+">80세 이상</option>
            </select>
          </>
        )}

        {stepIndex === 1 && (
          <>
            <label className="label">주요 활동</label>
            <select
              className="select"
              value={form.activityLevel}
              onChange={(event) => setForm({ ...form, activityLevel: event.target.value })}
            >
              <option value="">선택해 주세요</option>
              <option value="low">적음</option>
              <option value="medium">보통</option>
              <option value="high">많음</option>
            </select>
          </>
        )}

        {stepIndex === 2 && (
          <>
            <label className="label">선호 지역</label>
            <select
              className="select"
              value={form.region}
              onChange={(event) => setForm({ ...form, region: event.target.value })}
            >
              <option value="">선택해 주세요</option>
              <option value="강남">강남</option>
              <option value="송파">송파</option>
              <option value="마포">마포</option>
              <option value="분당">분당</option>
              <option value="인천">인천</option>
            </select>
          </>
        )}
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="form-actions">
        <CTAButton
          variant="secondary"
          onClick={() => setStepIndex(Math.max(stepIndex - 1, 0))}
        >
          이전
        </CTAButton>
        <CTAButton variant="primary" onClick={handleNext}>
          {submitting ? "전송 중..." : stepIndex === steps.length - 1 ? "견적 받기" : "다음"}
        </CTAButton>
      </div>
    </div>
  );
}
