import { useEffect, useRef, DependencyList } from "react";
import gsap from "gsap";

/**
 * Local shim for `gsap/react` (useGSAP hook).
 * Uses gsap.context() for scoped animations and automatic cleanup on unmount.
 */
export function useGSAP(
  callback: (ctx: gsap.Context) => void | (() => void),
  dependencies?: DependencyList
) {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    contextRef.current = gsap.context((ctx) => {
      callback(ctx);
    });

    return () => {
      contextRef.current?.revert();
      contextRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
