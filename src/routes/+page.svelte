<script>
  import { base } from "$app/paths";
  import { fade, fly, slide, scale } from 'svelte/transition';
  import { copyToClipboard, downloadImage, downloadZip } from "$lib/converter.js";

  // --- State Management ---
  let files = [];
  let results = [];
  let worker;
  let compress = false;
  let current = 0;

  function initWorker() {
    if (worker) worker.terminate();
    worker = new Worker(new URL("$lib/converter-worker.js", import.meta.url), { type: "module" });
    
    worker.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === "progress") {
        results[current].progress = msg.progress;
      }
      if (msg.type === "done") {
        results[current].raw = msg.raw;
        results[current].dataUrl = msg.dataUrl;
        results[current].progress = 100;
        processNext();
      }
    };
  }

  function processNext() {
    current++;
    if (current < files.length) {
      worker.postMessage({ file: files[current], compress });
    }
  }

  function handleFiles(list) {
    if (!list || !list.length) return;
    files = [...list];
    results = files.map(f => ({
      name: f.name,
      preview: URL.createObjectURL(f),
      progress: 0,
      raw: "",
      dataUrl: ""
    }));
    current = 0;
    initWorker();
    worker.postMessage({ file: files[0], compress });
  }

  const onInput = (e) => handleFiles(e.target.files);
  const onDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };
  const drag = (e) => e.preventDefault();

  function copyRaw(i) {
    copyToClipboard(results[i].raw);
  }

  function downloadImg(i) {
    const safe = results[i].name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    downloadImage(results[i].dataUrl, `${safe}.png`);
  }

  /* --- Base64 Decoder Logic --- */
  let inputBase64 = "";
  let convertedImage = "";
  let decodeError = false;

  function detectMime(base64) {
    if (base64.startsWith("iVBOR")) return "image/png";
    if (base64.startsWith("/9j/")) return "image/jpeg";
    if (base64.startsWith("R0lGOD")) return "image/gif";
    if (base64.startsWith("UklGR")) return "image/webp";
    return "image/png";
  }

  function convertBase64() {
    decodeError = false;
    let str = inputBase64.trim();
    if (!str) { convertedImage = ""; return; }
    if (str.length > 13500000) { handleDecodeError(); return; }

    try {
      str = str.replace(/\s+/g, "");
      if (str.startsWith("data:image")) {
        convertedImage = str;
      } else {
        const mime = detectMime(str);
        convertedImage = `data:${mime};base64,${str}`;
      }
    } catch {
      handleDecodeError();
    }
  }

  function handleDecodeError() {
    decodeError = true;
    convertedImage = "";
  }
</script>

<svelte:head>
  <title>Image to Base64 Converter – Fast, Private, Client-Side</title>
  <meta name="description" content="Convert PNG, JPEG, GIF & BMP images to Base64 data URIs instantly in your browser. No upload, no tracking, offline capable. Max 10 MB, copy or download results." />
  <meta name="keywords" content="base64 converter, image to base64, data uri, client-side base64, offline image encoder, privacy first base64 tool" />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:title" content="Image to Base64 Converter – Instant, Private, No Upload" />
  <meta property="og:description" content="Free online tool to convert images to Base64 strings entirely in-browser. Perfect for developers embedding icons, favicons, and small assets without extra requests." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Image to Base64 Converter – Fast & Private" />
  <meta name="twitter:description" content="Convert images to Base64 locally in your browser. No server, no tracking, works offline." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Canonical -->
  <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="container py-5">
  <section class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-3 fw-bold text-gradient mb-3">AxelBase Converter</h1>
    <p class="lead text-muted mx-auto" style="max-width: 600px;">
      Privacy-first, lightning-fast Image ⇄ Base64 conversion. 
      Processed locally in your browser—your data never leaves your device.
    </p>
  </section>

  <section class="row justify-content-center mb-5">
    <div class="col-lg-10">
      <div class="performance-note mb-4 px-3 py-2 rounded-4 text-center" in:fade={{ delay: 500 }}>
        <i class="bi bi-info-circle-fill me-2"></i>
      <div class="performance-note mb-4 px-3 py-2 rounded-4 text-center" in:fade={{ delay: 500 }}>
        <i class="bi bi-info-circle-fill me-2"></i>
        <span>Conversion to base64 involves millions of characters. As this site is static and runs completely in-browser with no servers, it might take some time to load; uploading multiple images will induce lag.</span>
      </div>
      </div>

      <div 
        class="glass-card glass text-center mb-4 p-0 overflow-hidden" 
        in:fly={{ y: 30, duration: 800 }}
        on:dragover={drag}
        on:drop={onDrop}
        role="button"
        tabindex="0"
        aria-label="Upload images"
      >
        <div class="drop-zone py-5 px-4">
          <i class="bi bi-clouds-fill fs-1 mb-3 d-block text-gradient"></i>
          <h2 class="h4 fw-bold">Drop your images here</h2>
          <p class="text-muted mb-4">or click to browse local files</p>
          <input type="file" multiple accept="image/*" on:change={onInput} class="file-hidden" aria-label="Choose image files" />
          
          <div class="controls-overlay d-flex flex-wrap justify-content-center gap-4 mt-2">
            <label class="d-flex align-items-center gap-2 cursor-pointer user-select-none">
              <input type="checkbox" bind:checked={compress} class="form-check-input custom-check">
              <span class="fw-semibold">Optimization Mode</span>
            </label>

            {#if results.length > 0}
              <button 
                class="btn btn-primary btn-bubbly shadow-sm" 
                on:click|stopPropagation={() => downloadZip(results)}
                in:scale
              >
                <i class="bi bi-file-earmark-zip-fill me-2"></i> Download All (ZIP)
              </button>
            {/if}
          </div>
        </div>
      </div>

      <div class="row g-4">
        {#each results as r, i (r.name + i)}
          <div class="col-md-6" transition:scale={{ duration: 400, start: 0.95 }}>
            <div class="glass glass-card p-3 h-100 result-item">
              <div class="d-flex gap-3 align-items-center">
                <div class="preview-wrapper">
                  <img src={r.preview} alt="Thumbnail of {r.name}" class="rounded-4 shadow-sm" />
                </div>
                <div class="flex-grow-1 overflow-hidden">
                  <p class="mb-1 fw-bold text-truncate">{r.name}</p>
                  <div class="progress rounded-pill bg-light-subtle" style="height: 8px;">
                    <div class="progress-bar progress-bar-animated bg-success" style="width: {r.progress}%; transition: width 0.3s ease;"></div>
                  </div>
                </div>
              </div>

              {#if r.raw}
                <div class="mt-3" transition:slide>
                  <div class="d-flex gap-2 mb-2">
                    <button class="btn btn-sm btn-outline-success rounded-pill flex-grow-1 fw-semibold" on:click={() => copyRaw(i)}>
                      <i class="bi bi-clipboard-check me-1"></i> Copy Base64
                    </button>
                    <button 
                        class="btn btn-sm btn-outline-dark rounded-pill px-3" 
                        on:click={() => downloadImg(i)}
                        aria-label="Download {r.name}"
                        title="Download Image"
                    >
                      <i class="bi bi-download"></i>
                    </button>
                  </div>
                  <textarea class="form-control bg-transparent text-muted small glass-textarea" rows="2" readonly>{r.dataUrl}</textarea>
                </div>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="row justify-content-center mt-5 pt-5">
    <div class="col-lg-10">
            <div class="performance-note mb-4 px-3 py-2 rounded-4 text-center" in:fade={{ delay: 500 }}>
        <i class="bi bi-info-circle-fill me-2"></i>
        <span>This is a lightweight Base64 Image Decoder; as such, certain large Base64 encoded images will be omitted.</span>
      </div>
      <div class="glass glass-card p-4 p-md-5" in:fly={{ y: 30, duration: 800, delay: 200 }}>
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="icon-circle bg-primary text-white">
            <i class="bi bi-code-square"></i>
          </div>
          <h3 class="fw-bold m-0">Base64 to Image Decoder</h3>
        </div>
        
        <textarea class="form-control glass-input mb-3" rows="5" placeholder="Paste Base64 string here..." bind:value={inputBase64}></textarea>
        
        <button class="btn btn-primary btn-bubbly w-100 py-3 fs-5 shadow" on:click={convertBase64}>
          <i class="bi bi-magic me-2"></i> Decode into Image
        </button>
        
        {#if decodeError}
          <div class="mt-4 p-3 rounded-4 border border-warning bg-warning bg-opacity-10 text-center" transition:fade>
            <i class="bi bi-exclamation-triangle-fill text-warning fs-4 d-block mb-2"></i>
            <p class="m-0 small fw-semibold text-warning-emphasis">
              Please ensure your strings are valid. NOTE. This is a lightweight Base64 Image Decoder; as such, certain large Base64 encoded images will be omitted.
            </p>
          </div>
        {/if}

        {#if convertedImage}
          <div class="mt-5 text-center" transition:fade>
            <h4 class="h6 text-muted text-uppercase fw-bold mb-3">Preview Decoded Image</h4>
            <div class="decoded-preview-container p-2 glass rounded-5 d-inline-block shadow-lg">
               <img src={convertedImage} alt="Decoded result" class="img-fluid rounded-4" style="max-height: 500px;" on:error={handleDecodeError} />
            </div>
          </div>
        {/if}
      </div>
    </div>
  </section>

  <div class="mt-5 space-y">

    <section id="about" class="py-5" in:fade={{ delay: 300 }}>
      <div class="glass glass-card p-4 p-md-5">
        <h2 class="fw-bold mb-3 text-gradient">About the Image to Base64 Converter</h2>
        <p class="fs-5 text-muted leading-relaxed">
          The Image to Base64 Converter is a fast, 100% client-side web utility created for developers, designers, content creators, and anyone who needs to embed small images directly into HTML, CSS, JavaScript, email templates, or single-file documents — without ever uploading files to a server.
        </p>
        <p class="text-muted mt-3">
          Built as a static site with SvelteKit and deployed on GitHub Pages, the tool runs entirely in your browser using native Web APIs (File API + FileReader). This means your images never leave your device. No servers, no tracking, no analytics, no cookies, no localStorage persistence — just pure, private, instant conversion.
        </p>
        <p class="text-muted mt-3">
          We intentionally keep the feature set minimal and focused: select one image (PNG, JPEG, GIF, BMP), automatic validation (file type + ≤10 MB size), one-click conversion to full data URI (with correct MIME prefix), copy to clipboard, and download as .txt. The interface is clean, responsive, and works offline after the first load.
        </p>
        <p class="text-muted mt-3">
          Why Base64? For tiny assets (icons, favicons, arrows, spinners, logos under ~50 KB), embedding as data URLs eliminates extra HTTP requests, improves perceived load time on first visits, and makes prototypes, offline demos, email HTML, and portable HTML files truly self-contained. Larger images stay external — the converter helps you decide quickly by showing exact string length and size overhead (~33% increase).
        </p>
        <p class="text-muted mt-3">
          Privacy was the top priority from day one. Because nothing is sent anywhere, the tool is ideal for sensitive screenshots, proprietary icons, or work on air-gapped machines. It also performs extremely fast — most conversions finish in under one second even on mid-range devices.
        </p>
        <p class="text-muted mt-3">
          This project aligns with the growing movement toward lightweight, tracker-free, open-source web tools. The source code is MIT-licensed on GitHub, so you can fork, audit, or host your own version. Whether you're optimizing a landing page, building an email newsletter, creating educational content, or just experimenting, this converter gives you speed, control, and peace of mind — all without compromise.
        </p>
        <p class="text-muted mt-4 fw-semibold">
          Welcome to browsing and converting — privately, instantly, and offline-capable.
        </p>
      </div>
    </section>

    <section id="how-to-use" class="py-5" in:fade={{ delay: 400 }}>
      <div class="glass glass-card p-4 p-md-5">
        <h2 class="fw-bold mb-3 text-gradient">How to Use the Converter</h2>
        <p class="text-muted mb-4">
          Getting your first Base64 string takes less than 30 seconds. Follow these simple steps — everything happens locally in your browser.
        </p>
        <div class="row g-4 mt-2">
          <div class="col-md-4">
            <div class="step-card">
              <span class="step-num">01</span>
              <h5>Select Image</h5>
              <p class="small text-muted">
                Click the file input field or drag & drop your image. Only PNG, JPEG, GIF, and BMP files are accepted (max 10 MB). As soon as you choose a file, the tool shows the name and size in KB and checks validity automatically. If the file type is unsupported or too large, a clear error message appears and conversion is blocked.
              </p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="step-card">
              <span class="step-num">02</span>
              <h5>Convert</h5>
              <p class="small text-muted">
                Once a valid image is loaded, click the prominent “Convert to Base64” button. The browser reads the file using the native FileReader API and generates the complete data URI string (e.g., data:image/png;base64,iVBORw0KGgo…). The process is usually complete in under one second. The full string appears in a large, scrollable, monospaced textarea.
              </p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="step-card">
              <span class="step-num">03</span>
              <h5>Copy or Download</h5>
              <p class="small text-muted">
                Use the “Copy to Clipboard” button for instant pasting into your code editor (a success message confirms it worked). Or click “Download as .txt” to save the exact string for later. Paste the data URI directly into an img tag, CSS background-image, or JavaScript Image object — it works immediately in any modern browser.
              </p>
            </div>
          </div>
        </div>
        <p class="text-muted mt-4 small">
          Tip: For best results, use small images (50 KB) to keep the string length manageable and maximize performance gains. Test the output by pasting it into a blank HTML file and opening it in your browser.
        </p>
      </div>
    </section>

    <section id="faq" class="py-5 mb-5" in:fade={{ delay: 500 }}>
      <div class="glass glass-card p-4 p-md-5">
        <h2 class="fw-bold mb-4 text-gradient">Frequently Asked Questions</h2>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Is my image uploaded to any server?</h6>
          <p class="text-muted">No. The entire conversion happens inside your browser using native JavaScript APIs. Your file never leaves your device — zero network requests are made after the initial page load.</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Which image formats are supported?</h6>
          <p class="text-muted">PNG, JPEG (.jpg/.jpeg), GIF (static or animated), and BMP. The tool automatically detects the format and includes the correct MIME type in the data URI (e.g., data:image/png;base64,…).</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">What is the maximum file size?</h6>
          <p class="text-muted">10 megabytes. Larger files are rejected with a friendly error message to prevent slowdowns or memory issues on lower-end devices.</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Does it work offline?</h6>
          <p class="text-muted">Yes — after the first visit, the site can be used fully offline because it is a static site with no server dependencies. Perfect for air-gapped environments or travel.</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Why does the Base64 string look longer than the original file?</h6>
          <p class="text-muted">Base64 encoding increases size by ~33% because it converts binary data to text using only 64 safe characters. That’s normal and expected — the benefit comes from eliminating extra HTTP requests for small assets.</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Can I use the Base64 string in email or CSS?</h6>
          <p class="text-muted">Yes. It works perfectly in HTML tags, CSS background-image, email templates (most clients support data URIs), and JavaScript. For best performance, keep embedded images small.</p>
        </div>

        <div class="faq-item mb-4">
          <h6 class="fw-bold mb-2">Is the tool free and open-source?</h6>
          <p class="text-muted">Completely free, no ads, no sign-up. The source code is MIT-licensed on GitHub — feel free to fork, audit, or self-host.</p>
        </div>

        <div class="faq-item">
          <h6 class="fw-bold mb-2">Does it track me or use cookies?</h6>
          <p class="text-muted">No tracking, no cookies, no analytics, no localStorage persistence. The site is stateless and privacy-first by design.</p>
        </div>
      </div>
    </section>

  </div>

</div>

<style>
  .performance-note {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid var(--glass-border);
    font-size: 0.85rem;
    color: var(--color-text-muted);
    backdrop-filter: blur(5px);
  }

  .drop-zone {
    position: relative;
    border: 2px dashed var(--brand-green);
    border-radius: 30px;
    margin: 15px;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  .drop-zone:hover {
    border-color: var(--color-accent-hover);
    background: rgba(255,255,255,0.2);
    transform: scale(0.99);
  }

  .file-hidden {
    position: absolute;
    top:0;
    left:0;
    width:100%;
    height:100%;
    opacity:0;
    cursor:pointer;
    z-index:1;
  }

  .controls-overlay { position: relative; z-index:10; }

  .glass-input,.glass-textarea{
    background: rgba(255,255,255,0.15)!important;
    border:1px solid var(--glass-border)!important;
    color:var(--color-text-main)!important;
    border-radius:20px;
    backdrop-filter:blur(5px);
  }

  .custom-check{
    width:1.2em;
    height:1.2em;
    border-radius:6px!important;
    border:2px solid var(--brand-green)!important;
    cursor:pointer;
  }

  .preview-wrapper img{
    width:70px;
    height:70px;
    object-fit:cover;
    border:2px solid var(--glass-border);
  }

  .result-item{ transition: transform 0.3s ease; }

  .icon-circle{
    width:50px;
    height:50px;
    border-radius:15px;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:1.5rem;
    box-shadow:0 10px 20px rgba(0,0,0,0.1);
  }

  .cursor-pointer{ cursor:pointer; }

  .step-card {
    position: relative;
    padding: 20px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 20px;
    border: 1px solid var(--glass-border);
    height: 100%;
  }

  .step-num {
    font-weight: 900;
    font-size: 2.5rem;
    opacity: 0.1;
    position: absolute;
    top: 5px;
    right: 15px;
  }
</style>