/**
 * Custom GLSL Shaders for the 3D Interactive Particle Crow
 * - Silver-blue (#9DB4FF) core with occasional acid-lime (#C6FF3D) sparks
 * - Screen-space clamped point sizes to prevent over-exposed white blobs
 * - GPU-accelerated mouse spring repulsion and scroll swarm dispersion
 */

export const crowVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uMouse;
  uniform float uMouseRadius;
  uniform float uScrollProgress;
  uniform float uPixelRatio;

  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute float aSpark;
  attribute float aSize;

  varying float vSpark;
  varying float vAlpha;

  // Ease-out expo
  float easeOutExpo(float x) {
    return x == 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * x);
  }

  void main() {
    vSpark = aSpark;

    float p = easeOutExpo(clamp(uProgress, 0.0, 1.0));

    // 1. Interpolate from random 3D noise to crow silhouette target
    vec3 pos = mix(position, aTarget, p);

    // 2. Controlled micro-drift (keeps silhouette sharp and recognizable)
    float driftX = sin(uTime * 0.8 + aRandom.x * 6.283) * 0.02 * p;
    float driftY = cos(uTime * 0.7 + aRandom.y * 6.283) * 0.025 * p;
    float driftZ = sin(uTime * 0.9 + aRandom.z * 6.283) * 0.02 * p;
    pos += vec3(driftX, driftY, driftZ);

    // 3. Cursor repulsion when converged into crow
    if (p > 0.65) {
      vec2 diff = pos.xy - uMouse;
      float dist = length(diff);
      if (dist < uMouseRadius && dist > 0.0001) {
        float factor = 1.0 - (dist / uMouseRadius);
        factor = factor * factor; // smooth spring falloff
        vec2 dir = normalize(diff);
        pos.xy += dir * factor * 0.65;
        pos.z += (aRandom.z - 0.5) * factor * 0.35;
      }
    }

    // 4. GSAP Scroll dispersion: streams downward into a cascading swarm
    if (uScrollProgress > 0.001) {
      float streamDown = uScrollProgress * (5.0 + aRandom.y * 8.5);
      pos.y -= streamDown;
      pos.x += sin(pos.y * 0.5 + uTime * 1.8 + aRandom.x * 6.28) * uScrollProgress * 2.8;
      pos.z += (aRandom.z - 0.5) * uScrollProgress * 5.5;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Strict screen-space point clamping: keeps dots crisp and prevents giant glowing blobs
    float baseSize = aSize * (uPixelRatio * 0.5 + 0.5);
    if (aSpark > 0.5) {
      baseSize *= 1.35;
    }
    float pointSize = baseSize * (5.5 / -mvPosition.z);
    gl_PointSize = clamp(pointSize, 1.2, 6.5);

    // Fade out as scroll progress increases
    vAlpha = clamp(1.0 - uScrollProgress * 1.2, 0.0, 1.0);
  }
`;

export const crowFragmentShader = /* glsl */ `
  uniform vec3 uColorCore;
  uniform vec3 uColorSpark;

  varying float vSpark;
  varying float vAlpha;

  void main() {
    // Crisp circular dot
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    // Antialiased edge, crisp core
    float alpha = smoothstep(0.5, 0.28, dist);

    // Color: silver-blue #9DB4FF or acid-lime #C6FF3D
    vec3 color = mix(uColorCore, uColorSpark, vSpark);

    // Subtle brightness lift at particle center without blowing out
    color += vec3(0.12) * (1.0 - dist * 2.0);

    gl_FragColor = vec4(color, alpha * vAlpha * 0.82);
  }
`;
