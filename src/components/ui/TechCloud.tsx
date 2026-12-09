import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { technologyIcons } from '../../profile';

// Dos órbitas con los íconos repartidos a la misma distancia: nunca se enciman. Solo se animan transformaciones.
const INNER = 7;
const rings = [technologyIcons.slice(0, INNER), technologyIcons.slice(INNER)];

export function TechCloud() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    if (ref.current) observer.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);
  return <figure ref={ref} className={`tech-cloud ${active ? '' : 'cloud-paused'}`}>
    <div className="tech-orbits" role="img" aria-label={`Tecnologías: ${technologyIcons.map(([, label]) => label).join(', ')}`}>
      {rings.map((icons, r) => <div key={r} className={`tech-ring tech-ring-${r}`}>
        {icons.map(([name, label], i) => <span key={name} className="tech-icon" style={{ '--angle': `${(360 / icons.length) * i + r * 14}deg` } as CSSProperties}>
          <img src={`/technologies/${name}.svg`} alt="" title={label} loading="lazy" width="40" height="40" />
        </span>)}
      </div>)}
      <span className="tech-core font-tech" aria-hidden="true">STACK</span>
    </div>
  </figure>;
}
