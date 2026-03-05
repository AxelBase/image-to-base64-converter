<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  
  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  
  function toggleTheme() {
    const current = document.body.dataset.bsTheme;
    document.body.dataset.bsTheme = current === 'dark' ? 'light' : 'dark';
  }
  
  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }
  
  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-lg" style="max-width: 1200px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="logo-img me-2" />
        <span class="brand-text d-none d-md-inline">AxelBase</span>
      </a>

      <button class="theme-toggle" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi bi-sun-fill sun-icon"></i>
        <i class="bi bi-moon-stars-fill moon-icon"></i>
      </button>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li class="ms-2"><a class="btn btn-primary btn-bubbly px-4" href="{base}/blog">Blog</a></li>
    </ul>

    <button class="d-lg-none btn btn-link text-dark fs-3 p-0" aria-label="Menu">
      <i class="bi bi-list"></i>
    </button>
  </nav>
</header>

<main style="padding-top: 100px;">
  <slot />
</main>

<footer class="glass border-top py-4 mt-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center opacity-75 small">
    <p class="m-0">© {currentYear} AxelBase Image to Base64 Converter</p>
    <div class="d-flex gap-4">
      <a href="{base}/privacy" class="text-decoration-none color-current hover-green">Privacy Policy</a>
      <a href="{base}/terms" class="text-decoration-none color-current hover-green">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  /* Logo & Brand Styling */
  .logo-img { height: 35px; transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55); }
  .logo-group:hover .logo-img { transform: rotate(20deg) scale(1.2); }
  .brand-text { font-weight: 700; font-size: 1.3rem; color: var(--color-text-main); }
  
  /* Navbar Links */
  .nav-link-custom {
    color: var(--color-text-muted);
    font-weight: 600;
    text-decoration: none;
    padding: 8px 15px;
    border-radius: 20px;
    transition: all 0.3s;
  }
  .nav-link-custom:hover { color: var(--brand-green); background: rgba(255,255,255,0.3); }

  /* BMAC Button Styles */
  .bmac-button {
    background: var(--brand-green);
    font-size: 0.95rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: var(--color-accent-hover);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 143, 57, 0.2);
  }

  /* BMAC Dropdown Styles (Glassmorphism + Sample Logic) */
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 240px;
    border-radius: 16px;
    overflow: hidden;
    z-index: 1000;
  }
  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }
  .bmac-dropdown a:hover {
    background: rgba(255, 255, 255, 0.4);
    color: var(--brand-green);
    padding-left: 28px; /* Sample slide-in effect */
  }
  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--brand-green);
    font-size: 1.1rem;
  }
  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--brand-green);
    border-top: 1px solid rgba(0,0,0,0.05);
    justify-content: center !important;
  }

  /* Theme Toggle Styling */
  .theme-toggle {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    color: var(--color-text-main);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .sun-icon, .moon-icon { transition: transform 0.5s ease; position: absolute; }
  :global([data-bs-theme="light"]) .moon-icon { transform: translateY(40px); }
  :global([data-bs-theme="dark"]) .sun-icon { transform: translateY(-40px); }
  
  .color-current { color: inherit; }
  .hover-green:hover { color: var(--brand-green) !important; }
</style>