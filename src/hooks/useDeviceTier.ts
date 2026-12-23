import { useEffect, useState } from 'react';

export type DeviceTier = 'high' | 'mid' | 'low';

export interface DeviceCapabilities {
  tier: DeviceTier;
  isTouch: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
  isSoftwareGl: boolean;
  particleCount: number;
  maxDpr: number;
  enablePostprocessing: boolean;
  enableTransmission: boolean;
  enableAntialias: boolean;
}

function detectWebGLInfo(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined') {
    return { supported: true, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

function computeCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return {
      tier: 'high',
      isTouch: false,
      isMobile: false,
      reducedMotion: false,
      webglSupported: true,
      isSoftwareGl: false,
      particleCount: 4000,
      maxDpr: 1.75,
      enablePostprocessing: true,
      enableTransmission: true,
      enableAntialias: true,
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch =
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0;
  const isMobile = window.innerWidth < 768;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const { supported: webglSupported, isSoftwareGl } = detectWebGLInfo();

  let tier: DeviceTier = 'high';
  if (isMobile || deviceMemory <= 2 || cores <= 2) {
    tier = 'low';
  } else if (isTouch || deviceMemory <= 4 || cores <= 4 || window.innerWidth < 1100) {
    tier = 'mid';
  }

  const particleCount = tier === 'high' ? 4000 : tier === 'mid' ? 1500 : 600;
  const maxDpr = isSoftwareGl ? 1 : tier === 'high' ? 1.75 : tier === 'mid' ? 1.35 : 1.15;

  return {
    tier,
    isTouch,
    isMobile,
    reducedMotion,
    webglSupported,
    isSoftwareGl,
    particleCount,
    maxDpr,
    enablePostprocessing: tier === 'high' && !isSoftwareGl && !reducedMotion,
    enableTransmission: tier === 'high' && !isSoftwareGl,
    enableAntialias: !isMobile && !isSoftwareGl,
  };
}

/**
 * Adaptive device-tier hook.
 * Detects WebGL support, software rasterizers, touch/mobile viewports, device memory,
 * and reduced-motion preferences so 3D fidelity scales cleanly.
 */
export function useDeviceTier(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(() => computeCapabilities());

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleUpdate = () => setCaps(computeCapabilities());

    motionQuery.addEventListener('change', handleUpdate);
    window.addEventListener('resize', handleUpdate, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', handleUpdate);
      window.removeEventListener('resize', handleUpdate);
    };
  }, []);

  return caps;
}
