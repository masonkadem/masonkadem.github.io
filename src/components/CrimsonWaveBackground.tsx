import { useEffect, useRef } from 'react';

export function CrimsonWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 1;
    let height = 1;
    let dpr = 1;

    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      vx: 0,
      vy: 0,
      active: 0,
      targetActive: 0,
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, canvas.offsetWidth);
      height = Math.max(1, canvas.offsetHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (pointer.x === 0 && pointer.y === 0) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.28;
        pointer.tx = pointer.x;
        pointer.ty = pointer.y;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      pointer.targetActive = inside ? 1 : 0;
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Number of fine laminar silk filaments forming the 3D ribbon sculpture
    const LINE_COUNT = 28;
    let frameId = 0;
    let startTime: number | null = null;

    const draw = (now: number) => {
      if (startTime === null) startTime = now;
      // Ultra-calm, unhurried architectural pace
      const t = prefersReducedMotion ? 1.8 : (now - startTime) * 0.00038;

      // Smooth, tactile spring-damped pointer tracking
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;
      pointer.vx = pointer.vx * 0.88 + (pointer.x - prevX) * 0.12;
      pointer.vy = pointer.vy * 0.88 + (pointer.y - prevY) * 0.12;
      pointer.active += (pointer.targetActive - pointer.active) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric teal-blue bloom that follows the cursor like brushed silk light
      if (pointer.active > 0.01) {
        const bloom = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          300
        );
        bloom.addColorStop(
          0,
          `rgba(14, 116, 144, ${(0.075 * pointer.active).toFixed(4)})`
        );
        bloom.addColorStop(
          0.45,
          `rgba(15, 118, 110, ${(0.028 * pointer.active).toFixed(4)})`
        );
        bloom.addColorStop(1, 'rgba(15, 118, 110, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, width, height);
      }

      // Compute ribbon geometry across fine horizontal samples for silk-smooth splines
      const stepX = Math.max(8, Math.round(width / 128));
      const cols = Math.ceil((width + 80) / stepX) + 1;
      const startX = -40;

      // Store first and last ribbon paths for a whisper-thin translucent 3D silk body fill
      const topRibbon: { x: number; y: number }[] = [];
      const bottomRibbon: { x: number; y: number }[] = [];

      // Cursor interaction field parameters
      const influenceRadius = Math.min(320, Math.max(220, width * 0.25));
      const invTwoSigma2 = 1 / (2 * (influenceRadius * 0.56) ** 2);

      // Precompute all ribbons so we can render the soft silk veil first, then crisp filaments on top
      const ribbons: {
        pts: { x: number; y: number; prox: number }[];
        normI: number;
        centerWeight: number;
      }[] = [];

      for (let i = 0; i < LINE_COUNT; i++) {
        const normI = i / (LINE_COUNT - 1); // 0..1
        const centered = (normI - 0.5) * 2; // -1..1
        const centerWeight = 1 - Math.abs(centered); // 1 at core filament, 0 at outer edges
        const pts: { x: number; y: number; prox: number }[] = [];

        // Gentle 3D ribbon twist phase across the bundle
        const phaseOffset = normI * 1.65;

        for (let c = 0; c < cols; c++) {
          const x = startX + c * stepX;
          const u = x / width; // 0..1 across viewport

          // Sweeping architectural S-curve spanning the upper hero & flanking margins
          const macroArch =
            Math.sin(u * Math.PI * 1.15 - 0.25 + t * 0.55) * (height * 0.085) +
            Math.cos(u * Math.PI * 2.1 - t * 0.4) * (height * 0.032);

          // 3D twisting ribbon thickness (pinches gracefully near the middle, fans wide at wings)
          const twist = Math.sin(u * Math.PI * 1.55 + t * 0.65 + phaseOffset);
          const wingFan = 0.52 + 0.68 * Math.pow(Math.abs(u - 0.5) * 2, 1.35);
          const ribbonSpread = height * 0.145 * wingFan;

          // Subtle secondary harmonic ripple (evokes laminar flow + neural wave phase)
          const microWave =
            Math.sin(u * Math.PI * 3.4 - t * 0.9 + normI * 2.4) * (height * 0.014);

          // Baseline vertical position anchored cleanly behind the compact hero header
          let y =
            height * 0.225 +
            macroArch +
            centered * ribbonSpread * (0.68 + 0.32 * twist) +
            microWave;

          // C-infinity smooth laminar potential-flow parting around the cursor (zero kinks or sign jumps)
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          const prox = Math.exp(-dist2 * invTwoSigma2) * pointer.active;

          if (prox > 0.001) {
            // Smooth laminar streamline deflection + subtle damped wake from cursor motion
            const smoothPart = (dy / Math.hypot(dx * 0.55, dy, 54)) * 34;
            const gentleWake = pointer.vy * 0.85;
            y += (smoothPart + gentleWake) * prox;
          }

          pts.push({ x, y, prox });
        }

        if (i === 0) {
          for (const p of pts) topRibbon.push({ x: p.x, y: p.y });
        } else if (i === LINE_COUNT - 1) {
          for (const p of pts) bottomRibbon.push({ x: p.x, y: p.y });
        }

        ribbons.push({ pts, normI, centerWeight });
      }

      // 1. Translucent teal-blue silk body veil between top & bottom envelope
      if (topRibbon.length > 1 && bottomRibbon.length > 1) {
        const veilGrad = ctx.createLinearGradient(0, height * 0.05, width, height * 0.52);
        veilGrad.addColorStop(0, 'rgba(13, 148, 136, 0.055)');
        veilGrad.addColorStop(0.5, 'rgba(14, 116, 144, 0.024)');
        veilGrad.addColorStop(1, 'rgba(2, 132, 199, 0.055)');

        ctx.beginPath();
        ctx.moveTo(topRibbon[0].x, topRibbon[0].y);
        for (let c = 1; c < topRibbon.length - 1; c++) {
          const xc = (topRibbon[c].x + topRibbon[c + 1].x) * 0.5;
          const yc = (topRibbon[c].y + topRibbon[c + 1].y) * 0.5;
          ctx.quadraticCurveTo(topRibbon[c].x, topRibbon[c].y, xc, yc);
        }
        for (let c = bottomRibbon.length - 1; c >= 1; c--) {
          const xc = (bottomRibbon[c].x + bottomRibbon[c - 1].x) * 0.5;
          const yc = (bottomRibbon[c].y + bottomRibbon[c - 1].y) * 0.5;
          ctx.quadraticCurveTo(bottomRibbon[c].x, bottomRibbon[c].y, xc, yc);
        }
        ctx.closePath();
        ctx.fillStyle = veilGrad;
        ctx.fill();
      }

      // 2. Crisp Retina laminar silk filaments in deep ocean teal -> sapphire blue
      for (const ribbon of ribbons) {
        const { pts, normI, centerWeight } = ribbon;

        // Compute peak cursor proximity along this filament for responsive luminance
        let maxProx = 0;
        for (let c = 0; c < pts.length; c++) {
          if (pts[c].prox > maxProx) maxProx = pts[c].prox;
        }

        // Cool teal-to-cerulean horizontal gradient along the silk bundle
        const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
        const edgeAlpha = 0.1 + centerWeight * 0.24 + maxProx * 0.14;
        const midAlpha = 0.055 + centerWeight * 0.14 + maxProx * 0.16;

        // Smooth transition across filaments: deep teal (15,118,110) -> ocean blue (3,105,161)
        const r = Math.round(15 - normI * 12);
        const g = Math.round(118 - normI * 13);
        const b = Math.round(110 + normI * 56);

        strokeGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(edgeAlpha * 0.35).toFixed(4)})`);
        strokeGrad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, ${edgeAlpha.toFixed(4)})`);
        strokeGrad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${midAlpha.toFixed(4)})`);
        strokeGrad.addColorStop(0.82, `rgba(${r}, ${g}, ${b}, ${edgeAlpha.toFixed(4)})`);
        strokeGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${(edgeAlpha * 0.35).toFixed(4)})`);

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let c = 1; c < pts.length - 1; c++) {
          const xc = (pts[c].x + pts[c + 1].x) * 0.5;
          const yc = (pts[c].y + pts[c + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[c].x, pts[c].y, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);

        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = 0.65 + centerWeight * 0.7 + maxProx * 0.35;
        ctx.stroke();

        // Continuous radial teal-cerulean optical sheen along the exact same spline (zero hard cutoffs)
        if (maxProx > 0.04 && pointer.active > 0.01) {
          const sheenGrad = ctx.createRadialGradient(
            pointer.x,
            pointer.y,
            0,
            pointer.x,
            pointer.y,
            influenceRadius * 0.9
          );
          const peakAlpha = pointer.active * (0.16 + centerWeight * 0.26);
          sheenGrad.addColorStop(0, `rgba(2, 132, 199, ${peakAlpha.toFixed(4)})`);
          sheenGrad.addColorStop(0.5, `rgba(13, 148, 136, ${(peakAlpha * 0.45).toFixed(4)})`);
          sheenGrad.addColorStop(1, 'rgba(13, 148, 136, 0)');

          ctx.strokeStyle = sheenGrad;
          ctx.lineWidth = 0.9 + centerWeight * 0.75;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Soft white veil protecting lower bio readability while keeping the top silk crisp */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-white via-white/88 to-transparent" />
    </div>
  );
}
