/* Small, concrete illustrations of what each service actually looks like,
   shown inside the bento cards instead of a bare line icon. */
import { Icon } from './icons';

export function WebVisual() {
  const lines = [80, 55, 68, 40, 72, 50];
  return (
    <div className="svz svz-web">
      <div className="ed">
        {lines.map((w, i) => (
          <i key={i} style={{ '--w': w + '%', animationDelay: `${i * 0.15}s` }} />
        ))}
        <span className="cursor" />
      </div>
      <div className="browser-chip">
        <span /><span /><span />
      </div>
    </div>
  );
}

export function PhoneVisual({ variant = 'ios' }) {
  const icons = Array.from({ length: 9 });
  return (
    <div className={`svz svz-phone-wrap`}>
      <div className={`phone phone-${variant}`}>
        <span className="phone-notch" />
        <div className="phone-grid">
          {icons.map((_, i) => (
            <span key={i} className="app-icon" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
        {variant === 'android' && <span className="phone-fab">+</span>}
      </div>
    </div>
  );
}

export function ShopifyVisual() {
  return (
    <div className="svz svz-shop">
      {[0, 1, 2].map((i) => (
        <div className="shop-item" key={i}>
          <div className="shop-thumb" />
          <span className="shop-price" />
        </div>
      ))}
      <span className="shop-cart">🛒<i>3</i></span>
    </div>
  );
}

export function CrmVisual() {
  return (
    <div className="svz svz-pad">
      <div className="kan mini">
        {['New', 'Won'].map((c, ci) => (
          <div className="col" key={c}>
            <em>{c}</em>
            {Array.from({ length: 2 }, (_, k) => (
              <div className={`deal${ci === 1 ? ' won' : ''}`} key={k}><s /><s className="short" /></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PmsVisual() {
  const rows = [['Room 101', 'st0'], ['Room 102', ''], ['Room 103', 'st3']];
  return (
    <div className="svz svz-pad">
      <div className="queue mini">
        {rows.map(([s, c], i) => <div className="pt" key={i}><span className="av" /><s /><em className={c}>{s}</em></div>)}
      </div>
    </div>
  );
}

export function SeoVisual() {
  const h = [40, 60, 45, 75, 55, 90, 70];
  return (
    <div className="svz svz-pad">
      <div className="chart mini">{h.map((v, i) => <i key={i} style={{ '--h': v + '%' }} />)}</div>
    </div>
  );
}

export function AdsVisual() {
  return (
    <div className="svz svz-ads">
      <div className="ad-card"><span className="ad-like">♥</span><i /><i className="short" /></div>
      <div className="ad-card alt"><span className="ad-like">♥</span><i /><i className="short" /></div>
    </div>
  );
}

export function HelpdeskVisual() {
  const rows = [['Ticket #214', 'st0'], ['Ticket #215', ''], ['Ticket #216', 'st3']];
  return (
    <div className="svz svz-pad">
      <div className="queue mini">
        {rows.map(([s, c], i) => <div className="pt" key={i}><span className="av" /><s /><em className={c}>{s}</em></div>)}
      </div>
    </div>
  );
}

export function SecurityVisual() {
  return (
    <div className="svz svz-shield">
      <span className="shield-ring r1" /><span className="shield-ring r2" />
      <svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" fill="none" stroke="var(--cyan)" strokeWidth="1.6" /><path d="M9 12l2 2 4-4" fill="none" stroke="var(--cyan)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
}

/* Fallback for any service with no bespoke visual yet: a calm pulsing-ring
   badge of the service's own icon, so every card gets a visual footer and
   none end up dramatically shorter than their row neighbours. */
export function GenericVisual({ icon }) {
  return (
    <div className="svz svz-shield">
      <span className="shield-ring r1" /><span className="shield-ring r2" />
      <Icon name={icon} className="ico ico-lg" />
    </div>
  );
}

export const SERVICE_VISUALS = {
  web: WebVisual,
  ios: () => <PhoneVisual variant="ios" />,
  android: () => <PhoneVisual variant="android" />,
  shopify: ShopifyVisual,
  crm: CrmVisual,
  pms: PmsVisual,
  seo: SeoVisual,
  ads: AdsVisual,
  helpdesk: HelpdeskVisual,
  security: SecurityVisual
};
