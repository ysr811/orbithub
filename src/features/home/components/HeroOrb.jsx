"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Optimized planetary orb horizon shader inspired by ReactBits Orb.
// Uses at most 1 snoise3 call per pixel (gated to the horizon band), precomputed uRotCS,
// fast trig harmonics for secondary detail, and exp/multiply replacements for pow().
const FRAGMENT_SHADER = `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform vec2 uRotCS;
  uniform float uDetail;
  uniform float uStars;

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
    p3 += dot(p3, p3.yxz + 19.19);
    return -1.0 + 2.0 * fract(vec3(
      p3.x + p3.y,
      p3.x + p3.z,
      p3.y + p3.z
    ) * p3.zyx);
  }

  float snoise3(vec3 p) {
    const float K1 = 0.333333333;
    const float K2 = 0.166666667;

    vec3 i = floor(p + (p.x + p.y + p.z) * K1);
    vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);

    vec3 e = step(vec3(0.0), d0 - d0.yzx);
    vec3 i1 = e * (1.0 - e.zxy);
    vec3 i2 = 1.0 - e.zxy * (1.0 - e);

    vec3 d1 = d0 - (i1 - K2);
    vec3 d2 = d0 - (i2 - 2.0 * K2);
    vec3 d3 = d0 - (1.0 - 3.0 * K2);

    vec4 h = max(0.6 - vec4(
      dot(d0, d0),
      dot(d1, d1),
      dot(d2, d2),
      dot(d3, d3)
    ), 0.0);

    vec4 h2 = h * h;
    vec4 n = h2 * h2 * vec4(
      dot(d0, hash33(i)),
      dot(d1, hash33(i + i1)),
      dot(d2, hash33(i + i2)),
      dot(d3, hash33(i + 1.0))
    );

    return dot(vec4(31.316), n);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 res = max(uResolution, vec2(1.0));
    vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
    vec2 mouseUv = (uMouse - 0.5 * res) / res.y;

    // Gentle cursor-driven parallax tilt + continuous ambient float
    vec2 tiltOffset = mouseUv * 0.055 * uHover;
    vec2 ambientOffset = vec2(sin(uTime * 0.55) * 0.024, cos(uTime * 0.42) * 0.016);
    vec2 p = uv - tiltOffset - ambientOffset;

    float baseRadius = 2.08;
    vec2 orbCenter = vec2(0.0, 1.94);

    vec2 toCursor = uv - mouseUv;
    float cursorDist2 = dot(toCursor, toCursor);
    float cursorDist = sqrt(cursorDist2);
    float cursorInfluence = exp(-cursorDist2 * 4.2) * uHover;

    float radialDist = length(p - orbCenter);
    float rawSd = radialDist - baseRadius;

    // Precomputed rotation matrix from JS uniform uRotCS = (cos, sin)
    float ca = uRotCS.x;
    float sa = uRotCS.y;
    vec2 swirl = vec2(-toCursor.y, toCursor.x) * (0.22 * cursorInfluence);
    vec2 rotP = mat2(ca, -sa, sa, ca) * (p - vec2(0.0, -0.1) + swirl);

    // Gate the single snoise3 call to the active horizon band; use fast trig harmonics elsewhere
    float n1 = 0.0;
    if (rawSd > -0.55 && rawSd < 0.55) {
      n1 = snoise3(vec3(rotP * 2.1, uTime * 0.42));
    } else {
      n1 = sin(rotP.x * 2.3 + uTime * 0.45) * cos(rotP.y * 2.1 - uTime * 0.38) * 0.55;
    }

    // Fast trig harmonic replaces secondary snoise3 calls
    float n2 = sin(rotP.x * 4.4 + uTime * 0.75 + n1 * 1.6) *
               cos(rotP.y * 4.1 - uTime * 0.62 + 1.4);
    float plasma = n1 * 0.68 + n2 * 0.32;

    float ambientWave = sin(uv.x * 5.4 + uTime * 1.05) * 0.020 + cos(uv.x * 9.2 - uTime * 1.4) * 0.012;
    float hoverWave = sin(uv.x * 8.5 + uTime * 1.6 - mouseUv.x * 5.0) * 0.022 * uHover;
    float cursorWave = sin(cursorDist * 14.0 - uTime * 2.8) * 0.026 * cursorInfluence;
    float rimWarp = plasma * (0.048 + 0.036 * uHover) + ambientWave + hoverWave + cursorWave;

    float pull = clamp((mouseUv.y - p.y) * 0.22, -0.14, 0.14) * cursorInfluence;
    float sd = rawSd + rimWarp + pull;

    vec3 deepSpace = vec3(0.043, 0.055, 0.165);   // #0B0E2A
    vec3 midNavy   = vec3(0.020, 0.165, 0.415);   // #052A6A
    vec3 royalBlue = vec3(0.016, 0.355, 0.785);   // #045BC8
    vec3 electric  = vec3(0.078, 0.525, 0.992);   // #1486FD
    vec3 cyanGlow  = vec3(0.415, 0.715, 1.000);   // #6AB6FF
    vec3 softSky   = vec3(0.790, 0.895, 0.995);   // #CAE4FE
    vec3 bgLight   = vec3(0.973, 0.976, 0.996);   // #F8F9FE

    float aboveMix = smoothstep(-0.42, 0.02, sd);
    vec3 skyColor = mix(deepSpace, midNavy, smoothstep(-0.48, -0.06, sd));
    skyColor = mix(skyColor, royalBlue, smoothstep(-0.18, 0.02, sd));

    // Fast Gaussian approximations instead of pow()
    float rimBand = exp(-sd * sd * 62.0);
    float coreDist = sd - 0.015;
    float rimCore = exp(-coreDist * coreDist * 165.0);
    float swirlMod = 0.82 + 0.18 * (n1 * 0.6 + n2 * 0.4);

    vec3 lowerColor = mix(electric, cyanGlow, smoothstep(0.01, 0.14, sd));
    lowerColor = mix(lowerColor, softSky, smoothstep(0.11, 0.29, sd));
    lowerColor = mix(lowerColor, bgLight, smoothstep(0.24, 0.52, sd));

    vec3 col = mix(skyColor, lowerColor, smoothstep(-0.02, 0.08, sd));

    col += electric * rimBand * 0.42 * swirlMod;
    col += cyanGlow * rimCore * 0.18 * (0.85 + 0.15 * n2);
    float flowPulse = 0.5 + 0.5 * sin(p.x * 3.4 - uTime * 1.15 + n1 * 2.4);
    col += cyanGlow * rimBand * flowPulse * 0.15;

    float sideGlow = smoothstep(0.15, 1.05, abs(uv.x)) * smoothstep(-0.45, 0.28, sd) * (1.0 - smoothstep(0.04, 0.35, sd));
    col += vec3(0.04, 0.28, 0.72) * sideGlow * 0.38;

    float flareMask = 0.38 + 0.62 * exp(-abs(sd) * 4.5);
    float innerHalo = exp(-cursorDist2 * 10.0) * uHover;
    float outerHalo = cursorInfluence * 0.48;
    float cursorSwirl = 0.75 + 0.25 * (n1 * 0.5 + n2 * 0.5);

    float darkZoneFade = 1.0 - smoothstep(0.20, 0.48, sd);
    col += electric * outerHalo * flareMask * darkZoneFade * cursorSwirl * 0.58;
    col += cyanGlow * innerHalo * flareMask * darkZoneFade * 0.42;

    // Twinkling stars in deep sky gated by uStars; vertical streaks gated by uDetail
    float starMask = smoothstep(0.02, -0.14, sd) * (1.0 - smoothstep(0.45, 0.55, uv.y) * 0.2);
    if (uStars > 0.5 && starMask > 0.01) {
      vec2 starGrid = uv * 28.0;
      vec2 cell = floor(starGrid);
      vec2 local = fract(starGrid) - 0.5;
      float rnd = hash21(cell);
      if (rnd > 0.945) {
        vec2 starPos = vec2(hash21(cell + 13.7), hash21(cell + 29.3)) - 0.5;
        float dStar = length(local - starPos * 0.65);
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.6 + rnd * 2.5) + rnd * 40.0);
        float star = smoothstep(0.09, 0.0, dStar) * twinkle * starMask;
        col += vec3(0.75, 0.88, 1.0) * star * 0.85;
      }
    }

    if (uDetail > 0.5 && starMask > 0.01) {
      // Repeated multiplication instead of pow(..., 14.0)
      float s1 = max(0.0, sin(uv.x * 16.0 + n1 * 1.4));
      float s2 = s1 * s1;
      float s4 = s2 * s2;
      float s8 = s4 * s4;
      float streakWave = s8 * s4 * s2;
      float streakFade = smoothstep(-0.35, -0.04, sd) * smoothstep(0.48, 0.06, uv.y);
      col += electric * streakWave * streakFade * (0.09 + 0.06 * cursorInfluence);
    }

    float topVignette = smoothstep(0.18, 0.52, uv.y);
    col = mix(col, deepSpace, topVignette * 0.32 * aboveMix);

    float bottomBlend = smoothstep(0.32, 0.52, -uv.y + 0.04);
    col = mix(col, bgLight, bottomBlend * 0.45);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function isSoftwareRenderer(gl) {
  try {
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "")
      : String(gl.getParameter(gl.RENDERER) || "");
    return /swiftshader|llvmpipe|basic render|software/i.test(renderer);
  } catch {
    return false;
  }
}

export default function HeroOrb() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const isLowTier = Boolean(
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
        window.matchMedia("(pointer: coarse)").matches
    );

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: isLowTier ? "low-power" : "default",
    });

    if (!gl) return;

    // Bail out on CPU software renderers so the static fallback image runs at 0% CPU
    if (isSoftwareRenderer(gl)) {
      return;
    }

    const vertShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertShader || !fragShader) {
      if (vertShader) gl.deleteShader(vertShader);
      if (fragShader) gl.deleteShader(fragShader);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      return;
    }

    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uHover = gl.getUniformLocation(program, "uHover");
    const uRotCS = gl.getUniformLocation(program, "uRotCS");
    const uDetail = gl.getUniformLocation(program, "uDetail");
    const uStars = gl.getUniformLocation(program, "uStars");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const saveData = Boolean(navigator.connection?.saveData);

    // Enable stars unless reduced motion, data saver, or low battery mode is active
    let starsEnabled = !(prefersReducedMotion || saveData);
    let battery = null;
    let onBattery = null;
    navigator.getBattery?.()
      .then((b) => {
        battery = b;
        onBattery = () => {
          starsEnabled =
            !(prefersReducedMotion || saveData) &&
            (b.charging || b.level > 0.2);
        };
        onBattery();
        b.addEventListener("levelchange", onBattery);
        b.addEventListener("chargingchange", onBattery);
      })
      .catch(() => {});

    // Adaptive resolution scaling and frame rate cap
    let maxDpr = isLowTier ? 0.65 : 1.0;
    let targetFps = isLowTier ? 30 : 60;
    let detailLevel = isLowTier ? 0.0 : 1.0;
    let downshifted = isLowTier;

    let cachedRect = container.getBoundingClientRect();
    let width = 1;
    let height = 1;

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      hover: 0,
      targetHover: 0,
      rot: 0,
    };

    const resize = () => {
      cachedRect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = Math.max(1, Math.round(cachedRect.width * dpr));
      height = Math.max(1, Math.round(cachedRect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const refreshRect = () => {
      cachedRect = container.getBoundingClientRect();
    };

    const renderFrame = (timeSec) => {
      gl.uniform1f(uTime, timeSec);
      gl.uniform2f(uResolution, width, height);
      gl.uniform2f(uMouse, pointer.x * width, (1 - pointer.y) * height);
      gl.uniform1f(uHover, pointer.hover);
      gl.uniform2f(uRotCS, Math.cos(pointer.rot), Math.sin(pointer.rot));
      gl.uniform1f(uDetail, detailLevel);
      gl.uniform1f(uStars, starsEnabled ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    renderFrame(0);
    canvas.style.opacity = "1";

    if (prefersReducedMotion || saveData) {
      window.addEventListener("resize", resize, { passive: true });
      return () => {
        window.removeEventListener("resize", resize);
        if (battery && onBattery) {
          battery.removeEventListener("levelchange", onBattery);
          battery.removeEventListener("chargingchange", onBattery);
        }
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertShader);
        gl.deleteShader(fragShader);
      };
    }

    const onPointerMove = (event) => {
      const rect = cachedRect;
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside && rect.width > 0 && rect.height > 0) {
        pointer.targetX = (event.clientX - rect.left) / rect.width;
        pointer.targetY = (event.clientY - rect.top) / rect.height;
        pointer.targetHover = 1;
      } else {
        pointer.targetHover = 0;
      }
    };

    const onPointerLeave = () => {
      pointer.targetHover = 0;
    };

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let lastTs = performance.now();
    let lastDrawTs = lastTs;
    let elapsedSec = 0;
    let slowFrames = 0;
    let frameSumMs = 0;

    const tick = (now) => {
      rafId = 0;
      if (!isVisible || !isTabVisible) return;

      const minIntervalMs = 1000 / targetFps;
      const sinceDraw = now - lastDrawTs;
      if (sinceDraw < minIntervalMs * 0.92) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      lastDrawTs = now;
      elapsedSec += dt;

      // Runtime watchdog: downshift resolution and FPS if 18 consecutive frames average > 36ms
      if (!downshifted) {
        frameSumMs += sinceDraw;
        slowFrames += 1;
        if (slowFrames >= 18) {
          if (frameSumMs / slowFrames > 36) {
            downshifted = true;
            maxDpr = 0.55;
            targetFps = 30;
            detailLevel = 0.0;
            starsEnabled = false;
            resize();
          }
          slowFrames = 0;
          frameSumMs = 0;
        }
      }

      const lerpFactor = 1 - Math.exp(-dt * 5.5);
      pointer.x += (pointer.targetX - pointer.x) * lerpFactor;
      pointer.y += (pointer.targetY - pointer.y) * lerpFactor;
      pointer.hover +=
        (pointer.targetHover - pointer.hover) * (1 - Math.exp(-dt * 4.2));
      pointer.rot += dt * (0.15 + pointer.hover * 0.22);

      renderFrame(elapsedSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isTabVisible) {
        lastTs = performance.now();
        lastDrawTs = lastTs;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        refreshRect();
        startLoop();
      } else {
        stopLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          refreshRect();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );

    observer.observe(container);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", refreshRect, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", refreshRect);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (battery && onBattery) {
        battery.removeEventListener("levelchange", onBattery);
        battery.removeEventListener("chargingchange", onBattery);
      }
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full -z-20 opacity-0 transition-opacity duration-300"
    />
  );
}
