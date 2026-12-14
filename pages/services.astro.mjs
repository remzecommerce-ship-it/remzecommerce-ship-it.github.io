import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_B-194zoS.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BEJz7i8b.mjs';
import { s as services } from '../chunks/services_DFvgbP2x.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Electrical Services in Washington | WA Electrician Pros", "description": "Electrical repair, panels, outlets, lighting, rewiring and emergency electrician services in Washington. Call [PHONE NUMBER].", "path": "/services/" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="hero" id="top"><div class="wrap"><div><p class="eyebrow">Washington · Puget Sound</p><h1>Electrical Services <span class="hl">in Washington</span></h1><p class="hero-sub">Call [PHONE NUMBER] and tell them what's going on. We'll connect you with a licensed electrician who works in your area.</p><div class="hero-ctas"><a class="call-btn" href="#call">Call [PHONE NUMBER]</a></div></div><div class="hero-art"><figure class="panel-card photo" style="margin:0"><img src="/images/electrician-panel-repair-washington.webp" alt="Electrical services by a licensed electrician in Washington" width="1000" height="667"><figcaption><span>Electrical services</span><span>Washington homes</span></figcaption></figure></div></div></section> <section class="section" id="services"><div class="wrap"><div class="section-head"><p class="eyebrow">All services</p><h2>Complete Electrical Services</h2></div> <div class="services-grid">${services.map((s) => renderTemplate`<article class="service"><h3><a${addAttribute(s.path, "href")} style="color:inherit">${s.title}</a></h3><ul><li><strong><a${addAttribute(s.path, "href")}>${s.title}</a></strong></li></ul></article>`)}</div> <div class="cta-box"><div><strong>Need an electrician?</strong><span>Call and talk through the problem first.</span></div><a class="call-btn dark" href="#call">Call [PHONE NUMBER]</a></div> </div></section> <section class="final-band" id="call"><div class="wrap"><h2>Need an Electrician?</h2><p>Call and tell us what's going on.</p><a class="call-btn" href="#call">Call [PHONE NUMBER]</a></div></section> ` })}`;
}, "/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/index.astro", void 0);

const $$file = "/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/index.astro";
const $$url = "/services/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
