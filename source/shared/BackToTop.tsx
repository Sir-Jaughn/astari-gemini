import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let scheduled = false;
    const update = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 700 && !document.body.classList.contains('atlas-only'));
        scheduled = false;
      });
    };
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('astari-route-change',update);
    update();
    return () => { window.removeEventListener('scroll',update);window.removeEventListener('astari-route-change',update); };
  }, []);
  return <button className="back-to-top" type="button" hidden={!visible} onClick={() => {
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    const main=document.getElementById('main-content')||document.getElementById('portal-main');
    main?.focus({preventScroll:true});
  }} aria-label="Back to top">↑ <span>Back to top</span></button>;
}
