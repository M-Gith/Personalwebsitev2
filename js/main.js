(() => {
  'use strict';

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];

  const blogData = window.PORTFOLIO_BLOG || { categories: ['All'], posts: [] };
  const blogCategories = Array.isArray(blogData.categories)
    ? blogData.categories
    : ['All'];
  const allBlogPosts = Array.isArray(blogData.posts) ? blogData.posts : [];

  // Shared navigation & sections
  const projectsGrid = document.getElementById('projects-grid');
  const blogCategoriesEl = document.getElementById('blog-categories');
  const blogGrid = document.getElementById('blog-grid');
  const navButtons = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sectionTriggers = Array.from(document.querySelectorAll('[data-section-trigger]'));
  const sections = {
    projects: document.getElementById('section-projects'),
    blog: document.getElementById('section-blog'),
    resume: document.getElementById('section-resume'),
    contact: document.getElementById('section-contact')
  };

  // Project modal elements
  const projectModalBackdrop = document.getElementById('project-modal-backdrop');
  const projectModalDialog = document.getElementById('project-modal');
  const projectModalCloseBtn = document.getElementById('modal-close-btn');
  const projectModalPrevBtn = document.getElementById('modal-prev-btn');
  const projectModalNextBtn = document.getElementById('modal-next-btn');
  const projectModalCounter = document.getElementById('modal-counter');

  const modalOrganization = document.getElementById('modal-organization');
  const modalPeriod = document.getElementById('modal-period');
  const modalTitle = document.getElementById('modal-title');
  const modalRole = document.getElementById('modal-role');
  const modalContext = document.getElementById('modal-context');
  const modalTimeline = document.getElementById('modal-timeline');
  const modalOverview = document.getElementById('modal-overview');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTechStack = document.getElementById('modal-tech-stack');
  const modalNote = document.getElementById('modal-note');
  const modalLinks = document.getElementById('modal-links');

  // Blog modal elements
  const blogModalBackdrop = document.getElementById('blog-modal-backdrop');
  const blogModalDialog = document.getElementById('blog-modal');
  const blogModalCloseBtn = document.getElementById('blog-modal-close-btn');
  const blogModalPrevBtn = document.getElementById('blog-modal-prev-btn');
  const blogModalNextBtn = document.getElementById('blog-modal-next-btn');
  const blogModalCounter = document.getElementById('blog-modal-counter');

  const blogModalCategory = document.getElementById('blog-modal-category');
  const blogModalDate = document.getElementById('blog-modal-date');
  const blogModalReadtime = document.getElementById('blog-modal-readtime');
  const blogModalTitle = document.getElementById('blog-modal-title');
  const blogModalSummary = document.getElementById('blog-modal-summary');
  const blogModalContent = document.getElementById('blog-modal-content');
  const blogModalTags = document.getElementById('blog-modal-tags');
  const blogModalCategoryBadge = document.getElementById('blog-modal-category-badge');

  // Image lightbox elements
  const imageLightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  // Contact elements
  const copyButtons = Array.from(document.querySelectorAll('.copy-btn[data-copy]'));
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');

  // State
  let activeProjectIndex = -1;
  let activeBlogCategory = blogCategories[0] || 'All';
  let filteredBlogPosts = [];
  let activeBlogIndex = -1;
  let activeModalType = null; // 'project' | 'blog' | null
  let isLightboxOpen = false;
  let lastFocusedTrigger = null;
  let lastLightboxTrigger = null;
  let closeTimerId = null;
  let lightboxTimerId = null;

  /* ========================================================================
     Projects Rendering & Modal
     ======================================================================== */

  function renderProjectCards() {
    if (!projectsGrid) return;

    const fragment = document.createDocumentFragment();

    projects.forEach((project, index) => {
      const slot = document.createElement('article');
      slot.className = 'project-card-slot';
      slot.setAttribute('role', 'listitem');

      const card = document.createElement('button');
      card.type = 'button';
      card.id = `project-card-${project.id}`;
      card.className = 'project-card';
      card.dataset.projectIndex = String(index);
      card.setAttribute(
        'aria-label',
        `${project.organization} — ${project.title}. Open project details`
      );
      card.setAttribute('aria-haspopup', 'dialog');

      const heading = document.createElement('div');
      heading.className = 'project-card__heading';

      const orgSpan = document.createElement('span');
      orgSpan.className = 'project-card__org';
      orgSpan.textContent = project.organization;

      const dashSpan = document.createElement('span');
      dashSpan.className = 'project-card__dash';
      dashSpan.setAttribute('aria-hidden', 'true');
      dashSpan.textContent = '-';

      const titleSpan = document.createElement('span');
      titleSpan.className = 'project-card__title';
      const titleLines =
        Array.isArray(project.cardTitleLines) && project.cardTitleLines.length > 0
          ? project.cardTitleLines
          : [project.title];

      titleLines.forEach((line) => {
        const lineSpan = document.createElement('span');
        lineSpan.className = 'project-card__title-line';
        lineSpan.textContent = line;
        titleSpan.appendChild(lineSpan);
      });

      heading.append(orgSpan, dashSpan, titleSpan);

      const preview = document.createElement('div');
      preview.className = 'project-card__preview';

      const summary = document.createElement('p');
      summary.className = 'project-card__summary';
      summary.textContent = project.summary;
      preview.appendChild(summary);

      if (Array.isArray(project.techStack) && project.techStack.length > 0) {
        const tagsList = document.createElement('ul');
        tagsList.className = 'project-card__tags';
        tagsList.setAttribute('aria-label', 'Key technologies');

        project.techStack.slice(0, 3).forEach((tech) => {
          const tag = document.createElement('li');
          tag.className = 'project-card__tag';
          tag.textContent = tech;
          tagsList.appendChild(tag);
        });

        preview.appendChild(tagsList);
      }

      const cta = document.createElement('span');
      cta.className = 'project-card__cta';
      cta.innerHTML =
        'View details <span class="project-card__cta-arrow" aria-hidden="true">&rarr;</span>';
      preview.appendChild(cta);

      card.append(heading, preview);
      card.addEventListener('click', () => openProjectModal(index, card));

      slot.appendChild(card);
      fragment.appendChild(slot);
    });

    projectsGrid.innerHTML = '';
    projectsGrid.appendChild(fragment);
  }

  function populateProjectModal(index) {
    const project = projects[index];
    if (!project) return;

    activeProjectIndex = index;

    modalOrganization.textContent = project.organization;
    modalPeriod.textContent = project.period || '';
    modalTitle.textContent = project.title;
    modalRole.textContent = project.role || 'Software Developer';
    modalContext.textContent = project.context || project.organization;
    modalTimeline.textContent = project.period || '—';
    modalOverview.textContent = project.overview || project.summary || '';

    modalHighlights.innerHTML = '';
    (project.highlights || []).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTechStack.innerHTML = '';
    (project.techStack || []).forEach((tech) => {
      const li = document.createElement('li');
      li.className = 'modal-tech-item';
      li.textContent = tech;
      modalTechStack.appendChild(li);
    });

    if (project.note) {
      modalNote.textContent = project.note;
      modalNote.hidden = false;
    } else {
      modalNote.textContent = '';
      modalNote.hidden = true;
    }

    modalLinks.innerHTML = '';
    let hasLinks = false;

    if (project.links && project.links.live) {
      const liveLink = document.createElement('a');
      liveLink.className = 'modal-action-link';
      liveLink.href = project.links.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.textContent = 'Live Demo ↗';
      modalLinks.appendChild(liveLink);
      hasLinks = true;
    }

    if (project.links && project.links.github) {
      const repoLink = document.createElement('a');
      repoLink.className = hasLinks
        ? 'modal-action-link modal-action-link--secondary'
        : 'modal-action-link';
      repoLink.href = project.links.github;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = 'GitHub ↗';
      modalLinks.appendChild(repoLink);
      hasLinks = true;
    }

    if (!hasLinks) {
      const privateBadge = document.createElement('span');
      privateBadge.className = 'modal-private-badge';
      privateBadge.textContent = 'Private / Internal Project';
      modalLinks.appendChild(privateBadge);
    }

    projectModalCounter.textContent = `${index + 1} / ${projects.length}`;

    const bodyEl = projectModalDialog.querySelector('.modal-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function openProjectModal(index, triggerEl) {
    if (index < 0 || index >= projects.length) return;
    if (closeTimerId) {
      window.clearTimeout(closeTimerId);
      closeTimerId = null;
    }

    lastFocusedTrigger = triggerEl || document.activeElement;
    activeModalType = 'project';
    populateProjectModal(index);

    projectModalBackdrop.hidden = false;
    projectModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    window.requestAnimationFrame(() => {
      projectModalBackdrop.classList.add('is-open');
      projectModalCloseBtn.focus();
    });
  }

  function stepProject(delta) {
    if (projects.length <= 1 || activeProjectIndex === -1) return;
    const nextIndex = (activeProjectIndex + delta + projects.length) % projects.length;
    populateProjectModal(nextIndex);
    const nextCard = document.getElementById(`project-card-${projects[nextIndex].id}`);
    if (nextCard) lastFocusedTrigger = nextCard;
  }

  /* ========================================================================
     Blog Categories, Cards & Modal
     ======================================================================== */

  function renderBlogCategories() {
    if (!blogCategoriesEl) return;

    const fragment = document.createDocumentFragment();

    blogCategories.forEach((category, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'blog-category-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.innerHTML = '&bull;';
        fragment.appendChild(sep);
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'blog-category-btn';
      btn.dataset.category = category;
      btn.dataset.text = category;
      btn.setAttribute('role', 'tab');
      const isActive = category === activeBlogCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.textContent = category;

      btn.addEventListener('click', () => {
        activeBlogCategory = category;
        updateActiveCategoryButton();
        renderBlogCards();
      });

      fragment.appendChild(btn);
    });

    blogCategoriesEl.innerHTML = '';
    blogCategoriesEl.appendChild(fragment);
  }

  function updateActiveCategoryButton() {
    if (!blogCategoriesEl) return;
    const buttons = blogCategoriesEl.querySelectorAll('.blog-category-btn');
    buttons.forEach((btn) => {
      const isActive = btn.dataset.category === activeBlogCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderBlogCards() {
    if (!blogGrid) return;

    filteredBlogPosts =
      activeBlogCategory === 'All'
        ? allBlogPosts
        : allBlogPosts.filter((post) => post.category === activeBlogCategory);

    if (filteredBlogPosts.length === 0) {
      blogGrid.innerHTML =
        '<p class="blog-empty">No posts in this category yet.</p>';
      return;
    }

    const fragment = document.createDocumentFragment();

    filteredBlogPosts.forEach((post, index) => {
      const slot = document.createElement('article');
      slot.className = 'blog-card-slot';
      slot.setAttribute('role', 'listitem');

      const card = document.createElement('button');
      card.type = 'button';
      card.id = `blog-card-${post.id}`;
      card.className = 'blog-card';
      card.setAttribute('aria-label', `${post.title}. Read blog post`);
      card.setAttribute('aria-haspopup', 'dialog');

      const title = document.createElement('h2');
      title.className = 'blog-card__title';
      title.textContent = post.title;

      const preview = document.createElement('div');
      preview.className = 'blog-card__preview';

      const meta = document.createElement('span');
      meta.className = 'blog-card__meta';
      meta.textContent = [post.category, post.date, post.readTime]
        .filter(Boolean)
        .join(' · ');

      const summary = document.createElement('p');
      summary.className = 'blog-card__summary';
      summary.textContent = post.summary;

      const cta = document.createElement('span');
      cta.className = 'blog-card__cta';
      cta.innerHTML =
        'Read post <span class="project-card__cta-arrow" aria-hidden="true">&rarr;</span>';

      preview.append(meta, summary, cta);
      card.append(title, preview);
      card.addEventListener('click', () => openBlogModal(index, card));

      slot.appendChild(card);
      fragment.appendChild(slot);
    });

    blogGrid.innerHTML = '';
    blogGrid.appendChild(fragment);
  }

  /**
   * Append text with inline **bold** and *italic* formatting safely via DOM nodes.
   */
  function appendInlineMarkdown(parent, text) {
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else {
        const em = document.createElement('em');
        em.textContent = token.slice(1, -1);
        parent.appendChild(em);
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  /**
   * Extract one or more Markdown or HTML images from an image-only line.
   */
  function parseImageLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return null;

    const mdMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (mdMatch) {
      return [{ alt: mdMatch[1].trim(), src: mdMatch[2].trim() }];
    }

    if (trimmed.startsWith('<img')) {
      const images = [];
      const imgRegex = /<img\b[^>]*>/gi;
      const stripped = trimmed.replace(imgRegex, '').trim();
      if (stripped !== '') return null;

      let tagMatch;
      while ((tagMatch = imgRegex.exec(trimmed)) !== null) {
        const tag = tagMatch[0];
        const srcMatch = tag.match(/\bsrc=["']([^"']+)["']/i);
        const altMatch = tag.match(/\balt=["']([^"']*)["']/i);
        if (srcMatch) {
          images.push({
            src: srcMatch[1].trim(),
            alt: altMatch ? altMatch[1].trim() : ''
          });
        }
      }
      return images.length > 0 ? images : null;
    }

    return null;
  }

  function createImageFigure(imgData) {
    const figure = document.createElement('figure');
    figure.className = 'blog-figure';

    const img = document.createElement('img');
    img.className = 'blog-figure__img';
    img.src = imgData.src;
    img.alt = imgData.alt || 'Blog image';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Enlarge image: ${img.alt}`);

    img.addEventListener('click', () => openImageLightbox(img.src, img.alt, img));
    img.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openImageLightbox(img.src, img.alt, img);
      }
    });

    figure.appendChild(img);
    return figure;
  }

  /**
   * Render Markdown text (headings, paragraphs, lists, quotes, dividers, images)
   * safely into a DocumentFragment.
   */
  function renderMarkdownToFragment(markdown) {
    const fragment = document.createDocumentFragment();
    const lines = markdown.replace(/\r\n/g, '\n').split('\n');
    let i = 0;

    while (i < lines.length) {
      const rawLine = lines[i];
      const line = rawLine.trim();

      if (!line) {
        i += 1;
        continue;
      }

      // Horizontal rule
      if (/^-{3,}$/.test(line)) {
        const hr = document.createElement('hr');
        hr.className = 'blog-divider';
        fragment.appendChild(hr);
        i += 1;
        continue;
      }

      // Headings (#, ##, ###)
      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const headingEl = document.createElement(level <= 2 ? 'h3' : 'h4');
        appendInlineMarkdown(headingEl, headingMatch[2].trim());
        fragment.appendChild(headingEl);
        i += 1;
        continue;
      }

      // Blockquote (> ...)
      if (line.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        const blockquote = document.createElement('blockquote');
        blockquote.className = 'blog-quote';
        appendInlineMarkdown(blockquote, quoteLines.join(' '));
        fragment.appendChild(blockquote);
        continue;
      }

      // Image line(s) — group consecutive image lines into a 2-column grid
      const firstLineImages = parseImageLine(line);
      if (firstLineImages) {
        const collected = [...firstLineImages];
        i += 1;
        while (i < lines.length) {
          const nextImages = parseImageLine(lines[i]);
          if (!nextImages) break;
          collected.push(...nextImages);
          i += 1;
        }

        if (collected.length > 1) {
          const grid = document.createElement('div');
          grid.className = 'blog-figure-grid';
          collected.forEach((imgData) => grid.appendChild(createImageFigure(imgData)));
          fragment.appendChild(grid);
        } else {
          fragment.appendChild(createImageFigure(collected[0]));
        }
        continue;
      }

      // Unordered list (- ... or * ...)
      if (/^[-*]\s+/.test(line)) {
        const ul = document.createElement('ul');
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          const li = document.createElement('li');
          appendInlineMarkdown(li, lines[i].trim().replace(/^[-*]\s+/, ''));
          ul.appendChild(li);
          i += 1;
        }
        fragment.appendChild(ul);
        continue;
      }

      // Ordered list (1. ...)
      if (/^\d+\.\s+/.test(line)) {
        const ol = document.createElement('ol');
        const firstNumMatch = line.match(/^(\d+)\.\s+/);
        if (firstNumMatch && Number(firstNumMatch[1]) > 1) {
          ol.start = Number(firstNumMatch[1]);
        }
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          const li = document.createElement('li');
          appendInlineMarkdown(li, lines[i].trim().replace(/^\d+\.\s+/, ''));
          ol.appendChild(li);
          i += 1;
        }
        fragment.appendChild(ol);
        continue;
      }

      // Regular paragraph (combine adjacent plain text lines)
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^-{3,}$/.test(lines[i].trim()) &&
        !/^#{1,3}\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith('>') &&
        !/^[-*]\s+/.test(lines[i].trim()) &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !parseImageLine(lines[i])
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      const p = document.createElement('p');
      appendInlineMarkdown(p, paraLines.join(' '));
      fragment.appendChild(p);
    }

    return fragment;
  }

  function populateBlogModal(index) {
    const post = filteredBlogPosts[index];
    if (!post) return;

    activeBlogIndex = index;

    blogModalCategory.textContent = post.category || 'Blog';
    blogModalDate.textContent = post.date || '';
    blogModalReadtime.textContent = post.readTime || '';
    blogModalTitle.textContent = post.title;
    blogModalSummary.textContent = post.summary || '';
    blogModalSummary.hidden = !post.summary;
    blogModalCategoryBadge.textContent = post.category || 'Blog';

    blogModalContent.innerHTML = '';
    if (typeof post.markdown === 'string' && post.markdown.trim()) {
      blogModalContent.appendChild(renderMarkdownToFragment(post.markdown));
    } else {
      (post.body || []).forEach((paragraph) => {
        const p = document.createElement('p');
        appendInlineMarkdown(p, paragraph);
        blogModalContent.appendChild(p);
      });
    }

    blogModalTags.innerHTML = '';
    if (Array.isArray(post.tags) && post.tags.length > 0) {
      blogModalTags.hidden = false;
      post.tags.forEach((tag) => {
        const li = document.createElement('li');
        li.className = 'modal-tech-item';
        li.textContent = tag;
        blogModalTags.appendChild(li);
      });
    } else {
      blogModalTags.hidden = true;
    }

    blogModalCounter.textContent = `${index + 1} / ${filteredBlogPosts.length}`;

    const bodyEl = blogModalDialog.querySelector('.modal-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function openBlogModal(index, triggerEl) {
    if (index < 0 || index >= filteredBlogPosts.length) return;
    if (closeTimerId) {
      window.clearTimeout(closeTimerId);
      closeTimerId = null;
    }

    lastFocusedTrigger = triggerEl || document.activeElement;
    activeModalType = 'blog';
    populateBlogModal(index);

    blogModalBackdrop.hidden = false;
    blogModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    window.requestAnimationFrame(() => {
      blogModalBackdrop.classList.add('is-open');
      blogModalCloseBtn.focus();
    });
  }

  function stepBlog(delta) {
    if (filteredBlogPosts.length <= 1 || activeBlogIndex === -1) return;
    const nextIndex =
      (activeBlogIndex + delta + filteredBlogPosts.length) % filteredBlogPosts.length;
    populateBlogModal(nextIndex);
    const nextCard = document.getElementById(
      `blog-card-${filteredBlogPosts[nextIndex].id}`
    );
    if (nextCard) lastFocusedTrigger = nextCard;
  }

  /* ========================================================================
     Image Lightbox
     ======================================================================== */

  function openImageLightbox(src, alt, triggerEl) {
    if (!imageLightbox || !lightboxImg) return;
    if (lightboxTimerId) {
      window.clearTimeout(lightboxTimerId);
      lightboxTimerId = null;
    }

    lastLightboxTrigger = triggerEl || document.activeElement;
    isLightboxOpen = true;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';

    const showCaption = alt && alt.toLowerCase() !== 'physical prototype' && alt.toLowerCase() !== 'blog image';
    lightboxCaption.textContent = showCaption ? alt : '';
    lightboxCaption.hidden = !showCaption;

    imageLightbox.hidden = false;
    imageLightbox.setAttribute('aria-hidden', 'false');

    window.requestAnimationFrame(() => {
      imageLightbox.classList.add('is-open');
      lightboxCloseBtn.focus();
    });
  }

  function closeImageLightbox() {
    if (!isLightboxOpen || !imageLightbox) return;

    isLightboxOpen = false;
    imageLightbox.classList.remove('is-open');
    imageLightbox.setAttribute('aria-hidden', 'true');

    lightboxTimerId = window.setTimeout(() => {
      imageLightbox.hidden = true;
      lightboxImg.src = '';
      lightboxTimerId = null;
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
        lastLightboxTrigger.focus();
      }
      lastLightboxTrigger = null;
    }, 180);
  }

  /* ========================================================================
     Shared Modal Close & Keyboard Focus Trap
     ======================================================================== */

  function closeActiveModal() {
    if (!activeModalType) return;

    const backdrop =
      activeModalType === 'project' ? projectModalBackdrop : blogModalBackdrop;
    if (backdrop.hidden) return;

    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    const closingType = activeModalType;
    activeModalType = null;

    closeTimerId = window.setTimeout(() => {
      backdrop.hidden = true;
      if (closingType === 'project') activeProjectIndex = -1;
      if (closingType === 'blog') activeBlogIndex = -1;
      closeTimerId = null;

      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    }, 180);
  }

  function handleModalKeydown(event) {
    if (isLightboxOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeImageLightbox();
      }
      return;
    }

    if (!activeModalType) return;

    const activeDialog =
      activeModalType === 'project' ? projectModalDialog : blogModalDialog;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeActiveModal();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (activeModalType === 'project') stepProject(-1);
      else stepBlog(-1);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (activeModalType === 'project') stepProject(1);
      else stepBlog(1);
      return;
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(
        activeDialog.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  /* ========================================================================
     Navigation & Contact Helpers
     ======================================================================== */

  function switchSection(sectionKey, updateHash = true) {
    if (!sections[sectionKey]) return;

    Object.entries(sections).forEach(([key, sectionEl]) => {
      if (!sectionEl) return;
      const isTarget = key === sectionKey;
      sectionEl.hidden = !isTarget;
      sectionEl.classList.toggle('is-visible', isTarget);
    });

    navButtons.forEach((btn) => {
      const isActive = btn.dataset.section === sectionKey;
      btn.classList.toggle('is-active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${sectionKey}`);
    }
  }

  function copyTextToClipboard(text, buttonEl) {
    const markCopied = () => {
      const original = buttonEl.textContent;
      buttonEl.textContent = 'Copied';
      buttonEl.classList.add('is-copied');
      window.setTimeout(() => {
        buttonEl.textContent = original;
        buttonEl.classList.remove('is-copied');
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (_) {
      // Ignore if copy is blocked
    }
    document.body.removeChild(temp);
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.section));
  });

  sectionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      switchSection(trigger.dataset.sectionTrigger);
    });
  });

  // In-site cross-links (e.g. Resume entries -> Projects modal)
  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.openProject;
      const projectIndex = projects.findIndex((p) => p.id === targetId);
      if (projectIndex === -1) return;

      switchSection('projects');
      const cardEl = document.getElementById(`project-card-${targetId}`);
      openProjectModal(projectIndex, cardEl || btn);
    });
  });

  // Allow mouse wheel vertical scrolling to scroll blog categories horizontally when overflowing
  if (blogCategoriesEl) {
    blogCategoriesEl.addEventListener(
      'wheel',
      (event) => {
        if (blogCategoriesEl.scrollWidth > blogCategoriesEl.clientWidth && event.deltaY !== 0) {
          event.preventDefault();
          blogCategoriesEl.scrollLeft += event.deltaY;
        }
      },
      { passive: false }
    );
  }

  // Project modal listeners
  projectModalCloseBtn.addEventListener('click', closeActiveModal);
  projectModalPrevBtn.addEventListener('click', () => stepProject(-1));
  projectModalNextBtn.addEventListener('click', () => stepProject(1));
  projectModalBackdrop.addEventListener('click', (event) => {
    if (event.target === projectModalBackdrop) closeActiveModal();
  });

  // Blog modal listeners
  blogModalCloseBtn.addEventListener('click', closeActiveModal);
  blogModalPrevBtn.addEventListener('click', () => stepBlog(-1));
  blogModalNextBtn.addEventListener('click', () => stepBlog(1));
  blogModalBackdrop.addEventListener('click', (event) => {
    if (event.target === blogModalBackdrop) closeActiveModal();
  });

  // Image lightbox listeners
  if (lightboxCloseBtn && imageLightbox) {
    lightboxCloseBtn.addEventListener('click', closeImageLightbox);
    imageLightbox.addEventListener('click', (event) => {
      if (event.target === imageLightbox) closeImageLightbox();
    });
  }

  document.addEventListener('keydown', handleModalKeydown);

  // Copy contact details
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      if (value) copyTextToClipboard(value, btn);
    });
  });

  // Contact quick message -> mailto draft
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        contactStatus.textContent = 'Please fill in your name, email, and message.';
        contactStatus.classList.add('is-error');
        return;
      }

      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(
        `${message}\n\n—\nFrom: ${name} (${email})`
      );

      contactStatus.classList.remove('is-error');
      contactStatus.textContent = 'Opening your email client with the draft...';
      window.location.href = `mailto:Mensur_zenuni@hotmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Sync initial section from hash if valid
  const initialHash = window.location.hash.replace('#', '');
  if (sections[initialHash]) {
    switchSection(initialHash, false);
  }

  // Initial render
  renderProjectCards();
  renderBlogCategories();
  renderBlogCards();
})();
