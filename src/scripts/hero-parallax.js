const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
uniform sampler2D u_image;
uniform sampler2D u_depth;
uniform vec2 u_look;
uniform float u_strength;
uniform float u_zoom;
varying vec2 v_uv;

vec2 keepInside(vec2 uv) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float limit = 0.492;
  if (r > limit) return 0.5 + p * (limit / r);
  return uv;
}

void main() {
  vec2 p = v_uv - 0.5;
  if (dot(p, p) > 0.25) discard;

  vec2 uv = (v_uv - 0.5) / u_zoom + 0.5;
  float depth = texture2D(u_depth, uv).r;
  vec2 shift = u_look * (depth - 0.40) * u_strength;
  depth = texture2D(u_depth, keepInside(uv - shift)).r;
  shift = u_look * (depth - 0.40) * u_strength;
  gl_FragColor = texture2D(u_image, keepInside(uv - shift));
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function fillCorners(image) {
  const size = image.naturalWidth || image.width;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size);
  const data = pixels.data;
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const radius = size / 2 - 1.5;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius) continue;
      const scale = radius / dist;
      const sx = Math.round(cx + dx * scale);
      const sy = Math.round(cy + dy * scale);
      const from = (sy * size + sx) * 4;
      const to = (y * size + x) * 4;
      data[to] = data[from];
      data[to + 1] = data[from + 1];
      data[to + 2] = data[from + 2];
      data[to + 3] = 255;
    }
  }

  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

function upload(gl, unit, source) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  return texture;
}

export function initHeroParallax(root) {
  if (!root || root.dataset.parallaxReady === '1') return;

  const img = root.querySelector('img');
  const canvas = root.querySelector('canvas');
  const depthSrc = root.dataset.depth;
  if (!img || !canvas || !depthSrc) return;

  const finePointer = window.matchMedia('(pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reduceMotion.matches) return;

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
  });
  if (!gl) return;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERT);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vertex || !fragment) return;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  root.dataset.parallaxReady = '1';

  const start = async () => {
    try {
      if (!img.complete) {
        await new Promise((resolve, reject) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', reject, { once: true });
        });
      }

      const depthImage = await loadImage(depthSrc);
      const photo = fillCorners(img);

      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const pos = gl.getAttribLocation(program, 'a_pos');
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

      upload(gl, 0, photo);
      upload(gl, 1, depthImage);
      gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0);
      gl.uniform1i(gl.getUniformLocation(program, 'u_depth'), 1);
      gl.uniform1f(gl.getUniformLocation(program, 'u_strength'), 0.032);
      gl.uniform1f(gl.getUniformLocation(program, 'u_zoom'), 1.02);
      const lookLoc = gl.getUniformLocation(program, 'u_look');

      let targetX = 0;
      let targetY = 0;
      let lookX = 0;
      let lookY = 0;
      let frame = 0;
      let visible = true;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(1, Math.round(root.clientWidth * dpr));
        const height = Math.max(1, Math.round(root.clientHeight * dpr));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const draw = () => {
        gl.uniform2f(lookLoc, lookX, lookY);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      const tick = () => {
        frame = 0;
        lookX += (targetX - lookX) * 0.12;
        lookY += (targetY - lookY) * 0.12;
        draw();
        if (Math.abs(targetX - lookX) > 0.001 || Math.abs(targetY - lookY) > 0.001) {
          frame = requestAnimationFrame(tick);
        }
      };

      const schedule = () => {
        if (!frame && visible) frame = requestAnimationFrame(tick);
      };

      const onPointer = (event) => {
        if (!finePointer.matches || reduceMotion.matches) return;
        const rect = root.getBoundingClientRect();
        const nx = (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.42);
        const ny = (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.42);
        targetX = Math.max(-1, Math.min(1, nx));
        // Screen Y grows downward; the shader's Y grows upward.
        targetY = Math.max(-1, Math.min(1, -ny));
        schedule();
      };

      const rest = () => {
        targetX = 0;
        targetY = 0;
        schedule();
      };

      const onMedia = () => {
        if (!finePointer.matches || reduceMotion.matches) {
          root.classList.remove('is-live');
          rest();
        }
      };

      resize();
      draw();
      root.classList.add('is-live');
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', img.alt);
      img.setAttribute('aria-hidden', 'true');

      window.addEventListener('pointermove', onPointer, { passive: true });
      document.documentElement.addEventListener('mouseleave', rest);
      window.addEventListener('blur', rest);
      window.addEventListener('resize', () => {
        resize();
        draw();
      });
      finePointer.addEventListener('change', onMedia);
      reduceMotion.addEventListener('change', onMedia);

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) schedule();
        });
        observer.observe(root);
      }
    } catch {
      root.classList.remove('is-live');
      root.dataset.parallaxReady = '0';
    }
  };

  start();
}
