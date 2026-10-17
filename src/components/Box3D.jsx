/** A CSS 3D box. `faces` maps face name -> content; all faces get `face face-<name>` classes. */
export default function Box3D({ w, h, d, className = '', faces = {}, style }) {
  const hw = w / 2
  const hh = h / 2
  const hd = d / 2
  const defs = {
    front: { width: w, height: h, transform: `translate(-50%,-50%) translateZ(${hd}px)` },
    back: { width: w, height: h, transform: `translate(-50%,-50%) rotateY(180deg) translateZ(${hd}px)` },
    right: { width: d, height: h, transform: `translate(-50%,-50%) rotateY(90deg) translateZ(${hw}px)` },
    left: { width: d, height: h, transform: `translate(-50%,-50%) rotateY(-90deg) translateZ(${hw}px)` },
    top: { width: w, height: d, transform: `translate(-50%,-50%) rotateX(90deg) translateZ(${hh}px)` },
    bottom: { width: w, height: d, transform: `translate(-50%,-50%) rotateX(-90deg) translateZ(${hh}px)` },
  }
  return (
    <div className={`box3d ${className}`} style={style}>
      {Object.entries(defs).map(([name, s]) => (
        <div key={name} className={`face face-${name}`} style={s}>
          {faces[name]}
        </div>
      ))}
    </div>
  )
}
