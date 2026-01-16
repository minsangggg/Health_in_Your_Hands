import Link from "next/link";

type PageProps = {
  params: {
    slug: string;
  };
};

const hospitalDetails: Record<
  string,
  { summary: string; specialties: string[]; region: string }
> = {
  "한빛안과": {
    summary: "백내장과 시력교정 중심 상담을 제공합니다.",
    specialties: ["백내장", "라식/라섹"],
    region: "서울 강남구"
  },
  "비앤빛안과": {
    summary: "라식/라섹 맞춤 상담을 진행합니다.",
    specialties: ["라식", "라섹"],
    region: "서울 강남구"
  },
  "더이쁨풀의원": {
    summary: "시술 패키지 상담과 맞춤 안내를 제공합니다.",
    specialties: ["시술 패키지", "피부 시술"],
    region: "서울 강남구"
  }
};

export default function HospitalDetailPage({ params }: PageProps) {
  const hospitalName = decodeURIComponent(params.slug);
  const details = hospitalDetails[hospitalName];

  return (
    <div className="section">
      <div className="card hospital-detail">
        <Link href="/senior" className="note hospital-detail__back">
          ← 시니어 홈으로
        </Link>
        <h2>{hospitalName}</h2>
        {details ? (
          <>
            <p className="note">{details.summary}</p>
            <div className="hospital-detail__meta">
              <span>지역: {details.region}</span>
              <span>진료: {details.specialties.join(" · ")}</span>
            </div>
          </>
        ) : (
          <p className="note">병원 상세 정보는 준비 중입니다.</p>
        )}
        <Link href="/senior/quote" className="cta cta-primary">
          무료견적 받기
        </Link>
      </div>
    </div>
  );
}
