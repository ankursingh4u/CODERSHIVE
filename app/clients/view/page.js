import Link from 'next/link';
import { verify } from '@/lib/vault';

export const metadata = {
  title: 'Client portfolio (private) | CodersHive',
  robots: { index: false, follow: false }
};
export const dynamic = 'force-dynamic';

/* The named portfolio, reachable only through a signed 48-hour link issued by
 * /api/vault. Confidential names are NOT in this file or the repo: they come
 * from the VAULT_NAMES env var on the server (JSON: { key: "Brand — domain" }),
 * so git history stays clean. Public own-brand names are inline since they
 * already appear on /work. */
const ENTRIES = [
  { key: 'village', t: 'Village workshop brand', d: 'Handcrafted pooja products made by 38 village women artisans. We run the store, brand, payments, logistics and international push.' },
  { key: 'pehnavaah', name: 'ThePehnavaah — thepehnavaah.com', t: 'Ethnic wear label', d: 'Our own women’s ethnic wear brand: kurtis, kurti sets and sarees, handcrafted by Indian artisans.' },
  { key: 'dilora', name: 'Dilora — dilora.store', t: 'Jewellery and gifting brand', d: 'Our own demi-fine jewellery and gifting brand with signature packaging and a WhatsApp stylist.' },
  { key: 'cartshive', name: 'CartsHive — cartshive.com', t: 'Lifestyle products store', d: 'Our own multi-category store for lifestyle and pet products, COD across India.' },
  { key: 'saltys', name: 'Salty’s Seafood — saltysseafood.com', t: 'Takeaway brand', d: 'Our own takeaway brand: ordering site with a live menu and call-to-order flow.' },
  { key: 'links', t: 'Link shortening platform', d: 'Custom expiry, password protection, personal dashboards and a developer API. Our own product, in production.' },
  { key: 'seo', t: 'AI search visibility platform', d: 'Scores how often AI engines recommend a brand and closes the gaps. Our own product, in production.' },
  { key: 'news', t: 'News aggregation platform', d: 'Curates and ranks stories from sources you choose to trust. Our own product.' },
  { key: 'crm', t: 'CRM platform', d: 'Our own CRM: every lead followed from first contact to paid invoice.' },
  { key: 'us', t: 'D2C brand US expansion', d: 'Delaware incorporation, Stripe payments and localized marketing for an Indian D2C brand.' }
];

export default async function VaultView({ searchParams }) {
  const { t } = await searchParams;
  const p = verify(t);

  if (!p || p.k !== 'v') {
    return (
      <main>
        <section className="band">
          <div className="wrap">
            <h1>This link has expired.</h1>
            <p className="lede" style={{ marginTop: 16 }}>
              Portfolio links are personal and live for 48 hours.{' '}
              <Link href="/clients">Request a fresh one here</Link> — it takes a minute.
            </p>
          </div>
        </section>
      </main>
    );
  }

  let names = {};
  try { names = JSON.parse(process.env.VAULT_NAMES || '{}'); } catch { /* leave empty */ }
  const mark = `${p.n} · ${p.p} · CODERSHIVE PRIVATE`;

  return (
    <main className="vault">
      <div className="vwm" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => <span key={i}>{mark}</span>)}
      </div>
      <section className="band">
        <div className="wrap">
          <span className="tag">Private portfolio — prepared for {p.n}</span>
          <h1>The names behind the case studies.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            Shared in confidence for your evaluation only. This page expires 48 hours
            after it was issued and is watermarked with the requester&apos;s details.
          </p>
          <div className="vault-list">
            {ENTRIES.map((e) => {
              const brand = e.name || names[e.key];
              return (
                <article className="vault-row" key={e.key}>
                  <div>
                    <h3>{e.t}</h3>
                    <p>{e.d}</p>
                  </div>
                  <b className={brand ? '' : 'tbd'}>{brand || 'Name shared on our call'}</b>
                </article>
              );
            })}
          </div>
          <p className="note">
            Want introductions or a walkthrough of any of these?{' '}
            <Link href="/contact">Book a call</Link> — we are happy to go deep on the ones that match your project.
          </p>
        </div>
      </section>
    </main>
  );
}
