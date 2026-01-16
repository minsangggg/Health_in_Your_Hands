import MyPageView from "../../../components/MyPageView";
import BodyClass from "../../../components/BodyClass";

export default function SeniorMyPage() {
  return (
    <>
      <BodyClass className="page-mypage" />
      <div className="section section--tight">
        <MyPageView />
      </div>
    </>
  );
}
