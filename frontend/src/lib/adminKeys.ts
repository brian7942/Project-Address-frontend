/**
 * District 데이터(GADM)의 HASC_2("LA.XS.XB")에서 상위 주의 ISO 3166-2 코드("LA-XS")를 뽑는다.
 *
 * 주 경계(geoBoundaries)는 같은 ISO 코드를 shapeISO로 갖고 있어서 코드로 두 데이터를 연결할 수 있다.
 * 두 데이터의 주 이름 철자가 달라(Attapeu/Attapu, Xaignabouli/Xaignabouri …) 이름으로는 11개 주가 안 이어진다.
 */

// 코드가 다르게 적힌 주: GADM은 Xaisomboun을 LA.XS, geoBoundaries는 LA-XN으로 적는다.
const GADM_TO_GEOBOUNDARIES_ISO: Readonly<Record<string, string>> = { "LA-XS": "LA-XN" };

export function provinceKeyFromHasc(props: Record<string, unknown>): string | undefined {
  const hasc = props.HASC_2;
  if (typeof hasc !== "string") return undefined;
  const segments = hasc.split(".");
  if (segments.length < 2 || !segments[0] || !segments[1]) return undefined;
  const iso = `${segments[0]}-${segments[1]}`;
  return GADM_TO_GEOBOUNDARIES_ISO[iso] ?? iso;
}
