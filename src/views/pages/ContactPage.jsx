import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';
import ContactInfo from '../components/ContactInfo.jsx';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Start Your AI & Software Project"
        text="Connect directly with Musa AI Hub to discuss intelligent systems, research collaborations, or custom web and mobile development."
      />
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.25fr]">
          <div className="reveal"><ContactInfo /></div>
          <div className="reveal"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
