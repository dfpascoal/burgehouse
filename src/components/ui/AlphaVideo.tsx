"use client";

import { useEffect, useImperativeHandle, useRef, useSyncExternalStore, type Ref } from "react";
import clsx from "clsx";

/**
 * Player de vídeo com transparência para TODOS os navegadores.
 *
 * O arquivo é um MP4 comum com a imagem na metade de cima e a máscara (alpha) na
 * metade de baixo. Um shader WebGL junta as duas metades e desenha num <canvas>
 * transparente. Sem WebGL, ou com "reduzir movimento", mostra o último quadro (poster).
 *
 * Dois modos:
 *  - autoPlay: toca quando aparece na tela; mudar `playToken` toca de novo do início.
 *  - controlado: o pai chama `ref.seek(0…1)` (ex: ligado ao scroll) e o vídeo mostra
 *    aquele quadro. Os vídeos são codificados com todos os quadros completos
 *    (keyframe a cada quadro), então pular para qualquer ponto é instantâneo.
 */

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); // v.y = 0 no topo
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
varying vec2 v;
uniform sampler2D t;
void main() {
  vec3 color = texture2D(t, vec2(v.x, v.y * 0.5)).rgb;
  float a = texture2D(t, vec2(v.x, 0.5 + v.y * 0.5)).r;
  a = smoothstep(0.03, 0.97, a);          // limpa o ruído da compressão no alpha
  gl_FragColor = vec4(color * a, a);      // saída pré-multiplicada
}`;

type Mode = "video" | "static";

let webglSupport: boolean | null = null;
function detectMode(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (webglSupport === null) {
    try {
      webglSupport = !!document.createElement("canvas").getContext("webgl");
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport ? "video" : "static";
}
const noopSubscribe = () => () => {};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export interface AlphaVideoHandle {
  /** Pausa e mostra o quadro na posição indicada (0 = início, 1 = fim). */
  seek: (fraction: number) => void;
  /** Posição atual (0 a 1). */
  fraction: () => number;
}

interface AlphaVideoProps {
  src: string;
  /** Último quadro, transparente (fallback e modo sem movimento). */
  poster: string;
  label: string;
  className?: string;
  /** Tocar sozinho quando aparecer na tela. Desligue para controlar via `ref.seek`. */
  autoPlay?: boolean;
  /** Mude o valor para tocar de novo desde o início (modo autoPlay). */
  playToken?: number;
  onEnded?: () => void;
  ref?: Ref<AlphaVideoHandle>;
}

export function AlphaVideo({
  src,
  poster,
  label,
  className,
  autoPlay = true,
  playToken = 0,
  onEnded,
  ref,
}: AlphaVideoProps) {
  const mode = useSyncExternalStore(noopSubscribe, detectMode, () => null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Posição pedida enquanto o vídeo ainda carrega ou está no meio de outro seek. */
  const pendingRef = useRef<number | null>(null);
  const onEndedRef = useRef(onEnded);
  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useImperativeHandle(
    ref,
    () => {
      const seek = (fraction: number) => {
        const video = videoRef.current;
        const f = Math.min(1, Math.max(0, fraction));
        if (!video || !video.duration || video.seeking) {
          pendingRef.current = f;
          return;
        }
        if (!video.paused) video.pause();
        pendingRef.current = null;
        // Para um pouco antes do fim: o último quadro "exato" às vezes não decodifica.
        const t = f * Math.max(0, video.duration - 0.05);
        if (Math.abs(video.currentTime - t) > 0.002) video.currentTime = t;
      };
      return {
        seek,
        fraction: () => {
          const video = videoRef.current;
          return video && video.duration ? video.currentTime / video.duration : 1;
        },
      };
    },
    [],
  );

  // WebGL: desenha cada quadro do vídeo no canvas.
  useEffect(() => {
    if (mode !== "video") return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const draw = () => {
      if (video.readyState < 2) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const applyPending = () => {
      const f = pendingRef.current;
      if (f === null || !video.duration || video.seeking) return;
      pendingRef.current = null;
      if (!video.paused) video.pause();
      video.currentTime = f * Math.max(0, video.duration - 0.05);
    };

    const onMetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight / 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      applyPending();
    };
    const onSeeked = () => {
      draw();
      applyPending(); // se o scroll pediu outra posição durante o seek, vai direto para ela
    };

    // Durante a reprodução: um desenho por quadro do vídeo (ou por frame da tela).
    let rafId = 0;
    let vfcId = 0;
    const hasVfc = "requestVideoFrameCallback" in video;
    const onFrame = () => {
      draw();
      vfcId = video.requestVideoFrameCallback(onFrame);
    };
    const rafLoop = () => {
      draw();
      if (!video.paused && !video.ended) rafId = requestAnimationFrame(rafLoop);
    };
    const onPlay = () => {
      if (!hasVfc) rafId = requestAnimationFrame(rafLoop);
    };
    if (hasVfc) vfcId = video.requestVideoFrameCallback(onFrame);

    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("loadeddata", draw);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("play", onPlay);
    if (video.readyState >= 1) onMetadata();

    return () => {
      cancelAnimationFrame(rafId);
      if (hasVfc) video.cancelVideoFrameCallback(vfcId);
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("loadeddata", draw);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("play", onPlay);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [mode, src]);

  // Modo autoPlay: toca (do início) quando estiver visível; repete a cada novo playToken.
  useEffect(() => {
    if (mode !== "video" || !autoPlay) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        pendingRef.current = null;
        video.currentTime = 0;
        video.play().catch(() => {});
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [mode, src, playToken, autoPlay]);

  return (
    <div className={clsx("relative", className)}>
      {/* Sem JavaScript: mostra o hambúrguer montado */}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element -- fallback sem JS */}
        <img src={poster} alt={label} className="size-full object-contain" />
      </noscript>
      {mode === "static" && (
        // eslint-disable-next-line @next/next/no-img-element -- quadro final transparente, já otimizado
        <img src={poster} alt={label} className="size-full object-contain" />
      )}
      {mode === "video" && (
        <>
          <canvas ref={canvasRef} role="img" aria-label={label} className="block size-full" />
          <video
            ref={videoRef}
            src={src}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onEnded={() => onEndedRef.current?.()}
            className="pointer-events-none absolute top-0 left-0 size-px opacity-0"
          />
        </>
      )}
    </div>
  );
}
