import PageHeader from '@/components/PageHeader';
import Contact from '@/components/Contact';

export const metadata = {
  title: 'Contact | CodersHive',
  description: 'Tell us what you want to build. We reply within one working day.'
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you want to build."
        lede="The more specific you are about the problem, the more useful our first reply will be. We answer within one working day."
      />
      <Contact />
    </main>
  );
}
