import * as THREE from "three";

/** A Void-only screen pass bends the actual stars and nebulae behind the singularity. */
export function createGravityLens(renderer: THREE.WebGLRenderer) {
  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: true });
  target.texture.name = "Void spacetime background";
  // Store dark sky gradients perceptually so the extra pass does not posterize nebulae.
  target.texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: {
      sky: { value: target.texture },
      center: { value: new THREE.Vector2(0.5, 0.5) },
      aspect: { value: 1 }, horizon: { value: 0.04 }, time: { value: 0 },
    },
    vertexShader: `varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      uniform sampler2D sky;
      uniform vec2 center;
      uniform float aspect,horizon,time;
      varying vec2 vUv;
      void main(){
        vec2 metric=vec2(aspect,1.);
        vec2 p=(vUv-center)*metric;
        float r=length(p), h=max(horizon,.0001);
        float reach=1.-smoothstep(h*2.,h*8.,r);
        float innerFade=smoothstep(h*1.15,h*2.5,r);
        float pull=h*h*.85/max(r,h*.6)*reach*innerFade;
        float ripple=(sin(r/h*5.-time*1.8)+.4*sin(atan(p.y,p.x)*6.+time*.7))*h*.12*reach*innerFade;
        float twist=pow(h/max(r,h),1.7)*(.7+.2*sin(time*.42));
        float angle=atan(p.y,p.x)+twist*reach;
        vec2 ray=vec2(cos(angle),sin(angle));
        vec2 warped=center+ray*(r+pull+ripple)/metric;
        vec2 split=ray*h*.012*reach/metric;
        vec3 color=vec3(texture2D(sky,clamp(warped+split,.001,.999)).r,
                        texture2D(sky,clamp(warped,.001,.999)).g,
                        texture2D(sky,clamp(warped-split,.001,.999)).b);
        float photon=exp(-abs(r-h*1.045)/max(h*.018,.00025));
        color+=vec3(1.,.77,.43)*photon*.85;
        // The far side of the accretion flow appears as a luminous arc above the shadow.
        float azimuth=atan(p.y,p.x);
        float bend=length(vec2(p.x,p.y*.94));
        float halo=exp(-pow((bend-h*1.22)/max(h*.15,.0003),2.));
        float upper=smoothstep(-h*.15,h*.55,p.y);
        float thread=.55+.28*sin(bend/h*180.+sin(azimuth*9.-time*1.7)*1.8)+.17*sin(azimuth*43.-time*3.);
        float flare=pow(.5+.5*sin(azimuth*3.-time*1.6),16.);
        color+=mix(vec3(1.,.43,.12),vec3(1.,.9,.65),thread)*halo*upper*(.3+thread*.8+flare*.4);
        // The horizon stays an opaque void, even as the surrounding light bends.
        color*=smoothstep(h*.96,h*1.005,r);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const screen = new THREE.Scene();
  screen.add(quad);
  const screenCamera = new THREE.Camera();
  const size = new THREE.Vector2(), center = new THREE.Vector3(), rim = new THREE.Vector3();
  return {
    render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, time: number, origin = new THREE.Vector3()) {
      center.copy(origin).project(camera);
      if (center.z < -1 || center.z > 1) { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      // Project a camera-facing radius so the effect follows orbit, pan, zoom and panel offsets.
      rim.setFromMatrixColumn(camera.matrixWorld, 1).multiplyScalar(90).add(origin).project(camera);
      material.uniforms.center.value.set(center.x * .5 + .5, center.y * .5 + .5);
      material.uniforms.horizon.value = Math.abs(rim.y - center.y) * .5;
      material.uniforms.aspect.value = size.x / size.y;
      material.uniforms.time.value = time;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(screen, screenCamera);
    },
    dispose() { target.dispose(); quad.geometry.dispose(); material.dispose(); screen.clear(); },
  };
}
