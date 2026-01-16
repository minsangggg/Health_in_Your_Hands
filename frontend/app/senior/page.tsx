import FeedBanner from "../../components/FeedBanner";
import AdBanner from "../../components/AdBanner";
import SectionHeader from "../../components/SectionHeader";
import HorizontalDealList from "../../components/HorizontalDealList";
import ActionBanner from "../../components/ActionBanner";
import QuickQuoteCard from "../../components/QuickQuoteCard";
import SpecialDeals from "../../components/SpecialDeals";
import CategoryGrid from "../../components/CategoryGrid";
import StatRow from "../../components/StatRow";
import HomeInfoSection from "../../components/HomeInfoSection";
import Link from "next/link";

export default function SeniorLanding() {
  const visionDeals = [
    {
      title: "시력교정술 검진",
      subtitle: "시력교정",
      price: "0원~",
      hospital: "강남밝은안과",
      rating: "★ 4.8",
      distance: "강남역 140m"
    },
    {
      title: "시력교정술 검진",
      subtitle: "시력교정",
      price: "0원~",
      hospital: "한빛안과",
      rating: "★ 4.7",
      distance: "논현역 340m"
    },
    {
      title: "시력교정술 검진",
      subtitle: "시력교정",
      price: "0원~",
      hospital: "시티라이트안과",
      rating: "★ 4.6",
      distance: "강남역 160m"
    }
  ];

  const implantDeals = [
    {
      title: "임플란트 상담",
      subtitle: "임플란트",
      price: "30만원대",
      hospital: "서울스마일치과",
      rating: "★ 4.7",
      distance: "잠실역 260m"
    },
    {
      title: "임플란트 상담",
      subtitle: "임플란트",
      price: "30만원대",
      hospital: "골든에이지센터",
      rating: "★ 4.6",
      distance: "송파역 140m"
    },
    {
      title: "임플란트 상담",
      subtitle: "임플란트",
      price: "30만원대",
      hospital: "그린라인치과",
      rating: "★ 4.5",
      distance: "합정역 120m"
    }
  ];

  return (
    <div className="feed">
      <section className="promo-frame">
        <AdBanner />
        <div className="promo-frame__side">
          <FeedBanner />
        </div>
      </section>
      <SpecialDeals />
      <CategoryGrid />
      <Link href="/senior/specials" className="specials-all">
        <span className="specials-all__icon" aria-hidden="true">
          ⚙️
        </span>
        <span>모든 특가전 모아보기</span>
        <span className="specials-all__arrow" aria-hidden="true">
          ›
        </span>
      </Link>
      <QuickQuoteCard />
      <section className="section-block">
        <SectionHeader
          title="시력교정술 검진 0원 ~"
          actionLabel="더보기"
          actionHref="/senior/quote"
        />
        <HorizontalDealList items={visionDeals} />
        <p className="note">
          병원이 제출한 치료상품을 낮은 가격순으로 게시합니다. 같은 가격이라면
          평점·리뷰 수가 높은 병원이 먼저 표시됩니다.
        </p>
      </section>
      <ActionBanner />
      <section className="section-block">
      <SectionHeader
        title="30만원대 임플란트"
        actionLabel="더보기"
        actionHref="/senior/quote"
      />
      <HorizontalDealList items={implantDeals} />
      <p className="note">30만원 이상, 40만원 미만 임플란트 상품을 모아봤어요.</p>
    </section>
      <StatRow />
      <HomeInfoSection />
    </div>
  );
}
