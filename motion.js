// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // The box opens, the mouse comes out, the cat goes in
  function scene(p) {
    const o = part(p, 0.12, 0.24), t = part(p, 0.24, 0.42), w = part(p, 0.46, 0.66), j = part(p, 0.68, 0.8), z = p > 0.86;
    $("fa").setAttribute("d", `M90 388L${200 - o * 140} ${386 - Math.sin(o * Math.PI * 0.8) * 60}L${200 - o * 40} ${386 - Math.sin(o * Math.PI * 0.8) * 60}L200 388ZM310 388L${200 + o * 140} ${386 - Math.sin(o * Math.PI * 0.8) * 60}L${200 + o * 40} ${386 - Math.sin(o * Math.PI * 0.8) * 60}L200 388Z`);
    $("ty").setAttribute("transform", `translate(${200 + t * 270} ${520 - Math.sin(t * Math.PI) * 250 + t * 24}) rotate(${t * 360})`); $("ty").style.opacity = o > 0.6 ? 1 : 0;
    const x = 800 - w * 390 - j * 210, y = 536 - Math.sin(j * Math.PI) * 210 - (j >= 1 ? 0 : 0); $("ca").setAttribute("transform", `translate(${x} ${y})`); $("bd").style.opacity = j >= 1 ? 0 : 1; $("ch").setAttribute("transform", `translate(${-74 + j * 74} ${-126 - j * 84 + (z ? Math.sin(p * 60) * 3 : 0)})`);
    [...$("lg").children].forEach((l, i) => l.setAttribute("transform", `rotate(${w > 0 && w < 1 ? Math.sin(p * 170 + i * 2.2) * 22 : 0} ${[-54, -26, 34, 62][i]} -50)`)); $("eo").style.opacity = z ? 0 : 1; $("ec").style.opacity = z ? 1 : 0;
    const h = part(p, 0.88, 1); $("pr").setAttribute("transform", `translate(${290 + h * 20} ${330 - h * 110}) scale(${h * 1.3})`);
  }
  const AT = [0, 0.24, 0.48, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
