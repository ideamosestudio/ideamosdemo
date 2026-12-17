import s from "./industrial.module.css";

export function Assembly() {
  return <div className={s.assembly} aria-hidden="true">
    {[0,1,2].map(i=><picture key={i}>
      <source media="(max-width: 760px)" srcSet={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/industrial-rodamiento-720.webp"} />
      <img src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/industrial-rodamiento.webp"}
      width="1254" height="1254" alt="" loading="lazy" decoding="async" />
    </picture>)}
  </div>;
}
