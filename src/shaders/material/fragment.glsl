 varying vec2 vUv;
  uniform vec3 color;
  uniform vec3 hoverColorFrom;
  uniform vec3 hoverColorTo;
  uniform float hoveredChangedAt;
  uniform float hovered;
  uniform float opacity;
  uniform float uTime;
  uniform float lifetime;
  void main() {

      float transitionSpeed = 0.4;
      float alpha = opacity * smoothstep(0.0, transitionSpeed, lifetime);
      vec3 finalColor = color;
      float progression = smoothstep(0.0, transitionSpeed, uTime - hoveredChangedAt );
      float alphaMask = smoothstep(0.7, 1.0, vUv.y);
      float alphaMaskHovered = smoothstep(0.5, 1.0, vUv.y);

      vec2 centeredUv = (vUv * 2.0) - 1.0;
      centeredUv.x *= 1.8; // Adjust for aspect ratio
      vec2 gridUv = centeredUv * 30.0; // Adjust 30.0 for more/fewer dots
      
      // Get fractional part to create repeating grid
      vec2 grid = fract(gridUv);
      
      // Move to center of each grid cell (center at 0.5, 0.5)
      vec2 cellCenter = grid - 0.5;
      
      // Calculate distance from current point to cell center
      float dist = length(cellCenter);
      
      // Create circular dots with a smooth edge
      float dotSize = 0.35; // Adjust for dot size
      float dotsTexture = max(0.5, smoothstep(dotSize +0.01, dotSize - 0.01, dist));
      
      alpha *= mix(dotsTexture, 1.0, smoothstep(0.8, 1.0, vUv.y));

      vec3 hoverColor = mix(hoverColorTo, hoverColorFrom, alphaMaskHovered);

      // vec3 bottomBloom = smoothstep(0.7, 1.0, vUv.y) * (hoverColor * 5.0);
      // hoverColor += bottomBloom;

      if (hovered > 0.0) {
      finalColor = mix(color, hoverColor, progression);
      
      alpha *= mix(alphaMask, alphaMaskHovered, progression);
      } else {
      finalColor = mix(hoverColor, color, progression);
      alpha *= mix(alphaMaskHovered, alphaMask, progression);
      }
      gl_FragColor = vec4(finalColor, alpha);
  }