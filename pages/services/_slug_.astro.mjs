import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../../chunks/astro/server_B-194zoS.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_BEJz7i8b.mjs';
import { s as services } from '../../chunks/services_DFvgbP2x.mjs';
export { renderers } from '../../renderers.mjs';

function getStaticPaths() {
  return services.map((s) => ({ params: { slug: s.slug }, props: { service: s } }));
}
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const { service } = Ast.props;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 8);
  const primary = service.keywords[0]?.keyword || service.title.toLowerCase();
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `${service.title} in Washington | WA Electrician Pros`, "description": `Need ${primary} in Washington? Call [PHONE NUMBER] and talk to a licensed electrician in the Puget Sound area.`, "path": service.path }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="hero" id="top"><div class="wrap"><div> <p class="eyebrow">Washington · Puget Sound</p> <h1>${service.title} <span class="hl">in Washington</span></h1> <p class="hero-sub">Call [PHONE NUMBER] and tell them what's going on. We'll connect you with a licensed electrician who works in your area.</p> <div class="hero-ctas"><a class="call-btn" href="#call">Call [PHONE NUMBER]</a><a class="secondary-link" href="#related-services">Related services ↓</a></div> <div class="honest-strip"><p><strong>Burning smell, sparks or smoke?</strong> Keep away, switch off power at the main breaker if it's safe, and call 911 first if there's fire or smoke.</p></div> </div><div class="hero-art"><figure class="panel-card photo" style="margin:0"><img src="/images/electrician-panel-repair-washington.webp"${addAttribute(`${service.title} by a licensed electrician in Washington`, "alt")} width="1000" height="667"><figcaption><span>${service.title}</span><span>Washington homes</span></figcaption></figure></div></div></section>  <section class="section" id="related-services"><div class="wrap"> <div class="section-head"><p class="eyebrow">Related services</p><h2>Related Electrical Services</h2></div> <div class="services-grid"> ${related.map((s) => renderTemplate`<article class="service"><h3><a${addAttribute(s.path, "href")} style="color:inherit">${s.title}</a></h3><ul><li><strong><a${addAttribute(s.path, "href")}>${s.title}</a></strong></li></ul></article>`)} </div> <div class="cta-box"><div><strong>Need an electrician?</strong><span>Call and talk through the problem first.</span></div><a class="call-btn dark" href="#call">Call [PHONE NUMBER]</a></div> </div></section> <section class="final-band" id="call"><div class="wrap"><p class="eyebrow">Washington · Puget Sound</p><h2>Need ${service.title}?</h2><p>Call and tell us what's going on.</p><a class="call-btn" href="#call">Call [PHONE NUMBER]</a></div></section> ` })}`;
}, "/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/[slug].astro", void 0);

const $$file = "/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/[slug].astro";
const $$url = "/services/[slug]/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$slug,
	file: $$file,
	getStaticPaths,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
