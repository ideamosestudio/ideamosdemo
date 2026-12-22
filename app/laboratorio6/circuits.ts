import { clamp, type Point, type Variant } from "./scenes";

const interpolate = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

function bezier(a: Point, b: Point, c: Point, d: Point, t: number) {
  const e = interpolate(a, b, t), f = interpolate(b, c, t), g = interpolate(c, d, t);
  return interpolate(interpolate(e, f, t), interpolate(f, g, t), t);
}

export function tracePoints(variant: Variant, start: Point, end: Point, row: number, width: number, time: number): Point[] {
  const dx = end.x - start.x, dy = end.y - start.y;
  if (Math.hypot(dx, dy) < 6) return [start, end];
  const side = Math.sign(dx) || 1;
  const center = start.x + dx * .49;
  const step = Math.min(Math.abs(dx) * .22, Math.abs(dy) * .62);
  if (variant.trace === "chamfer") return [start, { x: start.x + dx * .25, y: start.y }, { x: center, y: start.y }, { x: center + step * side, y: end.y }, end];
  if (variant.trace === "step") {
    const bend = start.x + dx * (.36 + row * .075);
    return [start, { x: bend, y: start.y }, { x: bend, y: end.y }, end];
  }
  if (variant.trace === "straight") return [start, end];
  if (variant.trace === "wave" || variant.trace === "spiral") {
    return Array.from({ length: 40 }, (_, i) => {
      const t = i / 39;
      const point = interpolate(start, end, t);
      const envelope = Math.sin(Math.PI * t);
      const amplitude = Math.min(width * .027, Math.abs(dy) * .22 + 8);
      point.y += envelope * amplitude * Math.sin(t * Math.PI * (variant.trace === "wave" ? 2.5 : 1.65) + row * .62 - time * .85);
      return point;
    });
  }
  const c1 = { x: start.x + dx * .54, y: start.y + dy * .06 };
  const c2 = { x: end.x - dx * .27, y: end.y - dy * .10 };
  return Array.from({ length: 30 }, (_, i) => bezier(start, c1, c2, end, i / 29));
}

function lengths(points: Point[]) {
  const cumulative = [0];
  for (let i = 1; i < points.length; i++) {
    cumulative.push(cumulative[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  return cumulative;
}

function at(points: Point[], cumulative: number[], distance: number): Point {
  const total = cumulative[cumulative.length - 1];
  const value = clamp(distance, 0, total);
  for (let i = 1; i < cumulative.length; i++) {
    if (value <= cumulative[i]) return interpolate(points[i - 1], points[i], (value - cumulative[i - 1]) / (cumulative[i] - cumulative[i - 1] || 1));
  }
  return points[points.length - 1];
}

function path(context: CanvasRenderingContext2D, points: Point[]) {
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
}

function drawQuietPulse(context: CanvasRenderingContext2D, points: Point[], cumulative: number[], progress: number, time: number, index: number, color: string, highlighted: boolean) {
  // One alternating photon stream per connection, with a quiet interval
  // before the next trip. The stagger keeps the entire field from flashing.
  const cycle = time * (.095 + index % 3 * .008) + index * .237;
  const trip = Math.floor(cycle);
  const phase = cycle - trip;
  if (phase < .12 || phase > .82) return;
  const t = (phase - .12) / .70;
  const direction = (index + trip) % 2 === 0 ? 1 : -1;
  const total = cumulative[cumulative.length - 1];
  const front = total * (direction === 1 ? t : 1 - t);
  const tail = clamp(front - direction * Math.min(total * .18, 34), 0, total);
  const head = at(points, cumulative, front), tailPoint = at(points, cumulative, tail);
  const gradient = context.createLinearGradient(tailPoint.x, tailPoint.y, head.x, head.y);
  gradient.addColorStop(0, color + "00");
  gradient.addColorStop(.65, color + "60");
  gradient.addColorStop(1, color + "b0");
  const lower = Math.min(front, tail), upper = Math.max(front, tail);
  const corners = points.filter((_, i) => cumulative[i] > lower && cumulative[i] < upper);
  const pulse = [tailPoint, ...(direction === 1 ? corners : corners.reverse()), head];
  const strength = progress * Math.min(1, t * 7, (1 - t) * 7) * (highlighted ? .85 : .64);
  context.globalAlpha = strength;
  context.strokeStyle = gradient;
  context.lineWidth = 1.5;
  path(context, pulse);
  context.stroke();
  context.beginPath();
  context.arc(head.x, head.y, 1.35, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
}

export function drawCircuit(context: CanvasRenderingContext2D, points: Point[], progress: number, elapsed: number, index: number, color: string, light: boolean, highlighted: boolean, stopped: boolean, angular: boolean, quiet = false) {
  if (progress < .025) return;
  const cumulative = lengths(points);
  const total = cumulative[cumulative.length - 1];
  if (total < 9) return;
  const opacity = Math.min(progress * 1.4, 1);
  context.lineCap = "round";
  context.lineJoin = "round";
  path(context, points);
  context.globalAlpha = opacity;
  if (quiet) {
    context.strokeStyle = highlighted ? "rgba(232,139,81,.37)" : "rgba(215,133,76,.24)";
    context.lineWidth = .95;
    context.stroke();
    if (!stopped) drawQuietPulse(context, points, cumulative, opacity, elapsed, index, color, highlighted);
    context.globalAlpha = 1;
    return;
  }
  context.strokeStyle = light ? "rgba(137,105,83,.15)" : "rgba(255,255,255,.075)";
  context.lineWidth = 4;
  context.stroke();
  context.strokeStyle = light ? "rgba(177,88,25,.47)" : "rgba(255,145,64,.29)";
  context.lineWidth = highlighted ? 2 : 1.15;
  context.stroke();
  if (angular) {
    for (const point of points.slice(1, -1)) {
      context.beginPath(); context.arc(point.x, point.y, 2.65, 0, Math.PI * 2);
      context.fillStyle = light ? "#f5e7d8" : "#20180f"; context.fill();
      context.lineWidth = .85; context.strokeStyle = light ? "#b77b53" : "#86512b"; context.stroke();
    }
  }
  if (!stopped) {
    const cycle = elapsed * (.29 + index % 3 * .035) + index * .173;
    for (const direction of [1, -1]) {
      const fraction = (cycle + (direction > 0 ? 0 : .48)) % 1;
      const front = (direction > 0 ? fraction : 1 - fraction) * total;
      const trail = Math.min(total * .31, highlighted ? 76 : 51);
      const tail = clamp(front - direction * trail, 0, total);
      const head = at(points, cumulative, front), tailPoint = at(points, cumulative, tail);
      const gradient = context.createLinearGradient(tailPoint.x, tailPoint.y, head.x, head.y);
      gradient.addColorStop(0, color + "00");
      gradient.addColorStop(.6, color + "92");
      gradient.addColorStop(1, color);
      const pulse = [tailPoint];
      const lower = Math.min(front, tail), upper = Math.max(front, tail);
      const corners = points.filter((_, i) => cumulative[i] > lower && cumulative[i] < upper);
      pulse.push(...(direction === 1 ? corners : corners.reverse()), head);
      path(context, pulse);
      context.globalAlpha = opacity * .23;
      context.strokeStyle = gradient; context.lineWidth = highlighted ? 8 : 6; context.stroke();
      context.globalAlpha = opacity; context.lineWidth = highlighted ? 2.8 : 1.9; context.stroke();
      const radius = highlighted ? 10 : 8;
      const glow = context.createRadialGradient(head.x, head.y, 0, head.x, head.y, radius);
      glow.addColorStop(0, color + "d0"); glow.addColorStop(1, color + "00");
      context.fillStyle = glow;
      context.beginPath(); context.arc(head.x, head.y, radius, 0, Math.PI * 2); context.fill();
      context.beginPath(); context.arc(head.x, head.y, highlighted ? 3.1 : 2.2, 0, Math.PI * 2);
      context.fillStyle = light ? color : "#fff7e4"; context.fill();
    }
  }
  context.shadowBlur = 0;
  context.globalAlpha = 1;
}
