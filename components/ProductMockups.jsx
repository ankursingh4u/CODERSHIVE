const bars = (n) => Array.from({ length: n }, (_, i) => 30 + ((i * 37) % 65));

export function CrmMock() {
  const cols = ['New', 'Contacted', 'Proposal', 'Won'];
  return (
    <div className="ui crm">
      <div className="ui-top"><b>Pipeline</b><span>This month</span></div>
      <div className="kan">
        {cols.map((c, ci) => (
          <div className="col" key={c}>
            <em>{c}</em>
            {Array.from({ length: 4 - (ci % 2) }, (_, k) => (
              <div className={`deal${ci === 3 ? ' won' : ''}`} key={k}><s /><s className="short" /></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LinksMock() {
  const rows = [['842 clicks', 'st0'], ['317 clicks', ''], ['205 clicks', ''], ['88 clicks', ''], ['Expired', 'st3']];
  return (
    <div className="ui links">
      <div className="ui-top"><b>My links</b><span>Last 7 days</span></div>
      <div className="queue">
        {rows.map(([s, c], i) => <div className="pt" key={i}><span className="av" /><s /><em className={c}>{s}</em></div>)}
      </div>
    </div>
  );
}

export function SeoMock() {
  const h = bars(12);
  return (
    <div className="ui seo">
      <div className="ui-top"><b>Visibility score</b><span>Last 12 weeks</span></div>
      <div className="chart">{h.map((v, i) => <i key={i} style={{ '--h': v + '%' }} />)}</div>
      <div className="kpis"><span><s /><b /></span><span><s /><b /></span><span><s /><b /></span></div>
    </div>
  );
}

export function NewsMock() {
  const rows = [['Top story', 'st0'], ['World', ''], ['Tech', ''], ['Business', ''], ['Breaking', 'st3']];
  return (
    <div className="ui news">
      <div className="ui-top"><b>Today&apos;s feed</b><span>Curated</span></div>
      <div className="queue">
        {rows.map(([s, c], i) => <div className="pt" key={i}><span className="av" /><s /><em className={c}>{s}</em></div>)}
      </div>
    </div>
  );
}

export function MenuMock() {
  const cols = ['Battered', 'Crumbed', 'Grilled', 'Combos'];
  return (
    <div className="ui menu">
      <div className="ui-top"><b>Today&apos;s menu</b><span>Chinchilla, QLD</span></div>
      <div className="kan">
        {cols.map((c, ci) => (
          <div className="col" key={c}>
            <em>{c}</em>
            {Array.from({ length: 3 - (ci % 2) }, (_, k) => (
              <div className={`deal${ci === 3 ? ' won' : ''}`} key={k}><s /><s className="short" /></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export const UI = { crm: CrmMock, links: LinksMock, seo: SeoMock, news: NewsMock, menu: MenuMock };
