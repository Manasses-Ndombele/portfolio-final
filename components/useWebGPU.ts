"use client";
import { useEffect, useState } from "react";

let cached: Promise<boolean> | null = null;
function check() {
  if (!cached) {
    cached = (async () => {
      try {
        const gpu = (navigator as any).gpu;
        const adapter = gpu ? await gpu.requestAdapter() : null;
        return !!adapter;
      } catch {
        return false;
      }
    })();
  }
  return cached;
}

export function useWebGPU() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let on = true;
    check().then((v) => on && setOk(v));
    return () => { on = false; };
  }, []);
  return ok;
}