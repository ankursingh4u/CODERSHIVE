import PageHeader from '@/components/PageHeader';
import { SITE } from '@/data/site';

export const metadata = { title: 'Privacy policy | CodersHive' };

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader eyebrow="Legal" ghost="Privacy" title="Privacy policy."
        lede="What we collect, why, and what we never do with it." />
      <section className="band tight">
        <div className="wrap legal-body">
          <p><em>Last updated: December 2026</em></p>
          <h2>1. What we collect</h2>
          <p>When you contact us or apply for a role, we collect what you give us: name, email, phone and your message. We do not buy or sell personal data.</p>
          <h2>2. How we use it</h2>
          <p>To reply to you, scope your project, or process your application. Submissions are delivered to {SITE.contact.email} and kept only as long as needed.</p>
          <h2>3. Cookies and analytics</h2>
          <p>This site uses no tracking cookies. If analytics are added later, this section will name the provider and what it records.</p>
          <h2>4. Sharing</h2>
          <p>We never sell personal data. We share it only with the services needed to run this site and reply to you — such as our email delivery provider — and only for that purpose.</p>
          <h2>5. Your rights</h2>
          <p>Ask us any time what we hold about you, to correct it, or to delete it: {SITE.contact.email}</p>
        </div>
      </section>
    </main>
  );
}
