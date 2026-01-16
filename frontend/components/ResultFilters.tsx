"use client";

type PriceBand = {
  id: string;
  label: string;
};

export default function ResultFilters({
  regions,
  priceBands,
  selectedRegions,
  selectedPriceBands,
  ratingOnly,
  onToggleRegion,
  onTogglePriceBand,
  onToggleRating,
  onReset
}: {
  regions: string[];
  priceBands: PriceBand[];
  selectedRegions: string[];
  selectedPriceBands: string[];
  ratingOnly: boolean;
  onToggleRegion: (region: string) => void;
  onTogglePriceBand: (bandId: string) => void;
  onToggleRating: () => void;
  onReset: () => void;
}) {
  const hasFilters =
    selectedRegions.length > 0 || selectedPriceBands.length > 0 || ratingOnly;

  return (
    <div className="filter-bar">
      <div className="filter-head">
        <strong className="filter-title">필터</strong>
        {hasFilters && (
          <button type="button" className="filter-reset" onClick={onReset}>
            초기화
          </button>
        )}
      </div>

      <div className="filter-group">
        <span className="filter-label">지역</span>
        <div className="filter-row">
          {regions.map((region) => {
            const active = selectedRegions.includes(region);
            return (
              <button
                key={region}
                type="button"
                className={`filter-pill${active ? " filter-pill--active" : ""}`}
                onClick={() => onToggleRegion(region)}
              >
                {region}
              </button>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">가격</span>
        <div className="filter-row">
          {priceBands.map((band) => {
            const active = selectedPriceBands.includes(band.id);
            return (
              <button
                key={band.id}
                type="button"
                className={`filter-pill${active ? " filter-pill--active" : ""}`}
                onClick={() => onTogglePriceBand(band.id)}
              >
                {band.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">평점</span>
        <div className="filter-row">
          <button
            type="button"
            className={`filter-pill${ratingOnly ? " filter-pill--active" : ""}`}
            onClick={onToggleRating}
          >
            4.5 이상
          </button>
        </div>
      </div>
    </div>
  );
}
