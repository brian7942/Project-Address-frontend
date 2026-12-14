type Props = {
  title: string;
  /** 코드 칩(예: ISO 3166-2 "LA-VT"). 없으면 표시하지 않는다. */
  code?: string | null;
  detail: string;
};

/** 지금 선택한 행정 단위를 지도 왼쪽 아래에 보여 주는 카드. */
export default function SelectionCard({ title, code, detail }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute bottom-2 left-2 z-[1500] max-w-[min(20rem,calc(100%-5rem))] rounded-xl bg-white/95 px-3 py-2 shadow-md ring-1 ring-slate-900/10 backdrop-blur"
    >
      <p className="truncate text-base font-semibold text-slate-900">{title}</p>
      <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-600">
        {code && (
          <span className="rounded bg-orange-50 px-1.5 py-0.5 font-medium text-orange-700 ring-1 ring-orange-200">
            {code}
          </span>
        )}
        <span className="truncate">{detail}</span>
      </p>
    </div>
  );
}
