/* React Bits SpecularButton, by David Haz. Adapted from the supplied source
   so the preview can share one graphics context across native CTA elements. */
const vertexSource = `#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`;

const fragmentSource = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec2 uEntry;
uniform float uIntensity;
uniform vec2 uWindow;
uniform float uWarmRim;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

float lobe(float position, float center) {
  float gap = abs(fract(position - center + 0.5) - 0.5);
  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float position = loopPosition(p, uHalf, uRadius);
  float key = lobe(position, uSpot);
  float back = lobe(position, uSpot + 0.5);
  float streak = key + back * 0.45;
  float width = max(1.5 * uPx * mix(1.0, max(key, back), 0.6), 0.35);
  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
  float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));
  float light = clamp((band * streak + glow * 1.4) * uIntensity, 0.0, 1.0);
  vec3 rimColor = mix(vec3(0.32157), vec3(0.72, 0.31, 0.12), uWarmRim);
  vec3 copperHighlight = mix(vec3(1.0, 0.48, 0.18), vec3(1.0, 0.88, 0.74), smoothstep(0.18, 0.85, light));
  vec3 shineColor = mix(vec3(1.0), copperHighlight, uWarmRim);
  vec4 base = vec4(rimColor, 1.0) * hair * 0.6;
  outColor = vec4(shineColor, 1.0) * light + base * (1.0 - light);
}`;

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const wrap = (value: number) => value - Math.floor(value);
export const cornerRadius = (width: number, height: number) => Math.min(40, width / 2, height / 2);

export function loopPosition(x: number, y: number, halfX: number, halfY: number, radius: number) {
  const innerX = halfX - radius, innerY = halfY - radius;
  const arc = Math.PI / 2 * radius;
  const quarter = innerX + innerY + arc;
  const ax = Math.abs(x), ay = Math.abs(y), qx = ax - innerX, qy = ay - innerY;
  let distance;
  if (qx > 0 && qy > 0) distance = innerY + Math.atan2(qy, qx) * radius;
  else if (qx > qy) distance = Math.min(ay, innerY);
  else distance = innerY + arc + innerX - Math.min(ax, innerX);
  if (x < 0) distance = y >= 0 ? 2 * quarter - distance : 2 * quarter + distance;
  else if (y < 0) distance = 4 * quarter - distance;
  return wrap(distance / Math.max(4 * quarter, .0001));
}

function rimPoint(position: number, halfX: number, halfY: number, radius: number) {
  const innerX = halfX - radius, innerY = halfY - radius;
  const arc = Math.PI / 2 * radius, quarter = innerX + innerY + arc;
  let distance = wrap(position) * 4 * quarter, signX = 1, signY = 1;
  if (distance > 3 * quarter) { distance = 4 * quarter - distance; signY = -1; }
  else if (distance > 2 * quarter) { distance -= 2 * quarter; signX = -1; signY = -1; }
  else if (distance > quarter) { distance = 2 * quarter - distance; signX = -1; }
  let x = innerX - (distance - innerY - arc), y = halfY;
  if (distance <= innerY) { x = halfX; y = distance; }
  else if (distance <= innerY + arc) {
    const angle = (distance - innerY) / Math.max(radius, .0001);
    x = innerX + Math.cos(angle) * radius;
    y = innerY + Math.sin(angle) * radius;
  }
  return [x * signX, y * signY] as const;
}

export function restSpot(width: number, height: number) {
  const radius = cornerRadius(width, height);
  const inset = radius * (1 - Math.SQRT1_2);
  return loopPosition(inset - width / 2, height / 2 - inset, width / 2, height / 2, radius);
}

export function createSpecularRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  if (!gl) return null;

  function compile(type: number, source: string) {
    const shader = gl!.createShader(type);
    if (!shader) return null;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) return shader;
    gl!.deleteShader(shader);
    return null;
  }

  const vertex = compile(gl.VERTEX_SHADER, vertexSource), fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const buffer = gl.createBuffer(), vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const uniforms = Object.fromEntries(["uCenter", "uHalf", "uRadius", "uPx", "uSpot", "uEntry", "uIntensity", "uWindow", "uWarmRim"].map(name => [name, gl.getUniformLocation(program, name)]));

  function draw(context: CanvasRenderingContext2D, width: number, height: number, spot: number, level: number, press: number, warmRim: boolean) {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const pixelWidth = Math.round((width + 48) * ratio), pixelHeight = Math.round((height + 48) * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
    const output = context.canvas;
    if (output.width !== pixelWidth || output.height !== pixelHeight) { output.width = pixelWidth; output.height = pixelHeight; }
    const radius = cornerRadius(width, height);
    const [x, y] = rimPoint(spot, width / 2, height / 2, radius);
    const pull = 1 - Math.min(.35 * height / 2, Math.hypot(x, y)) / Math.max(Math.hypot(x, y), .0001);
    gl!.viewport(0, 0, pixelWidth, pixelHeight);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.useProgram(program);
    gl!.uniform2f(uniforms.uCenter, pixelWidth / 2, pixelHeight / 2);
    gl!.uniform2f(uniforms.uHalf, width / 2 * ratio, height / 2 * ratio);
    gl!.uniform1f(uniforms.uRadius, radius * ratio);
    gl!.uniform1f(uniforms.uPx, ratio);
    gl!.uniform1f(uniforms.uSpot, spot);
    gl!.uniform2f(uniforms.uEntry, x * pull * ratio, y * pull * ratio);
    gl!.uniform1f(uniforms.uIntensity, level + press * .8);
    gl!.uniform2f(uniforms.uWindow, 14 / 360 + press * .06, 40 / 360 + .0001);
    gl!.uniform1f(uniforms.uWarmRim, warmRim ? 1 : 0);
    gl!.bindVertexArray(vao);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    context.clearRect(0, 0, pixelWidth, pixelHeight);
    context.drawImage(canvas, 0, 0);
  }

  return { draw, dispose: () => { gl.deleteVertexArray(vao); gl.deleteBuffer(buffer); gl.deleteProgram(program); gl.getExtension("WEBGL_lose_context")?.loseContext(); } };
}
