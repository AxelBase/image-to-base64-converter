<script>
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Introducing the Image to Base64 Converter', 
      description: 'Discover this fast, fully client-side utility that converts images to Base64 strings directly in your browser — no uploads, no servers, maximum privacy.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'How Client-Side Base64 Conversion Works', 
      description: 'A technical look at the browser File API, FileReader, and data URL generation that powers accurate, instant image-to-Base64 encoding without any network activity.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Getting Started: Converting Your First Image', 
      description: 'Simple step-by-step instructions to select an image, validate file type and size (up to 10 MB), convert it, and handle the resulting Base64 string.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Understanding the Base64 Output Format', 
      description: 'Explaining the full data URI structure (data:image/...;base64,...), MIME type prefixes, and how to use the encoded string in HTML, CSS, or JavaScript.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Performance Benefits and Trade-offs of Base64 Images', 
      description: 'Why embedding small Base64 images reduces HTTP requests, but larger ones increase page weight by ~33% — when to use data URLs and when to avoid them.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Best Practices for Embedding Base64 in Web Projects', 
      description: 'Guidelines for optimal use: limit to small icons/sprites, combine with compression, test on mobile, and balance speed vs. file size overhead.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Common Use Cases and Real-World Applications', 
      description: 'Practical scenarios including offline apps, email templates, single-file HTML demos, CSS sprites, and reducing requests for favicons or tiny assets.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase Insights</title>
  <meta name="description" content="Articles and guides about using AxelBase for fast, private, client-side image to Base64 conversion." />
</svelte:head>

<div class="container py-5 blog-index">
  <header class="blog-header text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-3 fw-bold text-gradient mb-3">
      <i class="bi bi-journal-bookmark-fill me-2"></i>AxelBase Insights
    </h1>
    <p class="lead text-muted mx-auto" style="max-width: 700px;">
      Explore technical breakdowns and guides on browser-native image processing. 
      Learn to optimize your web projects with efficient encoding.
    </p>
    <div class="mt-4">
      <a href="{base}/" class="btn btn-primary btn-bubbly px-4 shadow-sm">
        <i class="bi bi-arrow-left me-2"></i>Back to Converter
      </a>
    </div>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 20, delay: i * 100, duration: 800 }}>
        <a href="{base}{post.href}" class="glass glass-card post-card d-block text-decoration-none h-100">
          <div class="card-body p-4 d-flex flex-column h-100">
            <div class="icon-box mb-3 text-gradient">
              <i class="bi {post.icon} fs-2"></i>
            </div>
            <h2 class="post-title h4 fw-bold mb-3">{post.title}</h2>
            <p class="post-description text-muted flex-grow-1 small">
              {post.description}
            </p>
            <div class="read-more mt-3 fw-bold text-primary">
              Read Article <i class="bi bi-arrow-right ms-1"></i>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    margin-top: 60px; /* Space for fixed nav */
  }

  /* Grid Layout */
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 2rem;
  }

  /* Card Styling (Glassmorphism) */
  .post-card {
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    border: 1px solid var(--glass-border);
    position: relative;
    overflow: hidden;
  }

  .post-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; width: 100%; height: 4px;
    background: var(--brand-green);
    opacity: 0;
    transition: opacity 0.3s;
  }

  .post-card:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 143, 57, 0.1) !important;
  }

  .post-card:hover::before {
    opacity: 1;
  }

  .icon-box {
    display: inline-block;
    padding: 10px;
    background: rgba(0, 143, 57, 0.05);
    border-radius: 12px;
  }

  .post-title {
    color: var(--color-text-main);
    line-height: 1.3;
    transition: color 0.3s;
  }

  .post-card:hover .post-title {
    color: var(--brand-green);
  }

  .read-more i {
    transition: transform 0.3s ease;
  }

  .post-card:hover .read-more i {
    transform: translateX(5px);
  }

  /* Gradient Text Helper */
  .text-gradient {
    background: linear-gradient(45deg, var(--brand-green), #00bf4c);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  /* Responsive Adjustments */
  @media (max-width: 768px) {
    .posts-grid {
      grid-template-columns: 1fr;
    }
    
    .blog-header h1 {
      font-size: 2.2rem;
    }
  }
</style>