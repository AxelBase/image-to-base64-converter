<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Image to Base64 Converter</title>
  <meta name="description" content="Our privacy policy – no data collection, fully client-side image conversion with zero tracking or storage." />
  <meta property="og:title" content="Privacy Policy | Image to Base64 Converter" />
  <meta property="og:description" content="Our privacy policy – no data collection, fully client-side image conversion with zero tracking or storage." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
</svelte:head>

<div class="container my-5 post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <span>Privacy Policy</span>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: March 10, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Image to Base64 Converter</strong>, a completely client-side, open-source web utility. This Privacy Policy explains our practices regarding your information. Because the tool operates <strong>entirely within your browser</strong>, we collect, store, transmit, or process <strong>no personal data whatsoever</strong>. Our commitment is to maximum privacy: your images never leave your device.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any of the following:</p>
    <ul>
      <li><strong>Personal information</strong> — names, email addresses, phone numbers, or any identifiers</li>
      <li><strong>Technical data</strong> — IP addresses, browser fingerprints, device details, or geolocation</li>
      <li><strong>Image content</strong> — the files you select or their Base64 output are never sent anywhere</li>
      <li><strong>Usage analytics</strong> — no tracking pixels, cookies, or third-party analytics (Google Analytics, Plausible, etc.)</li>
      <li><strong>Session logs</strong> — nothing is logged on any server</li>
    </ul>
    <p>All processing (file reading, validation, Base64 encoding, clipboard copy, download) happens <strong>locally via browser APIs</strong>. We have zero access to your data at any time.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the converter:</p>
    <ul>
      <li>You select an image file using the browser’s file input</li>
      <li>The <strong>File API</strong> and <strong>FileReader</strong> read and encode the file locally</li>
      <li>The resulting data URI is displayed in the browser — nothing is uploaded</li>
      <li>Clipboard copy and .txt download use native browser features</li>
    </ul>
    <p>No network requests are made except to load the static site itself (HTML, CSS, JS). After the page loads, the tool can function <strong>offline</strong>.</p>

    <h2>4. Cookies & Tracking Technologies</h2>
    <p>We use <strong>no cookies</strong>, localStorage (beyond temporary browser session behavior), sessionStorage, or any tracking mechanism. The site is <strong>stateless</strong> by design.</p>

    <h2>5. Third-Party Services</h2>
    <p>The site may load Bootstrap and Bootstrap Icons via public CDN for styling. These CDNs do not receive any user-specific data from our tool. No advertising, no embedded trackers, no external scripts that collect information.</p>

    <h2>6. Security & Responsibility</h2>
    <p>While we collect nothing, <em>your device security is your responsibility</em>. We recommend:</p>
    <ul>
      <li>Using up-to-date browsers</li>
      <li>Avoiding public/shared computers for sensitive images</li>
      <li>Being cautious when pasting Base64 strings into third-party services</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The tool is not directed to children under 13. We do not knowingly process data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may update this policy occasionally. Changes will appear here with a new effective date. Continued use constitutes acceptance of updates.</p>

    <h2>9. Contact</h2>
    <p>For questions about this policy, use the GitHub repository issues.</p>

    <p class="italic-note">By using this tool you acknowledge that <strong>no data is collected or shared</strong>. Your privacy is protected by design.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 850px;
    margin: 0 auto;
    padding-top: 2rem;
    padding-bottom: 5rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
    font-size: 0.9rem;
    color: var(--color-text-muted);
  }

  .breadcrumbs a {
    color: var(--brand-green);
    text-decoration: none;
    font-weight: 600;
    transition: opacity 0.2s;
  }

  .breadcrumbs a:hover {
    opacity: 0.8;
    text-decoration: underline;
  }

  /* Prose / Content Area */
  .prose {
    line-height: 1.8;
    color: var(--color-text-main);
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.9rem;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1rem;
  }

  .prose h1 {
    font-size: clamp(2rem, 5vw, 3rem);
    margin-bottom: 0.5rem;
    font-weight: 700;
  }

  .prose h2 {
    margin-top: 3rem;
    margin-bottom: 1.25rem;
    font-weight: 600;
    color: var(--brand-green);
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.5rem;
  }

  .prose p {
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1rem;
    margin-bottom: 2rem;
  }

  .prose ul li {
    padding-left: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin-top: 4rem;
    padding: 2rem;
    border-top: 1px dashed var(--glass-border);
  }

  /* Ensure images within posts match the glass theme */
  :global(.prose img) {
    max-width: 100%;
    border-radius: 20px;
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
    margin: 2rem 0;
  }
</style>