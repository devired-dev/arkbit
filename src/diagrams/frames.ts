export abstract class Frames extends HTMLElement {
  i = 0;
  timer = 0;
  io?: IntersectionObserver;
  abstract total: number;
  abstract show(i: number): void;
  connectedCallback() {
    this.addEventListener('click', (e) => {
      const b = (e.target as Element).closest<HTMLElement>('[data-frame]');
      if (b) { this.halt(); this.go(Number(b.dataset.frame)); }
    });
    this.go(0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.io = new IntersectionObserver(([e]) => {
      clearInterval(this.timer);
      if (e.isIntersecting) this.timer = window.setInterval(() => this.go((this.i + 1) % this.total), 5200);
    }, { threshold: 0.6 });
    this.io.observe(this);
  }
  disconnectedCallback() { this.halt(); }
  halt() { clearInterval(this.timer); this.io?.disconnect(); }
  go(i: number) {
    this.i = i;
    this.querySelectorAll<HTMLElement>('[data-frame]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.frame) === i)));
    this.querySelectorAll<HTMLElement>('[data-note]').forEach((p) => { p.hidden = Number(p.dataset.note) !== i; });
    this.show(i);
  }
}
