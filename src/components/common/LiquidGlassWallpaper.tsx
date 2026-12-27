import React, { useEffect, useRef } from 'react';

/**
 * LiquidGlassWallpaper
 *
 * Proto san's exact liquid-glass code, used as given: the same fragment
 * shader, the same WebGL setup, the same mouse-following capsule with
 * Drift On. The only adaptation is React mounting (cleanup on unmount)
 * and listening for pointer movement on the window so buttons above the
 * canvas stay clickable while the capsule still follows the pointer.
 *
 * The canvas is the live wallpaper layer behind the app: it draws the
 * wallpaper image and the liquid-glass capsule refracting it.
 */

const FRAG_SHADER = `precision highp float;
uniform vec3 iResolution;
uniform float iTime;
uniform vec4 iMouse;        /* xy = pointer, z = devicePixelRatio */
uniform vec2 iImageSize;
uniform sampler2D iChannel0;

/* Marked effect: Width 240, Height 140, Radius 999, Strength 1.00,
   Fringe 0.03, Blur 0.6, Saturate 1.15, Drift On. No thick capsule border. */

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

/* cover-fit the background image, like CSS background-size: cover */
vec2 coverUv(vec2 uv) {
  float canvasAspect = iResolution.x / iResolution.y;
  float imageAspect = iImageSize.x / iImageSize.y;
  vec2 s = vec2(1.0);
  if (canvasAspect > imageAspect) s.y = imageAspect / canvasAspect;
  else s.x = canvasAspect / imageAspect;
  return (uv - 0.5) * s + 0.5;
}

vec3 sampleBlur(vec2 uv) {
  vec2 px = vec2(0.6) / iResolution.xy; /* Blur 0.6 */
  vec3 c = texture2D(iChannel0, coverUv(uv)).rgb * 0.4;
  c += texture2D(iChannel0, coverUv(uv + vec2( px.x, 0.0))).rgb * 0.15;
  c += texture2D(iChannel0, coverUv(uv + vec2(-px.x, 0.0))).rgb * 0.15;
  c += texture2D(iChannel0, coverUv(uv + vec2(0.0,  px.y))).rgb * 0.15;
  c += texture2D(iChannel0, coverUv(uv + vec2(0.0, -px.y))).rgb * 0.15;
  return c;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / iResolution.xy;
  vec3 bg = texture2D(iChannel0, coverUv(uv)).rgb;

  float dpr = max(iMouse.z, 1.0);
  vec2 center = iMouse.xy;
  if (center.x < 1.0 && center.y < 1.0) center = iResolution.xy * 0.5;
  center += vec2(sin(iTime * 0.45), cos(iTime * 0.36)) * 7.0 * dpr; /* Drift On */

  vec2 halfSize = vec2(80.0, 48.0) * dpr; /* 160 x 96, mouse-interactive size */
  float radius = 48.0 * dpr;                /* Radius 999 = full capsule */
  vec2 p = frag - center;
  float d = sdRoundBox(p, halfSize, radius);
  float mask = smoothstep(1.5, -1.5, d);

  /* soft shadow under the capsule */
  float shadowD = sdRoundBox(p - vec2(0.0, -14.0 * dpr), halfSize, radius);
  float shadow = smoothstep(24.0 * dpr, -4.0 * dpr, shadowD) * 0.26 * (1.0 - mask);
  vec3 col = bg * (1.0 - shadow);

  if (mask > 0.001) {
    vec2 n = sdfNormal(p, halfSize, radius);
    float depth = max(-d, 0.0);
    float edge = 1.0 - smoothstep(0.0, 46.0 * dpr, depth);
    edge = pow(edge, 1.6); /* strongest at the very edge, zero in the centre */

    float drift = 1.0 + 0.05 * sin(iTime * 0.8);
    vec2 disp = (n * edge * 40.0 * dpr * drift) / iResolution.xy; /* Strength 1.00 */

    vec2 centerUv = center / iResolution.xy;
    vec2 baseUv = centerUv + (uv - centerUv) * 0.90; /* gentle magnification, clear centre */

    /* Fringe 0.03: each colour bends by a slightly different amount */
    vec3 glass;
    glass.r = sampleBlur(baseUv - disp * 1.03).r;
    glass.g = sampleBlur(baseUv - disp * 1.00).g;
    glass.b = sampleBlur(baseUv - disp * 0.97).b;

    float lum = dot(glass, vec3(0.299, 0.587, 0.114));
    glass = mix(vec3(lum), glass, 1.15); /* Saturate 1.15 */
    glass += edge * 0.04;                 /* light pooling at the rim */

    col = mix(col, glass, mask);

    /* hairline rim only, no thick border */
    float rim = smoothstep(1.2 * dpr, 0.0, abs(d));
    col += rim * vec3(1.0) * 0.16;
  }

  gl_FragColor = vec4(col, 1.0);
}`;

export const LiquidGlassWallpaper: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setCanvasSize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    setCanvasSize();

    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = FRAG_SHADER;

    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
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
      imageSize: gl.getUniformLocation(program, 'iImageSize'),
      texture: gl.getUniformLocation(program, 'iChannel0'),
    };

    let mouse = [0, 0];
    const setMouse = (e: PointerEvent) => {
      mouse = [e.clientX * dpr, canvas.height - e.clientY * dpr];
    };
    window.addEventListener('pointermove', setMouse);
    window.addEventListener('pointerdown', setMouse);

    const texture = gl.createTexture();
    let ready = false;
    const setupTexture = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
    };

    if (img.complete && img.naturalWidth) setupTexture();
    else img.onload = setupTexture;

    const startTime = performance.now();
    let raf = 0;
    let disposed = false;
    const render = () => {
      if (disposed) return;
      const currentTime = (performance.now() - startTime) / 1000;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform3f(uniforms.resolution, canvas.width, canvas.height, 1.0);
      gl.uniform1f(uniforms.time, currentTime);
      gl.uniform4f(uniforms.mouse, mouse[0], mouse[1], dpr, 0);
      gl.uniform2f(uniforms.imageSize, img.naturalWidth || 1, img.naturalHeight || 1);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uniforms.texture, 0);

      if (ready) gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };

    window.addEventListener('resize', setCanvasSize);
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('pointermove', setMouse);
      window.removeEventListener('pointerdown', setMouse);
    };
  }, []);

  return (
    <>
      <canvas
        id="canvas"
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          display: 'block',
          width: '100%',
          height: '100%',
          touchAction: 'none',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <img
        id="sourceImage"
        ref={imgRef}
        src="./wallpaper.svg"
        alt=""
        aria-hidden="true"
        style={{ display: 'none' }}
      />
    </>
  );
};

export default LiquidGlassWallpaper;
