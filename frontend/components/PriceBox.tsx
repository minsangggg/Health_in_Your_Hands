export default function PriceBox({ min, max }: { min: number; max: number }) {
  const format = (value: number) => `${Math.round(value / 10000).toLocaleString("ko-KR")}만원`;
  return (
    <div className="price">
      {format(min)} - {format(max)}
    </div>
  );
}
