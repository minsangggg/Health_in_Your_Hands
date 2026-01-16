import "./globals.css";
import HeaderNav from "../components/HeaderNav";
import BottomNav from "../components/BottomNav";
import SidePromoBanner from "../components/SidePromoBanner";

export const metadata = {
  title: "시니어 무료견적 - 메디픽",
  description: "백내장·임플란트 시니어 무료견적을 쉽고 빠르게"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="page">
          <div className="left-brand" aria-hidden="true">메디픽</div>
          <HeaderNav />
          <main className="main">
            <div className="container">{children}</div>
          </main>
          <SidePromoBanner />
          <aside className="left-promo" aria-label="앱 설치 안내">
            <div className="left-promo__label">앱에서 견적받고 5% 쿠폰 할인받기</div>
            <div className="left-promo__cta">
              <div className="left-promo__store">
                <span className="left-promo__store-name">Google Play</span>
                <span className="left-promo__store-action">바로가기</span>
              </div>
              <div className="left-promo__store">
                <span className="left-promo__store-name">App Store</span>
                <span className="left-promo__store-action">바로가기</span>
              </div>
              <div className="left-promo__qr" aria-hidden="true">
                QR
              </div>
            </div>
          </aside>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
