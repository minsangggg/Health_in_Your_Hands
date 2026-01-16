const stats = [
  { label: "인증된 리뷰", value: "226,104개" },
  { label: "회원 수", value: "2,621,554명" },
  { label: "의사 수", value: "85,862명" }
];

const linkGroups = [
  ["메디픽 소개", "인재채용", "병원 · 의사회원 / 광고문의"],
  ["공지사항", "이용약관", "개인정보처리방침", "위치정보 이용약관"]
];

export default function HomeInfoSection() {
  return (
    <section className="home-info">
      <div className="home-info__stats">
        {stats.map((item) => (
          <div key={item.label} className="home-info__stat">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

      <div className="home-info__links">
        {linkGroups.map((group, index) => (
          <div key={`group-${index}`} className="home-info__link-row">
            {group.map((label) => (
              <span key={label} className="home-info__link">
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="home-info__company">
        <p>
          사업자: 메디픽 주식회사 | 대표자: 박민상
          <br />
          사업자등록번호: 123-45-06789
          <br />
          통신판매업신고: 제2000-경기고양-06111
          <br />
          주소: 경기도 고양시 일산동구
          <br />
          제휴문의: parkss6468@gmail.com
          <br />
          이용문의/요청: parkss6468@gmail.com
        </p>
        <p>
          Copyright 2017. ModooDoc Inc. All rights reserved.
          <br />
          자사 사이트에 게시된 모든 콘텐츠 등 저작권은 메디픽에 있습니다.
          <br />
          
        </p>
      </div>
    </section>
  );
}
