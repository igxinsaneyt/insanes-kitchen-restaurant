// Three.js trending scene with graceful fallback
(function(){
  const canvas = document.getElementById('trending-canvas');
  const fallback = document.getElementById('trending-fallback');
  if(!canvas) return;

  let renderer, scene, camera, group;
  let webgl = true;

  // Check if Three.js loaded
  if(typeof THREE === 'undefined'){
    console.warn('Three.js not loaded, falling back to 2D cards');
    canvas.remove();
    if(fallback) fallback.hidden = false;
    return;
  }

  try{
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  }catch(err){ 
    console.warn('WebGL not supported, falling back to 2D cards:', err);
    webgl = false; 
  }

  if(!webgl || !renderer || !renderer.getContext){
    canvas.remove();
    if(fallback) fallback.hidden = false;
    return;
  }

  const resize = () => {
    const w = canvas.clientWidth || canvas.parentElement.clientWidth;
    const h = 360;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0.5, 3);

  const light = new THREE.DirectionalLight(0xffffff, 1.1); light.position.set(2,3,4); scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  group = new THREE.Group(); scene.add(group);

  function createCard(textureUrl, fallbackColor = 0x666666){
    const geom = new THREE.PlaneGeometry(1.2, 1.6, 1, 1);
    const loader = new THREE.TextureLoader();
    
    // Try to load texture, fallback to solid color if fails
    const tex = loader.load(
      textureUrl,
      undefined, // onLoad
      undefined, // onProgress
      (err) => {
        console.warn('Failed to load texture:', textureUrl, err);
      }
    );
    
    const mat = new THREE.MeshStandardMaterial({ 
      map: tex, 
      color: fallbackColor,
      roughness: 0.8, 
      metalness: 0.1 
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = false; mesh.receiveShadow = false;
    return mesh;
  }

  // Create cards with fallback colors
  const veg = createCard('images/menu/veg_angara.png', 0x4CAF50); veg.position.set(-0.8, 0, 0);
  const non = createCard('images/menu/chicken_kolhapuri.png', 0xFF5722); non.position.set(0.8, 0, 0);
  group.add(veg); group.add(non);

  // Simple colored cards without text labels for now

  let playing = true; let t = 0;
  function animate(){
    if(!playing) return; requestAnimationFrame(animate);
    t += 0.01; 
    veg.rotation.y = Math.sin(t)*0.2; 
    non.rotation.y = -Math.sin(t*1.1)*0.2; 
    group.rotation.y = Math.sin(t*0.2)*0.1;
    renderer.render(scene, camera);
  }

  function spotlight(){
    // bring cards forward briefly
    const startZ = camera.position.z; const targetZ = 2.3; const start = performance.now();
    function step(now){
      const p = Math.min(1, (now-start)/650);
      camera.position.z = startZ + (targetZ - startZ) * (p < 0.5 ? (2*p*p) : (1 - Math.pow(-2*p+2,2)/2));
      renderer.render(scene, camera);
      if(p<1) requestAnimationFrame(step); else setTimeout(()=>{
        // ease back
        const s2 = performance.now();
        (function back(n2){ const q = Math.min(1, (n2-s2)/900); camera.position.z = targetZ + (startZ-targetZ)*q; renderer.render(scene,camera); if(q<1) requestAnimationFrame(back); }) (s2);
      }, 120);
    }
    requestAnimationFrame(step);
  }

  window.addEventListener('trigger-trending', spotlight);

  window.addEventListener('resize', resize);
  resize();
  animate();
})();


