/* King Hill Villa: featured YouTube film */
function VideoStory() {
  return (
    <Section id="film" bg="var(--kh-sand-300)">
      <SectionHeading eyebrow="Explore the Villa" title="A drone tour of King Hill."
        lede="Take in the villa, Dragon Cay, and the Mudjin Harbor coastline from above." />

      <Reveal delay={120} style={{ marginTop: 44 }}>
        <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '2px solid var(--border-frame)', boxShadow: 'var(--shadow-lg)', aspectRatio: '16 / 9', background: 'var(--kh-ocean-900)' }}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/x3rWotPr5M0"
            title="A drone tour of King Hill Villa"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
          />
        </div>
      </Reveal>
    </Section>
  );
}

Object.assign(window, { VideoStory });
