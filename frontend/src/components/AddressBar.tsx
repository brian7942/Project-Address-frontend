"use client";

import { ChevronRight } from "lucide-react";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type Option = { value: string; label: string };

type FieldProps = {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder: string;
  className?: string;
};

function Field({ value, onChange, options, placeholder, className }: FieldProps) {
  return (
    <Select value={value} onValueChange={(v: string) => onChange(v || "")}>
      <SelectTrigger
        aria-label={placeholder}
        className={cn(
          "h-9 rounded-lg border-0 bg-transparent px-2 text-sm font-medium text-slate-900 shadow-none",
          "hover:bg-slate-100 focus:ring-2 focus:ring-orange-300 data-[placeholder]:font-normal data-[placeholder]:text-slate-500",
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent sideOffset={6} className="z-[3000] rounded-lg p-0 text-sm">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className="py-1.5 text-sm">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Sep() {
  return <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-slate-300" />;
}

type Props = {
  country: string;
  province: string;
  district: string;
  countryOpts: Option[];
  provinceOpts: Option[];
  districtOpts: Option[];
  onCountry: (v: string) => void;
  onProvince: (v: string) => void;
  onDistrict: (v: string) => void;
};

/** Country › Province › District 를 한 줄 "주소 바"로 보여 주는 선택기. 하위 단계는 상위를 고른 뒤에 나타난다. */
export default function AddressBar({
  country,
  province,
  district,
  countryOpts,
  provinceOpts,
  districtOpts,
  onCountry,
  onProvince,
  onDistrict,
}: Props) {
  return (
    <nav
      aria-label="Address"
      className="flex w-[calc(100vw-1rem)] items-center gap-0.5 rounded-xl bg-white/95 p-1 shadow-md ring-1 ring-slate-900/10 backdrop-blur sm:w-auto"
    >
      <Field
        value={country}
        onChange={onCountry}
        options={countryOpts}
        placeholder="Country"
        className="w-[5.5rem] shrink-0 sm:w-32"
      />
      {country && (
        <>
          <Sep />
          <Field
            value={province}
            onChange={onProvince}
            options={provinceOpts}
            placeholder="Province"
            className="min-w-0 flex-1 sm:w-44 sm:flex-none"
          />
        </>
      )}
      {province && (
        <>
          <Sep />
          <Field
            value={district}
            onChange={onDistrict}
            options={districtOpts}
            placeholder="District"
            className="min-w-0 flex-1 sm:w-40 sm:flex-none"
          />
        </>
      )}
    </nav>
  );
}
