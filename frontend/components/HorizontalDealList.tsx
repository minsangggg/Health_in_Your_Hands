type DealItem = {
  title: string;
  subtitle: string;
  price: string;
  hospital: string;
  rating: string;
  distance: string;
};

export default function HorizontalDealList({ items }: { items: DealItem[] }) {
  return (
    <div className="scroll-row">
      {items.map((item) => (
        <div key={`${item.title}-${item.hospital}`} className="deal-card">
          <div className="deal-thumb">{item.subtitle}</div>
          <div className="deal-title">{item.title}</div>
          <div className="deal-price">{item.price}</div>
          <div className="deal-meta">{item.distance}</div>
          <div className="deal-meta">
            {item.hospital} · {item.rating}
          </div>
        </div>
      ))}
    </div>
  );
}
