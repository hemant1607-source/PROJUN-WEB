import React, { useEffect, useRef } from 'react';

/**
 * LiquidGlassCanvas
 *
 * One fixed, full-screen WebGL canvas that draws the marked liquid-glass
 * effect over every capsule, button, badge, pill and text field in the app.
 *
 * Marked effect values: Strength 1.00, Fringe 0.03, Blur 0.6,
 * Saturate 1.15, Drift On, Radius 999 (full capsule where the element is
 * pill-shaped). The centre stays clear, light bends only at the edges,
 * strongest at the very edge and fading into the centre, with a hairline
 * rim and a soft shadow. No CSS blur / backdrop-filter is used.
 *
 * The canvas is pointer-events: none, so taps, focus and screen readers
 * behave exactly as before. Text stays flat and readable under the clear
 * centre of the glass.
 */

const MAX_RECTS = 64;
const SELECTOR = [
  'button',
  '.btn',
  '[role="button"]',
  'input',
  'select',
  'textarea',
  '.badge',
  '.accessibility-pill',
  '.cute-pill-btn',
  '.cute-game-badge',
  '[class*="capsule"]',
  '[class*="chip"]',
  '[class*="pill"]',
].join(', ');

const VERTEX_SHADER = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec3 iResolution;
uniform float iTime;
uniform vec4 iMouse;
uniform int uCount;
uniform vec4 uRects[${MAX_RECTS}];   /* x, y (from bottom), width, height */
uniform float uRadius[${MAX_RECTS}];

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 sdfNormal(vec2 p, vec2 b, float r) {
  float e = 1.5;
  float dx = sdRoundBox(p + vec2(e, 0.0), b, r) - sdRoundBox(p - vec2(e, 0.0), b, r);
  float dy = sdRoundBox(p + vec2(0.0, e), b, r) - sdRoundBox(p - vec2(0.0, e), b, r);
  vec2 n = vec2(dx, dy);
  float l = length(n);
  return l > 0.0001 ? n / l : vec2(0.0, 1.0);
}

/* The app background, sampled through the glass. Same dark navy as the
   page background (#060913 / #0b1120) with a faint dot structure so the
   edge bending is visible. No purple, no glow gradient. */
vec3 backdrop(vec2 pos) {
  vec3 base = vec3(0.043, 0.067, 0.125);
  vec2 grid = abs(fract(pos / 28.0) - 0.5);
  float dotMask = smoothstep(0.46, 0.5, max(grid.x, grid.y));
  base += dotMask * 0.035;
  float line = smoothstep(0.985, 1.0, sin((pos.x + pos.y) * 0.012));
  base += line * 0.02;
  return base;
}

vec3 sampleBlur(vec2 pos) {
  float px = 0.6; /* Blur 0.6 */
  vec3 c = backdrop(pos) * 0.4;
  c += backdrop(pos + vec2( px, 0.0)) * 0.15;
  c += backdrop(pos + vec2(-px, 0.0)) * 0.15;
  c += backdrop(pos + vec2(0.0,  px)) * 0.15;
  c += backdrop(pos + vec2(0.0, -px)) * 0.15;
  return c;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float dpr = max(iMouse.z, 1.0);
  vec3 col = vec3(0.0);
  float alpha = 0.0;

  for (int i = 0; i < ${MAX_RECTS}; i++) {
    if (i < uCount) {
      vec4 rect = uRects[i];
      vec2 center = rect.xy + rect.zw * 0.5;
      vec2 halfSize = rect.zw * 0.5;
      float radius = min(uRadius[i], min(halfSize.x, halfSize.y));
      vec2 p = frag - center;
      float d = sdRoundBox(p, halfSize, radius);
      float mask = smoothstep(1.5, -1.5, d);

      /* Soft shadow under the capsule */
      float shadowD = sdRoundBox(p - vec2(0.0, -10.0 * dpr), halfSize, radius);
      float shadow = smoothstep(20.0 * dpr, -4.0 * dpr, shadowD) * 0.20 * (1.0 - mask);
      if (shadow > alpha) {
        col = mix(col, vec3(0.0), shadow);
        alpha = max(alpha, shadow);
      }

      if (mask > 0.001) {
        vec2 n = sdfNormal(p, halfSize, radius);
        float depth = max(-d, 0.0);
        float edge = 1.0 - smoothstep(0.0, 34.0 * dpr, depth);
        edge = pow(edge, 1.6); /* strongest at the edge, zero in the centre */

        float drift = 1.0 + 0.05 * sin(iTime * 0.8 + float(i)); /* Drift On */
        vec2 disp = n * edge * 30.0 * dpr * drift; /* Strength 1.00 */

        /* Fringe 0.03: each colour bends by a slightly different amount */
        vec3 glass;
        glass.r = sampleBlur(frag - disp * 1.03).r;
        glass.g = sampleBlur(frag - disp * 1.00).g;
        glass.b = sampleBlur(frag - disp * 0.97).b;

        float lum = dot(glass, vec3(0.299, 0.587, 0.114));
        glass = mix(vec3(lum), glass, 1.15); /* Saturate 1.15 */
        glass += edge * 0.10;                 /* light pooling at the rim */

        /* Hairline rim only, no thick border */
        float rim = smoothstep(1.2 * dpr, 0.0, abs(d));
        glass += rim * 0.22;

        /* Clear centre so text stays flat and readable */
        float a = mask * (0.05 + edge * 0.42 + rim * 0.30);
        col = mix(col, glass, a);
        alpha = max(alpha, a);
      }
    }
  }

  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Liquid glass shader error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const LiquidGlassCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    if (!gl) return; // Older device without WebGL: app works without glass.

    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'iResolution'),
      time: gl.getUniformLocation(program, 'iTime'),
      mouse: gl.getUniformLocation(program, 'iMouse'),
      count: gl.getUniformLocation(program, 'uCount'),
      rects: gl.getUniformLocation(program, 'uRects[0]'),
      radius: gl.getUniformLocation(program, 'uRadius[0]'),
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mouse: [number, number] = [0, 0];
    let rectData = new Float32Array(MAX_RECTS * 4);
    let radiusData = new Float32Array(MAX_RECTS);
    let rectCount = 0;
    let raf = 0;
    let disposed = false;

    const setCanvasSize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    const collectRects = () => {
      const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
      const seen = new Set<HTMLElement>();
      let count = 0;
      for (const el of elements) {
        if (count >= MAX_RECTS) break;
        if (seen.has(el) || el === (canvas as unknown as HTMLElement)) continue;
        seen.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.width < 24 || rect.height < 18) continue;
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        if (rect.right < 0 || rect.left > window.innerWidth) continue;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
        const rawRadius = style.borderTopLeftRadius || '999px';
        const parsed = rawRadius.includes('%')
          ? Math.min(rect.width, rect.height) / 2
          : parseFloat(rawRadius) || 999;
        rectData[count * 4] = rect.left * dpr;
        rectData[count * 4 + 1] = (window.innerHeight - rect.bottom) * dpr;
        rectData[count * 4 + 2] = rect.width * dpr;
        rectData[count * 4 + 3] = rect.height * dpr;
        radiusData[count] = Math.min(parsed, Math.min(rect.width, rect.height) / 2) * dpr;
        count += 1;
      }
      rectCount = count;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse = [e.clientX * dpr, canvas.height - e.clientY * dpr];
    };

    let scrollTicking = false;
    const onScrollOrResize = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        setCanvasSize();
        collectRects();
      });
    };

    const start = performance.now();
    const render = () => {
      if (disposed) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform3f(uniforms.resolution, canvas.width, canvas.height, 1.0);
      gl.uniform1f(uniforms.time, reducedMotion ? 0 : (performance.now() - start) / 1000);
      gl.uniform4f(uniforms.mouse, mouse[0], mouse[1], dpr, 0);
      gl.uniform1i(uniforms.count, rectCount);
      gl.uniform4fv(uniforms.rects, rectData);
      gl.uniform1fv(uniforms.radius, radiusData);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };

    setCanvasSize();
    collectRects();
    render();

    const interval = window.setInterval(collectRects, 300);
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearInterval(interval);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 10050,
      }}
    />
  );
};

export default LiquidGlassCanvas;
