const rules = `
#site-root#site-root main.navigation-page .navigation-hero .hero-copy{display:flex!important;flex-direction:column!important;align-items:center!important}
#site-root#site-root main.navigation-page .navigation-hero .hero-copy-line{display:block}
#site-root#site-root main.navigation-page .navigation-hero .hero-actions .cta-glow.primary{background:linear-gradient(110deg,#ff6200,#d93400)!important;border:2px solid #ff6a1f!important;box-shadow:0 0 28px #ff5a0038!important}
#site-root#site-root main.navigation-page .navigation-hero .hero-actions .cta-glow.secondary{display:flex!important;background:#100b09b8!important;border:2px solid #ff5a00!important;box-shadow:none!important}
#site-root#site-root main.navigation-page .navigation-hero .hero-actions .cta-glow.secondary::after{display:none!important}
@media(max-width:700px){
 #site-root#site-root main.navigation-page:not(.positioning-navigation-page) .navigation-hero h1>span{white-space:nowrap!important}
 #site-root#site-root main.navigation-page:not(.positioning-navigation-page) .navigation-hero .hero-center h1{font-size:clamp(30px,8vw,32px)!important;line-height:1.03!important}
 #site-root#site-root main.navigation-page .navigation-hero .hero-copy{width:max-content!important;max-width:calc(100vw - 28px)!important;font-size:clamp(12px,3.6vw,14px)!important;line-height:1.6!important}
 #site-root#site-root main.navigation-page .navigation-hero .hero-copy-line{white-space:nowrap}
 #site-root#site-root main.navigation-page .navigation-hero .hero-actions{display:flex!important;flex-direction:column!important;align-items:center!important;gap:12px!important;width:100%!important;max-width:330px!important;margin-top:26px!important}
 #site-root#site-root main.navigation-page .navigation-hero .hero-actions .cta-glow{display:flex!important;width:100%!important;min-height:48px!important;justify-content:center!important;padding:0 20px!important}
 #site-root#site-root main.positioning-navigation-page .navigation-hero h1>span:not(:first-child){white-space:nowrap!important}
 #site-root#site-root main.positioning-navigation-page .positioning-navigation-copy h1{font-size:clamp(30px,8vw,32px)!important;line-height:1.03!important}
}
`;

export default function NavigationHeroRules(){
  return <style data-navigation-hero-rules>{rules}</style>;
}
