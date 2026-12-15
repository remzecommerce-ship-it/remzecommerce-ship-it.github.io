import '@astrojs/internal-helpers/path';
import '@astrojs/internal-helpers/remote';
import 'piccolore';
import { N as NOOP_MIDDLEWARE_HEADER, h as decodeKey } from './chunks/astro/server_Bejb7RuH.mjs';
import 'clsx';
import 'es-module-lexer';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/","cacheDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/node_modules/.astro/","outDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/","srcDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/src/","publicDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/public/","buildClientDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/client/","buildServerDir":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/server/","adapterName":"","routes":[{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-bellevue-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-bellevue-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-bellevue-wa\\/$","segments":[[{"content":"electrician-bellevue-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-bellevue-wa.astro","pathname":"/electrician-bellevue-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-bonney-lake-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-bonney-lake-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-bonney-lake-wa\\/$","segments":[[{"content":"electrician-bonney-lake-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-bonney-lake-wa.astro","pathname":"/electrician-bonney-lake-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-kirkland-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-kirkland-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-kirkland-wa\\/$","segments":[[{"content":"electrician-kirkland-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-kirkland-wa.astro","pathname":"/electrician-kirkland-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-puyallup-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-puyallup-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-puyallup-wa\\/$","segments":[[{"content":"electrician-puyallup-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-puyallup-wa.astro","pathname":"/electrician-puyallup-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-redmond-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-redmond-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-redmond-wa\\/$","segments":[[{"content":"electrician-redmond-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-redmond-wa.astro","pathname":"/electrician-redmond-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-renton-wa/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/electrician-renton-wa","isIndex":false,"type":"page","pattern":"^\\/electrician-renton-wa\\/$","segments":[[{"content":"electrician-renton-wa","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/electrician-renton-wa.astro","pathname":"/electrician-renton-wa","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/service-areas/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/service-areas","isIndex":false,"type":"page","pattern":"^\\/service-areas\\/$","segments":[[{"content":"service-areas","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/service-areas.astro","pathname":"/service-areas","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/services/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/services","isIndex":true,"type":"page","pattern":"^\\/services\\/$","segments":[[{"content":"services","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/services/index.astro","pathname":"/services","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/electrician-bellevue-wa.CCQL7pmH.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}}],"site":"https://waelectricianpros.com","base":"/","trailingSlash":"always","compressHTML":true,"componentMetadata":[["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-bellevue-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-bonney-lake-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-kirkland-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-puyallup-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-redmond-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/electrician-renton-wa.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/service-areas.astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/[slug].astro",{"propagation":"none","containsHead":true}],["/home/hatch/workspace/wa-electrician-pros/astro-site/src/pages/services/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/electrician-bellevue-wa@_@astro":"pages/electrician-bellevue-wa.astro.mjs","\u0000@astro-page:src/pages/electrician-bonney-lake-wa@_@astro":"pages/electrician-bonney-lake-wa.astro.mjs","\u0000@astro-page:src/pages/electrician-kirkland-wa@_@astro":"pages/electrician-kirkland-wa.astro.mjs","\u0000@astro-page:src/pages/electrician-puyallup-wa@_@astro":"pages/electrician-puyallup-wa.astro.mjs","\u0000@astro-page:src/pages/electrician-redmond-wa@_@astro":"pages/electrician-redmond-wa.astro.mjs","\u0000@astro-page:src/pages/electrician-renton-wa@_@astro":"pages/electrician-renton-wa.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/service-areas@_@astro":"pages/service-areas.astro.mjs","\u0000@astro-page:src/pages/services/[slug]@_@astro":"pages/services/_slug_.astro.mjs","\u0000@astro-page:src/pages/services/index@_@astro":"pages/services.astro.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astrojs-manifest":"manifest_BRS2915Y.mjs","/home/hatch/workspace/wa-electrician-pros/astro-site/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts":"_astro/BaseLayout.astro_astro_type_script_index_0_lang.BlVbo8za.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/hatch/workspace/wa-electrician-pros/astro-site/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts","(function(){var t={breaker:{title:\"Breaker keeps tripping\",body:\"A breaker that trips again after a reset is doing its job — something on that circuit is drawing too much current, shorting, or the breaker itself is worn. Unplug the big loads on that circuit (space heaters, microwave, hair dryer) and note whether it still trips with nothing running. That detail helps the contractor narrow it down fast.\",safety:\"Do not keep resetting a breaker that trips instantly, and never tape or wedge it on. Leave it off and call.\"},partial:{title:\"No power to part of the home\",body:\"Partial power loss usually traces to a tripped breaker sitting in the middle position, a tripped GFCI outlet, a failed breaker, or a loose connection. Check GFCI outlets in bathrooms, the kitchen and garage first, and note exactly which rooms are dead — that pattern maps the circuit for the contractor.\",safety:\"If outlets feel warm, buzz, or smell of burning, stop using that circuit and call. Do not open outlets or the panel yourself.\"},panel:{title:\"Panel buzzing, hot or burning smell\",body:\"Buzzing, heat or a burning or fishy smell from the panel points to a failing connection heating up under load. This is the one symptom not to monitor and wait on — it can worsen quickly, especially when heating or large appliances run.\",safety:\"If you see smoke, sparks or flames, leave the house and call 911. Otherwise keep away from the panel and call an electrician now.\"},baseboard:{title:\"Baseboard heater not heating\",body:\"Baseboard heaters often share a 240V circuit, so check whether one cold heater or a whole zone is out, and whether a double breaker has tripped. The fault may be the element, the thermostat, or the circuit feeding them — each is tested before parts are replaced.\",safety:\"If the heater breaker trips again when heat is switched on, leave it off. Keep furniture and curtains clear of baseboard heaters.\"},outlets:{title:\"Dead outlets & switches\",body:\"One dead outlet may be a tripped GFCI upstream, a worn receptacle, or a loose back-stabbed connection. A whole row going dead suggests a circuit fault. Note whether the outlet is loose, discoloured or warm — those details matter for a safe repair.\",safety:\"Sparking, scorch marks or a hot outlet face means stop using it and call. Never use an outlet that crackles when a plug is inserted.\"},flicker:{title:\"Lights flickering\",body:\"One flickering fixture is often a loose bulb, failing switch or dimmer mismatch. Whole-house flicker or dimming when appliances start can signal a loose service connection or a panel problem — that pattern deserves prompt attention.\",safety:\"If flickering comes with buzzing, burning smells or warm switches, switch that circuit off if you can do so safely and call.\"}},a=document.querySelectorAll(\".symptom\"),r=document.getElementById(\"detail-title\"),s=document.getElementById(\"detail-body\"),l=document.getElementById(\"detail-safety\");a.forEach(function(e){e.addEventListener(\"click\",function(){a.forEach(function(n){n.setAttribute(\"aria-pressed\",\"false\")}),e.setAttribute(\"aria-pressed\",\"true\");var o=t[e.getAttribute(\"data-symptom\")];o&&(r.textContent=o.title,s.textContent=o.body,l.textContent=o.safety)})});var i=document.querySelectorAll(\".faq-q\");i.forEach(function(e){e.addEventListener(\"click\",function(){var o=e.getAttribute(\"aria-expanded\")===\"true\";i.forEach(function(n){n.setAttribute(\"aria-expanded\",\"false\"),document.getElementById(n.getAttribute(\"aria-controls\")).hidden=!0}),o||(e.setAttribute(\"aria-expanded\",\"true\"),document.getElementById(e.getAttribute(\"aria-controls\")).hidden=!1)})})})();(function(){var t=document.querySelector(\".menu-btn\"),a=document.getElementById(\"main-nav\");!t||!a||(t.addEventListener(\"click\",function(){var r=a.classList.toggle(\"open\");t.setAttribute(\"aria-expanded\",r?\"true\":\"false\"),t.setAttribute(\"aria-label\",r?\"Close menu\":\"Open menu\")}),a.addEventListener(\"click\",function(r){r.target.closest(\"a\")&&(a.classList.remove(\"open\"),t.setAttribute(\"aria-expanded\",\"false\"))}))})();"]],"assets":["/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-bellevue-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-bonney-lake-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-kirkland-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-puyallup-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-redmond-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/electrician-renton-wa/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/service-areas/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/services/index.html","/file:///home/hatch/workspace/wa-electrician-pros/astro-site/dist/index.html"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"Nsg/Z6LICdBrlBIkAPgLJGylqIptGDLnaRWl5QTHMME="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
