import { useEffect } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ScrollTop from './ScrollTop.jsx';
import SectionRenderer from './SectionRenderer.jsx';

/**
 * Renders a complete profile site from a single data object (one JSON file).
 * Both the Profile page and the Webinar page reuse this — they only differ in
 * the `data` they pass in. This is what makes the template reusable.
 */
export default function SiteLayout({ data }) {
  const { person, nav, ui, sections, footer } = data;

  // Each route starts at the top and gets its own document title.
  useEffect(() => {
    window.scrollTo(0, 0);
    const name = data?.person?.name?.en;
    const role = data?.person?.title?.en;
    if (name) document.title = role ? `${name} — ${role}` : name;
  }, [data]);

  return (
    <>
      <Navbar data={nav} ui={ui} />

      <main>
        {sections.map((section) => (
          <SectionRenderer key={section.id} section={section} person={person} ui={ui} />
        ))}
      </main>

      <Footer footer={footer} person={person} nav={nav} />
      <ScrollTop ui={ui} />
    </>
  );
}
