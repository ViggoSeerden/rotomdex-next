import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { ReadonlyURLSearchParams } from "next/navigation";

export function SetParam(
  pathname: string,
  searchParams: ReadonlyURLSearchParams,
  router: AppRouterInstance,
  key: string,
  value: string | string[]
) {
  const params = new URLSearchParams(searchParams);
  if (Array.isArray(value)) {
    if (value.length > 0) {
      params.set(key, value.join(","));
    } else {
      params.delete(key);
    }
  } else {
    if (value.length > 0) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
  }
  router.replace(`${pathname}?${params.toString()}`, { scroll: false });
}
