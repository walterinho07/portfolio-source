import { jsxs, jsx } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { RefreshCw, Rotate3d, Sparkles, Box, Eye } from "lucide-react";
function Interactive3DHeroCore() {
  const mountRef = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("metal");
  const [shape, setShape] = useState("knot");
  const [isInteracting, setIsInteracting] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const stateRef = useRef({
    mode: "metal",
    shape: "knot",
    isDragging: false,
    prevMousePos: { x: 0, y: 0 },
    targetRotation: { x: 0.2, y: 0.4 },
    currentRotation: { x: 0.2, y: 0.4 }
  });
  useEffect(() => {
    stateRef.current.mode = mode;
    stateRef.current.shape = shape;
  }, [mode, shape]);
  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current || !mountRef.current) {
      return;
    }
    const mount = mountRef.current;
    const canvas = canvasRef.current;
    let animId;
    let isTabVisible = !document.hidden;
    let isInViewport = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const width = mount.clientWidth || 360;
    const height = mount.clientHeight || 360;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      setWebglError(true);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    const knotGeo = new THREE.TorusKnotGeometry(1.4, 0.45, 120, 24, 2, 3);
    const sphereGeo = new THREE.IcosahedronGeometry(1.65, 8);
    const torusGeo = new THREE.TorusGeometry(1.6, 0.5, 32, 100);
    const metalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(15000807),
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      reflectivity: 0.95,
      wireframe: false
    });
    const emeraldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(2278750),
      metalness: 0.85,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      emissive: new THREE.Color(339478),
      emissiveIntensity: 0.25,
      wireframe: false
    });
    const wireMat = new THREE.MeshStandardMaterial({
      color: 3718648,
      wireframe: true,
      emissive: 165063,
      emissiveIntensity: 0.5
    });
    const mainMesh = new THREE.Mesh(knotGeo, metalMat);
    scene.add(mainMesh);
    const ring1Geo = new THREE.TorusGeometry(2.4, 0.025, 16, 90);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 3718648,
      emissive: 165063,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);
    const ring2Geo = new THREE.TorusGeometry(2.8, 0.02, 16, 90);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 15000807,
      emissive: 7434618,
      emissiveIntensity: 0.2,
      metalness: 0.9,
      roughness: 0.25
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);
    const beaconGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const beaconMat1 = new THREE.MeshBasicMaterial({ color: 3718648 });
    const beacon1 = new THREE.Mesh(beaconGeo, beaconMat1);
    scene.add(beacon1);
    const beaconMat2 = new THREE.MeshBasicMaterial({ color: 2278750 });
    const beacon2 = new THREE.Mesh(beaconGeo, beaconMat2);
    scene.add(beacon2);
    const ambientLight = new THREE.AmbientLight(1579037, 1.5);
    scene.add(ambientLight);
    const light1 = new THREE.PointLight(3718648, 4.2, 20);
    light1.position.set(4, 4, 5);
    scene.add(light1);
    const light2 = new THREE.PointLight(15000807, 3.6, 20);
    light2.position.set(-4, -4, 4);
    scene.add(light2);
    const light3 = new THREE.PointLight(2278750, 2.5, 18);
    light3.position.set(0, 5, -3);
    scene.add(light3);
    const dirLight = new THREE.DirectionalLight(16777215, 1.2);
    dirLight.position.set(2, 6, 6);
    scene.add(dirLight);
    const onPointerDown = (e) => {
      stateRef.current.isDragging = true;
      setIsInteracting(true);
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      stateRef.current.prevMousePos = { x: clientX, y: clientY };
    };
    const onPointerMove = (e) => {
      if (!stateRef.current.isDragging) return;
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - stateRef.current.prevMousePos.x;
      const deltaY = clientY - stateRef.current.prevMousePos.y;
      stateRef.current.targetRotation.y += deltaX * 8e-3;
      stateRef.current.targetRotation.x += deltaY * 8e-3;
      stateRef.current.prevMousePos = { x: clientX, y: clientY };
    };
    const onPointerUp = () => {
      stateRef.current.isDragging = false;
      setTimeout(() => setIsInteracting(false), 800);
    };
    const mountEl = mount;
    mountEl.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);
    mountEl.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);
    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const w = mount.clientWidth || 360;
      const h = mount.clientHeight || 360;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);
    window.addEventListener("resize", handleResize);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(mount);
    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isTabVisible || !isInViewport) return;
      const time = clock.getElapsedTime();
      const state = stateRef.current;
      if (state.shape === "knot" && mainMesh.geometry !== knotGeo) {
        mainMesh.geometry = knotGeo;
      } else if (state.shape === "sphere" && mainMesh.geometry !== sphereGeo) {
        mainMesh.geometry = sphereGeo;
      } else if (state.shape === "torus" && mainMesh.geometry !== torusGeo) {
        mainMesh.geometry = torusGeo;
      }
      if (state.mode === "metal" && mainMesh.material !== metalMat) {
        mainMesh.material = metalMat;
      } else if (state.mode === "emerald" && mainMesh.material !== emeraldMat) {
        mainMesh.material = emeraldMat;
      } else if (state.mode === "wireframe" && mainMesh.material !== wireMat) {
        mainMesh.material = wireMat;
      }
      if (!state.isDragging && !prefersReducedMotion) {
        state.targetRotation.y += 6e-3;
        state.targetRotation.x = 0.2 + Math.sin(time * 0.5) * 0.15;
      }
      state.currentRotation.x += (state.targetRotation.x - state.currentRotation.x) * 0.08;
      state.currentRotation.y += (state.targetRotation.y - state.currentRotation.y) * 0.08;
      mainMesh.rotation.x = state.currentRotation.x;
      mainMesh.rotation.y = state.currentRotation.y;
      if (!prefersReducedMotion) {
        ring1.rotation.x = Math.PI / 3 + time * 0.25;
        ring1.rotation.y = time * 0.18;
        ring2.rotation.y = Math.PI / 4 - time * 0.22;
        ring2.rotation.z = time * 0.15;
        beacon1.position.set(
          Math.sin(time * 1.5) * 2.4,
          Math.cos(time * 1.5) * 2.4,
          Math.sin(time * 2) * 0.5
        );
        beacon2.position.set(
          Math.cos(time * 1.2) * 2.8,
          Math.sin(time * 0.8) * 0.8,
          Math.sin(time * 1.2) * 2.8
        );
        light1.position.x = Math.sin(time * 0.8) * 5;
        light1.position.y = Math.cos(time * 0.6) * 5;
        light2.position.x = Math.cos(time * 0.7) * 5;
        light2.position.y = Math.sin(time * 0.9) * 5;
      }
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(animId);
      mountEl.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      mountEl.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("touchend", onPointerUp);
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      knotGeo.dispose();
      sphereGeo.dispose();
      torusGeo.dispose();
      metalMat.dispose();
      emeraldMat.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      beaconGeo.dispose();
      beaconMat1.dispose();
      beaconMat2.dispose();
      renderer.dispose();
    };
  }, []);
  const resetRotation = () => {
    stateRef.current.targetRotation = { x: 0.2, y: 0.4 };
  };
  return /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-lg mx-auto rounded-lg bg-card border border-border p-4 sm:p-5 overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex items-center justify-between gap-2 pb-3 mb-2 border-b border-border text-xs font-mono select-none", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "inline-flex rounded-full h-2 w-2 bg-accent", "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "WebGL 3D Core" }),
        /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "·" }),
        /* @__PURE__ */ jsx("span", { className: "text-muted-foreground hidden sm:inline", children: "Three.js" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            className: `px-2 py-0.5 rounded-md border transition-colors ${isInteracting ? "bg-accent/15 text-accent border-accent/40" : "bg-background border-border text-muted-foreground"}`,
            children: isInteracting ? "Interazione attiva" : "Trascina per ruotare"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: resetRotation,
            title: "Ripristina rotazione",
            "aria-label": "Ripristina rotazione",
            className: "p-1.5 rounded-md border border-transparent hover:border-border hover:bg-surface-hover text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: /* @__PURE__ */ jsx(RefreshCw, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: mountRef,
        className: "relative w-full aspect-square max-h-[340px] sm:max-h-[380px] cursor-grab active:cursor-grabbing select-none touch-none flex items-center justify-center overflow-hidden bg-background/60 rounded-md border border-border",
        children: [
          webglError ? /* @__PURE__ */ jsx("div", { className: "p-6 text-center font-mono text-xs text-muted-foreground", children: "WebGL non disponibile su questo browser." }) : /* @__PURE__ */ jsx(
            "canvas",
            {
              ref: canvasRef,
              "aria-label": "Modello 3D interattivo del core tecnologico. Trascina per ruotare.",
              className: "w-full h-full block"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-2 left-3 pointer-events-none text-[11px] font-mono text-muted-foreground", children: "Interactive WebGL · Desktop Only" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 pt-3 mt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs font-mono", children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          role: "group",
          "aria-label": "Seleziona geometria 3D",
          className: "flex items-center gap-1 bg-background p-1 rounded-md border border-border",
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": shape === "knot",
                onClick: () => setShape("knot"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${shape === "knot" ? "bg-surface-hover text-foreground font-medium border border-border-hover" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: [
                  /* @__PURE__ */ jsx(Rotate3d, { className: "w-3 h-3 text-accent" }),
                  /* @__PURE__ */ jsx("span", { children: "Knot" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": shape === "sphere",
                onClick: () => setShape("sphere"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${shape === "sphere" ? "bg-surface-hover text-foreground font-medium border border-border-hover" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: [
                  /* @__PURE__ */ jsx(Sparkles, { className: "w-3 h-3 text-success" }),
                  /* @__PURE__ */ jsx("span", { children: "Sfera" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": shape === "torus",
                onClick: () => setShape("torus"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${shape === "torus" ? "bg-surface-hover text-foreground font-medium border border-border-hover" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: [
                  /* @__PURE__ */ jsx(Box, { className: "w-3 h-3 text-foreground" }),
                  /* @__PURE__ */ jsx("span", { children: "Torus" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "div",
        {
          role: "group",
          "aria-label": "Seleziona materiale 3D",
          className: "flex items-center gap-1 bg-background p-1 rounded-md border border-border",
          children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "metal",
                onClick: () => setMode("metal"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mode === "metal" ? "bg-surface-hover text-foreground font-medium border border-border-hover" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: "Titanio"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "emerald",
                onClick: () => setMode("emerald"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mode === "emerald" ? "bg-success/15 text-success font-medium border border-success/30" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: "Smeraldo"
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "wireframe",
                onClick: () => setMode("wireframe"),
                className: `px-2.5 py-1 rounded-sm transition-colors cursor-pointer flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mode === "wireframe" ? "bg-accent/15 text-accent font-medium border border-accent/30" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                children: [
                  /* @__PURE__ */ jsx(Eye, { className: "w-3 h-3" }),
                  /* @__PURE__ */ jsx("span", { children: "Mesh" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] });
}
export {
  Interactive3DHeroCore,
  Interactive3DHeroCore as default
};
