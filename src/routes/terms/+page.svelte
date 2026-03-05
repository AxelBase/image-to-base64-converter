<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Image to Base64 Converter</title>
  <meta name="description" content="Terms of use for the Image to Base64 Converter – free, client-side tool with no warranties or liability." />
  <meta property="og:title" content="Terms and Conditions | Image to Base64 Converter" />
  <meta property="og:description" content="Terms of use for the Image to Base64 Converter – free, client-side tool with no warranties or liability." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
</svelte:head>

<div class="container my-5 post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <span>Terms and Conditions</span>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: March 10, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Image to Base64 Converter</strong> (the “Service”), you agree to be bound by these Terms and Conditions. If you do not agree, you must not use the Service. The Service is provided free of charge, <strong>as is</strong>, by an independent developer.</p>

    <h2>2. Description of Service</h2>
    <p>The Service is a client-side web application that allows you to convert image files (PNG, JPEG, GIF, BMP ≤ 10 MB) to Base64 data URIs using your browser’s native APIs. <strong>No account is required</strong>. No data is uploaded, stored, or processed on any server.</p>

    <h2>3. License to Use</h2>
    <p>We grant you a limited, non-exclusive, non-transferable, revocable license to use the Service for personal, non-commercial purposes. You may not:</p>
    <ul>
      <li>Use the Service for any unlawful purpose</li>
      <li>Attempt to reverse-engineer, copy, or redistribute the source code except as permitted by open-source license (MIT)</li>
      <li>Use automated means to abuse or overload the static site</li>
      <li>Remove or alter any copyright or license notices</li>
    </ul>

    <h2>4. No Warranties</h2>
    <p>The Service is provided <strong>“as is” and “as available”</strong> without any warranties of any kind, express or implied, including but not limited to:</p>
    <ul>
      <li>Warranty of merchantability</li>
      <li>Fitness for a particular purpose</li>
      <li>Non-infringement</li>
      <li>Accuracy, reliability, or error-free operation</li>
    </ul>
    <p>We do not guarantee that the Base64 output will be uninterrupted, virus-free, or suitable for any specific use.</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of (or inability to use) the Service, even if advised of the possibility of such damages. This includes — but is not limited to — data loss, corruption of output, business interruption, or personal injury.</p>

    <h2>6. User Responsibility</h2>
    <p>You are solely responsible for:</p>
    <ul>
      <li>Any images you process</li>
      <li>Ensuring you have rights to convert and use the resulting Base64 strings</li>
      <li>Verifying the output before using it in production</li>
      <li>Protecting your device from malware or unauthorized access</li>
    </ul>

    <h2>7. Intellectual Property</h2>
    <p>The Service source code is released under the <strong>MIT License</strong>. You may use, modify, and distribute it in accordance with that license. All trademarks, if any, are property of their respective owners.</p>

    <h2>8. Termination</h2>
    <p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice or liability.</p>

    <h2>9. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the maintainer resides, without regard to conflict of law principles.</p>

    <h2>10. Changes to Terms</h2>
    <p>We may revise these Terms at any time. Continued use after changes constitutes acceptance.</p>

    <p class="italic-note">Use this free tool responsibly and at your own risk. Thank you for respecting our <strong>privacy-first</strong> and <strong>minimalist</strong> philosophy.</p>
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