(function () {
  /* Debounce helper for high-performance resize listeners */
  function debounce(func, wait) {
    var timeout;
    return function () {
      var context = this;
      var args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(function () {
        func.apply(context, args);
      }, wait);
    };
  }
  /* ===================================================================
     Menu Mobile + Dropdown Inteligente
     =================================================================== */
  function readCmsJson(id) {
    var element = document.getElementById(id);
    if (!element) return null;
    try {
      return JSON.parse(element.textContent || "null");
    } catch (error) {
      console.error("[cms] Não foi possível ler as configurações do menu.", error);
      return null;
    }
  }

  function readPublishedRouteSet() {
    var routes = readCmsJson("cms-published-routes");
    if (!Array.isArray(routes)) return null;
    return new Set(routes.filter(function (route) { return typeof route === "string" && route.startsWith("/"); }));
  }

  function initCanonicalSolutionsMenu() {
    document.querySelectorAll('.dropdown-rich-menu .dropdown-item-text, .dropdown-rich-menu .submenuzinho-item span:not(.submenuzinho-bullet)').forEach(function (label) {
      if (label.closest('[data-cms-nav-service]')) return;
      label.textContent = label.textContent.replace(/^\s*\d+\.\s*/, '');
    });
  }

  function enhanceSolutionsMenu() {
    const dropdown = document.querySelector('.main-menu .dropdown');
    const panel = dropdown && dropdown.querySelector('.dropdown-rich-menu');
    if (!dropdown || !panel || panel.dataset.enhanced === 'true') return;

    const trigger = dropdown.querySelector('.drop-link');
    if (trigger && trigger.tagName.toLowerCase() === 'a') {
      const accessibleTrigger = document.createElement('button');
      accessibleTrigger.type = 'button';
      accessibleTrigger.className = trigger.className;
      accessibleTrigger.textContent = 'Nossas Soluções';
      accessibleTrigger.setAttribute('aria-haspopup', 'true');
      accessibleTrigger.setAttribute('aria-expanded', 'false');
      accessibleTrigger.setAttribute('aria-controls', 'solutions-menu');
      trigger.replaceWith(accessibleTrigger);
    }

    const enhancedTrigger = dropdown.querySelector('.drop-link');
    if (enhancedTrigger && !enhancedTrigger.querySelector('.menu-chevron')) {
      const chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      chevron.setAttribute('class', 'menu-chevron');
      chevron.setAttribute('viewBox', '0 0 24 24');
      chevron.setAttribute('width', '16');
      chevron.setAttribute('height', '16');
      chevron.setAttribute('fill', 'none');
      chevron.setAttribute('stroke', 'currentColor');
      chevron.setAttribute('stroke-width', '2.5');
      chevron.setAttribute('stroke-linecap', 'round');
      chevron.setAttribute('stroke-linejoin', 'round');
      chevron.setAttribute('aria-hidden', 'true');
      const chevronLine = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      chevronLine.setAttribute('points', '6 9 12 15 18 9');
      chevron.appendChild(chevronLine);
      enhancedTrigger.appendChild(chevron);
      enhancedTrigger.setAttribute('aria-haspopup', 'true');
      enhancedTrigger.setAttribute('aria-expanded', 'false');
      enhancedTrigger.setAttribute('aria-controls', 'solutions-menu');
    }

    panel.id = 'solutions-menu';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Nossas soluções por categoria');

    const itemsById = new Map();
    Array.from(panel.children).forEach(function (child) {
      if (child.classList.contains('dropdown-item-rich') && child.dataset.serviceId) {
        itemsById.set(child.dataset.serviceId, child);
      }
      if (child.classList.contains('item-with-submenu')) {
        child.querySelectorAll('.submenuzinho-item[data-service-id]').forEach(function (item) {
          itemsById.set(item.dataset.serviceId, item);
        });
      }
    });

    const defaultGroups = [
      {
        id: 'engineering',
        title: 'Engenharia e Integridade',
        description: 'Confiabilidade para ativos críticos e operações industriais.',
        ids: ['0', '3', '10']
      },
      {
        id: 'inspection',
        title: 'Inspeção e Conformidade',
        description: 'Controle técnico, segurança e adequação às normas.',
        ids: ['1', '2', '8', '9']
      },
      {
        id: 'projects',
        title: 'Projetos e Tecnologia',
        description: 'Soluções sob medida para cada desafio de engenharia.',
        ids: ['4', '5', '6', '11', '12']
      }
    ];
    const navigationContent = readCmsJson('cms-navigation-content');
    const groups = Array.isArray(navigationContent && navigationContent.groups)
      ? navigationContent.groups.map(function (configured) {
        const base = defaultGroups.find(function (group) { return group.id === configured.id; });
        if (!base) return null;
        return {
          id: base.id,
          title: typeof configured.title === 'string' ? configured.title : base.title,
          description: typeof configured.description === 'string' ? configured.description : base.description,
          ids: Array.isArray(configured.serviceIds)
            ? configured.serviceIds.filter(function (id) { return base.ids.includes(String(id)); }).map(String)
            : base.ids
        };
      }).filter(Boolean)
      : defaultGroups;
    const publishedRoutes = readPublishedRouteSet();
    const serviceRouteById = {
      '0': '/1-solucao-engenharia-de-integridade-estrutural.html',
      '1': '/2-solucao-inspecao-em-obras-de-artes-especiais.html',
      '2': '/3-solucao-ensaios-nao-destrutivos-ends.html',
      '3': '/4-solucao-engenharia-de-soldagem.html',
      '4': '/5-solucao-gerenciamento-de-projetos.html',
      '5': '/6-solucao-elaboracao-de-projetos-mecanicos.html',
      '6': '/7-solucao-solucoes-tecnologicas-integradas.html',
      '8': '/8-solucao-inspecao-e-adequacao-normativa.html',
      '9': '/9-solucao-calibracao-de-instrumentos.html',
      '10': '/10-solucao-trepanacao-hot-tapping.html',
      '11': '/11-solucao-certificacao-de-materia-prima.html',
      '12': '/12-solucao-consultoria-e-assessoria-tecnica.html'
    };
    const visibleGroups = groups.map(function (group) {
      return {
        ...group,
        ids: group.ids.filter(function (id) {
          const route = serviceRouteById[id];
          return !publishedRoutes || !route || publishedRoutes.has(route);
        })
      };
    }).filter(function (group) { return group.ids.length > 0; });

    const serviceIcons = {
      '0': '<i class="menu-lucide-icon" data-lucide="shield-check" aria-hidden="true"></i>',
      '1': '<i class="menu-lucide-icon" data-lucide="landmark" aria-hidden="true"></i>',
      '2': '<i class="menu-lucide-icon" data-lucide="scan-line" aria-hidden="true"></i>',
      '3': '<i class="menu-lucide-icon" data-lucide="flame" aria-hidden="true"></i>',
      '4': '<i class="menu-lucide-icon" data-lucide="clipboard-check" aria-hidden="true"></i>',
      '5': '<i class="menu-lucide-icon" data-lucide="box" aria-hidden="true"></i>',
      '6': '<i class="menu-lucide-icon" data-lucide="share-2" aria-hidden="true"></i>',
      '8': '<i class="menu-lucide-icon" data-lucide="file-check-2" aria-hidden="true"></i>',
      '9': '<i class="menu-lucide-icon" data-lucide="clock-3" aria-hidden="true"></i>',
      '10': '<i class="menu-lucide-icon" data-lucide="circle-dot" aria-hidden="true"></i>',
      '11': '<i class="menu-lucide-icon" data-lucide="award" aria-hidden="true"></i>',
      '12': '<i class="menu-lucide-icon" data-lucide="message-square" aria-hidden="true"></i>'
    };

    const groupsWrapper = document.createElement('div');
    groupsWrapper.className = 'solutions-menu-groups';

    visibleGroups.forEach(function (group, groupIndex) {
      const groupElement = document.createElement('section');
      groupElement.className = 'menu-group' + (groupIndex === 0 ? ' is-expanded' : '');

      const titleId = 'solutions-group-title-' + groupIndex;
      const contentId = 'solutions-group-items-' + groupIndex;
      const title = document.createElement('button');
      title.type = 'button';
      title.className = 'menu-group-title';
      title.id = titleId;
      title.setAttribute('aria-expanded', String(groupIndex === 0));
      title.setAttribute('aria-controls', contentId);
      title.innerHTML = '<span>' + group.title + '</span><svg class="menu-group-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

      const description = document.createElement('p');
      description.className = 'menu-group-description';
      description.textContent = group.description;

      const items = document.createElement('div');
      items.className = 'menu-group-items';
      items.id = contentId;
      items.setAttribute('role', 'list');
      items.setAttribute('aria-labelledby', titleId);

      group.ids.forEach(function (id) {
        const item = itemsById.get(id);
        if (!item) return;
        item.classList.add('menu-service-item');
        item.setAttribute('role', 'listitem');
        let icon = item.querySelector('.dropdown-item-logo');
        if (!icon) {
          const fallbackIcon = document.createElement('span');
          fallbackIcon.className = 'dropdown-item-logo';
          fallbackIcon.setAttribute('aria-hidden', 'true');
          icon = fallbackIcon;
          item.insertBefore(fallbackIcon, item.firstChild);
        } else {
          icon.setAttribute('aria-hidden', 'true');
        }
        item.querySelectorAll('.submenuzinho-bullet').forEach(function (bullet) {
          bullet.remove();
        });
        if (serviceIcons[id]) icon.innerHTML = serviceIcons[id];
        items.appendChild(item);
      });

      title.addEventListener('click', function () {
        const isExpanded = groupElement.classList.toggle('is-expanded');
        title.setAttribute('aria-expanded', String(isExpanded));
      });

      groupElement.appendChild(title);
      groupElement.appendChild(description);
      groupElement.appendChild(items);
      groupsWrapper.appendChild(groupElement);
    });

    const menuAside = document.createElement('aside');
    menuAside.className = 'solutions-menu-aside';
    menuAside.innerHTML = [
      '<span class="solutions-menu-kicker">ENCONTRE A SOLUÇÃO CERTA</span>',
      '<strong>Seu desafio técnico começa com uma conversa.</strong>',
      '<p>Conte com a equipe Endcontrol para avaliar o seu ativo e indicar o melhor caminho.</p>'
    ].join('');

    while (panel.firstChild) panel.removeChild(panel.firstChild);
    panel.appendChild(groupsWrapper);
    panel.appendChild(menuAside);

    function refreshMenuIcons() {
      panel.querySelectorAll('.menu-service-item').forEach(function (item) {
        const serviceId = String(item.dataset.serviceId || '').trim();
        if (!serviceIcons[serviceId]) return;
        let icon = item.querySelector('.dropdown-item-logo');
        if (!icon) {
          icon = document.createElement('span');
          icon.className = 'dropdown-item-logo';
          icon.setAttribute('aria-hidden', 'true');
          item.insertBefore(icon, item.firstChild);
        }
        icon.innerHTML = serviceIcons[serviceId];
      });

      if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    refreshMenuIcons();

    panel.dataset.enhanced = 'true';
    window.setTimeout(refreshMenuIcons, 0);
  }

  function initMenu() {
    enhanceSolutionsMenu();

    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('#main-menu');
    const allDropdowns = document.querySelectorAll('.dropdown');
    const solutionsDropdown = document.querySelector('.main-menu .dropdown');
    const solutionsTrigger = solutionsDropdown && solutionsDropdown.querySelector('.drop-link');
    let solutionsOpenedByHoverAt = 0;

    function setDropdownState(dropdown, isOpen) {
      if (!dropdown) return;
      dropdown.classList.toggle('is-open', isOpen);
      const trigger = dropdown.querySelector('.drop-link');
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    }

    function closeAllDropdowns(except) {
      allDropdowns.forEach(function (dropdown) {
        if (dropdown !== except) setDropdownState(dropdown, false);
      });
    }

    if (menuToggle && menu && menuToggle.dataset.initialized !== 'true') {
      menuToggle.dataset.initialized = 'true';
      menuToggle.addEventListener('click', function () {
        const isOpen = menu.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.classList.toggle('is-active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        document.body.classList.toggle('menu-is-open', isOpen);
      });
      menu.querySelectorAll('a:not(.drop-link):not(.item-has-children)').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('open');
          menuToggle.classList.remove('open', 'is-active');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Abrir menu');
          document.body.classList.remove('menu-is-open');
        });
      });
    }

    if (solutionsDropdown && solutionsTrigger) {
      solutionsTrigger.addEventListener('click', function () {
        const isOpen = solutionsDropdown.classList.contains('is-open');
        // A pointer press fires mouseenter (opens) right before click; without this guard the click closes it again.
        if (isOpen && Date.now() - solutionsOpenedByHoverAt < 500) return;
        closeAllDropdowns();
        setDropdownState(solutionsDropdown, !isOpen);
      });
    }

    allDropdowns.forEach(function (dropdown) {
      let dropdownTimer;
      dropdown.addEventListener('mouseenter', function () {
        clearTimeout(dropdownTimer);
        closeAllDropdowns(dropdown);
        if (dropdown === solutionsDropdown && !dropdown.classList.contains('is-open')) solutionsOpenedByHoverAt = Date.now();
        setDropdownState(dropdown, true);
      });
      dropdown.addEventListener('mouseleave', function () {
        dropdownTimer = setTimeout(function () {
          setDropdownState(dropdown, false);
        }, 200);
      });
      dropdown.addEventListener('focusin', function () {
        clearTimeout(dropdownTimer);
        closeAllDropdowns(dropdown);
        setDropdownState(dropdown, true);
      });
      dropdown.addEventListener('focusout', function (event) {
        if (dropdown.contains(event.relatedTarget)) return;
        dropdownTimer = setTimeout(function () {
          setDropdownState(dropdown, false);
        }, 200);
      });
    });

    document.addEventListener('click', function (event) {
      if (solutionsDropdown && !solutionsDropdown.contains(event.target)) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      closeAllDropdowns();
      if (menu) menu.classList.remove('open');
      if (menuToggle) {
        menuToggle.classList.remove('open', 'is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      }
      document.body.classList.remove('menu-is-open');
      if (solutionsTrigger) solutionsTrigger.focus();
    });
  }

  /* ===================================================================
     Header Scroll Inteligente (Otimizado com rAF Throttling)
     =================================================================== */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    let lastScrollY = window.scrollY;
    let ticking = false;

    function checkScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY) {
          header.classList.add('hidden');
        } else {
          header.classList.remove('hidden');
        }
      } else {
        header.classList.remove('hidden');
      }
      lastScrollY = currentScrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(checkScroll);
        ticking = true;
      }
    }, { passive: true });
    checkScroll();
  }

  /* ===================================================================
     Cursor Glow Amarelo Premium (Otimizado)
     =================================================================== */
  function initCursorGlow() {
    if (window.matchMedia('(hover: none)').matches) return;
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    glow.style.cssText = 'position:fixed;pointer-events:none;z-index:99999;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle, rgba(255,196,0,0.13) 0%, rgba(255,196,0,0.055) 40%, rgba(255,196,0,0) 70%);transform:translate3d(-999px,-999px,0) translate(-50%,-50%);transition:opacity 0.5s ease;opacity:0;mix-blend-mode:screen;will-change:transform;';
    document.body.appendChild(glow);
    let targetX = -999, targetY = -999, currentX = -999, currentY = -999;
    let animationFrameId = null;

    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = '1';
      
      // Acorda o loop de animação se estiver inativo
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(animate);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      glow.style.opacity = '0';
    });

    function animate() {
      currentX += (targetX - currentX) * 0.10;
      currentY += (targetY - currentY) * 0.10;
      glow.style.transform = 'translate3d(' + currentX + 'px,' + currentY + 'px,0) translate(-50%,-50%)';
      
      // Se a diferença for muito pequena, para o loop para economizar CPU
      const diffX = Math.abs(targetX - currentX);
      const diffY = Math.abs(targetY - currentY);
      
      if (diffX > 0.1 || diffY > 0.1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        animationFrameId = null;
      }
    }
  }

  /* ===================================================================
     Efeito de Ponto de Luz de Fundo (Mouse Spotlight Global - Zero Layout Thrashing)
     =================================================================== */
  function initSectionSpotlights() {
    if (window.matchMedia('(hover: none)').matches) return;
    
    const targetSections = document.querySelectorAll('.about-premium-dark-section, .brands-black-block, .diretrizes-neon-section, .footer, .dark-slice');
    
    targetSections.forEach(function (section) {
      if (window.getComputedStyle(section).position === 'static') {
        section.style.position = 'relative';
      }
      section.style.overflow = 'hidden';
      
      let spotlight = section.querySelector('.mouse-spotlight, .about-mouse-spotlight');
      if (!spotlight) {
        spotlight = document.createElement('div');
        spotlight.className = 'mouse-spotlight';
        section.appendChild(spotlight);
      }
      
      let rect = null;
      let isHovering = false;
      function updateRect() {
        rect = section.getBoundingClientRect();
      }

      section.addEventListener('mouseenter', function () {
        isHovering = true;
        updateRect();
      }, { passive: true });

      section.addEventListener('mouseleave', function () {
        isHovering = false;
      }, { passive: true });

      window.addEventListener('resize', function () {
        if (isHovering) updateRect();
      }, { passive: true });

      window.addEventListener('scroll', function () {
        if (isHovering) updateRect();
      }, { passive: true });
      
      let ticking = false;
      section.addEventListener('mousemove', function (e) {
        if (!rect) updateRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (!ticking) {
          window.requestAnimationFrame(function () {
            spotlight.style.setProperty('--mouse-x', x + 'px');
            spotlight.style.setProperty('--mouse-y', y + 'px');
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    });
  }

  /* ===================================================================
     FAQ Accordion
     =================================================================== */
  function initFAQ() {
    // FAQ v2 — delegação para suportar cards editados/duplicados/reordenados inline
    document.querySelectorAll('.faq-v2-grid').forEach(function (grid) {
      if (grid.dataset.ecFaqBound === 'true') return;
      grid.dataset.ecFaqBound = 'true';
      grid.addEventListener('click', function (event) {
        if (document.documentElement.dataset.ecIeEditing === 'true') return;
        const btn = event.target && event.target.closest ? event.target.closest('.faq-v2-question') : null;
        if (!btn) return;
        const item = btn.parentElement;
        const answer = item && item.querySelector('.faq-v2-answer');
        if (!item || !answer) return;
        const isActive = item.classList.contains('active');
        grid.querySelectorAll('.faq-v2-item').forEach(function (el) {
          el.classList.remove('active');
          const ans = el.querySelector('.faq-v2-answer');
          if (ans) ans.style.maxHeight = null;
        });
        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });

    // FAQ legado — accordion simples
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.parentElement;
        const answer = btn.nextElementSibling;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(function (el) {
          el.classList.remove('active');
          el.querySelector('.faq-answer').style.maxHeight = null;
        });
        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* ===================================================================
     Formulario de Lead
     =================================================================== */
  function initLeadForm() {
    const form = document.querySelector('#lead-form');
    const feedback = document.querySelector('.form-feedback');
    if (!form || !feedback) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      feedback.style.display = 'none';
      feedback.className = 'form-feedback';
      const nome = form.querySelector('#nome').value.trim();
      const email = form.querySelector('#email').value.trim();
      const msg = form.querySelector('#mensagem').value.trim();
      if (!nome || !email || !msg) {
        feedback.innerText = 'Por favor, preencha todos os campos obrigatorios.';
        feedback.classList.add('error');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedback.innerText = 'Por favor, insira um e-mail valido.';
        feedback.classList.add('error');
        return;
      }
      feedback.innerText = 'Obrigado! Seu interesse foi registrado. Nossa equipe entrara em contato em breve.';
      feedback.classList.add('success');
      form.reset();
    });
  }

  /* ===================================================================
     Animacao de Reveal por IntersectionObserver
     =================================================================== */
  function initRevealAnimation() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;
    document.body.classList.add('animations-ready');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* ===================================================================
     Controle de Modais e Formulários de Contato
     =================================================================== */
  function initModals() {
    const overlay = document.getElementById('wf-modal-overlay');
    const modals = document.querySelectorAll('.wf-modal');
    let previousFocusedElement = null;
    
    function openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal || modal.classList.contains('open')) return;
      
      previousFocusedElement = document.activeElement;
      modals.forEach(function (m) { m.classList.remove('open'); });
      
      if (overlay) overlay.classList.add('open');
      modal.classList.add('open');
      document.body.classList.add('modal-open');
      document.documentElement.classList.add('modal-open');

      // Move focus inside the modal
      const closeBtn = modal.querySelector('.wf-modal-close');
      if (closeBtn) {
        closeBtn.focus();
      } else {
        modal.setAttribute('tabindex', '-1');
        modal.focus();
      }

      document.addEventListener('keydown', handleEscapeKey);
      modal.addEventListener('keydown', trapFocus);
    }
    
    function closeModal() {
      modals.forEach(function (m) { 
        m.classList.remove('open'); 
        m.removeEventListener('keydown', trapFocus);
        // Pause any video inside modal when closing
        const video = m.querySelector('video');
        if (video) {
          video.pause();
          video.src = "";
        }
      });
      if (overlay) overlay.classList.remove('open');
      document.body.classList.remove('modal-open');
      document.documentElement.classList.remove('modal-open');
      
      document.removeEventListener('keydown', handleEscapeKey);

      if (previousFocusedElement && previousFocusedElement.focus) {
        previousFocusedElement.focus();
      }
    }

    // Expose functions globally for external control
    window.openModal = openModal;
    window.closeModal = closeModal;

    function handleEscapeKey(e) {
      if (e.key === 'Escape') {
        closeModal();
      }
    }

    function trapFocus(e) {
      if (e.key !== 'Tab') return;
      const modal = e.currentTarget;
      const focusables = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          last.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    }
    
    if (overlay) {
      overlay.addEventListener('click', closeModal);
      overlay.addEventListener('touchmove', function (e) {
        e.preventDefault();
      }, { passive: false });
    }
    
    document.querySelectorAll('.wf-modal-close').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    
    const triggerMap = {
      'menu-link-links': 'modal-redes-sociais'
    };
    
    Object.keys(triggerMap).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', function (e) {
          e.preventDefault();
          openModal(triggerMap[id]);
        });
      }
    });

    // Capturar cliques em links de âncora específicos para abrir modais
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === '#links') {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          openModal('modal-redes-sociais');
        });
      }
    });

    // Verificar hash ao carregar para suportar links externos
    const checkHash = function () {
      const hash = window.location.hash;
      if (hash === '#links') {
        openModal('modal-redes-sociais');
      }
    };
    
    window.addEventListener('hashchange', checkHash);
    setTimeout(checkHash, 300);


  }

  /* ===================================================================
     Seção Palavra da Nossa Presidência (vídeos lado a lado + play inline)
     =================================================================== */
  function initTestimonialsCarousel() {
    const track = document.getElementById('dep-track') || document.querySelector('.testimonials-carousel-track');
    const cards = document.querySelectorAll('.dep-video-card');

    if (!cards || cards.length === 0) return;

    /* ---- inline video play on card click ---- */
    const fsModal = document.getElementById('dep-fullscreen-modal');
    const fsVideo = document.getElementById('dep-fs-video');

    function openCellularFullscreen(origVideo) {
      if (!fsModal || !fsVideo) return;
      origVideo.pause();
      
      fsVideo.src = origVideo.getAttribute('src');
      
      // Copiar atributos de limites de reprodução
      if (origVideo.hasAttribute('data-start')) {
        fsVideo.setAttribute('data-start', origVideo.getAttribute('data-start'));
      } else {
        fsVideo.removeAttribute('data-start');
      }
      if (origVideo.hasAttribute('data-end')) {
        fsVideo.setAttribute('data-end', origVideo.getAttribute('data-end'));
      } else {
        fsVideo.removeAttribute('data-end');
      }
      
      fsVideo.currentTime = origVideo.currentTime;
      fsVideo.muted = origVideo.muted;
      
      // Copia a tag de informações do card para o modal
      const cardContainer = origVideo.closest('.dep-video-card');
      if (cardContainer) {
        const origTag = cardContainer.querySelector('.dep-card-tag');
        const fsTag = fsModal.querySelector('#dep-fs-tag');
        if (origTag && fsTag) {
          fsTag.innerHTML = origTag.innerHTML;
          const durationEl = fsTag.querySelector('.dep-tag-duration');
          if (durationEl) durationEl.style.display = 'none';
        }
      }
      
      // Atualiza o estado dos botões do modal ao carregar
      const playPauseBtn = fsModal.querySelector('.dep-play-pause-btn');
      if (playPauseBtn) {
        const iconPlay = playPauseBtn.querySelector('.icon-play');
        const iconPause = playPauseBtn.querySelector('.icon-pause');
        if (origVideo.paused) {
          if (iconPlay) iconPlay.style.display = 'block';
          if (iconPause) iconPause.style.display = 'none';
        } else {
          if (iconPlay) iconPlay.style.display = 'none';
          if (iconPause) iconPause.style.display = 'block';
        }
      }

      // Sincroniza o ícone de volume do modal com o estado do vídeo de origem
      const volumeBtn = fsModal.querySelector('.dep-volume-btn');
      if (volumeBtn) {
        const iconVolOn = volumeBtn.querySelector('.icon-volume-on');
        const iconVolOff = volumeBtn.querySelector('.icon-volume-off');
        if (origVideo.muted) {
          if (iconVolOn) iconVolOn.style.display = 'none';
          if (iconVolOff) iconVolOff.style.display = 'block';
        } else {
          if (iconVolOn) iconVolOn.style.display = 'block';
          if (iconVolOff) iconVolOff.style.display = 'none';
        }
      }
      
      // Sincroniza o slider de volume do modal com o estado do vídeo de origem
      const volumeSlider = fsModal.querySelector('.dep-volume-slider');
      if (volumeSlider) {
        volumeSlider.value = origVideo.muted ? 0 : origVideo.volume;
      }

      fsModal.classList.add('active');
      document.body.classList.add('modal-open');
      document.documentElement.classList.add('modal-open');
      fsVideo.play().catch(() => {});
      fsModal.activeOriginalVideo = origVideo;
    }

    function closeCellularFullscreen() {
      if (!fsModal || !fsVideo) return;
      fsVideo.pause();
      fsModal.classList.remove('active');
      document.body.classList.remove('modal-open');
      document.documentElement.classList.remove('modal-open');
      
      const origVideo = fsModal.activeOriginalVideo;
      if (origVideo) {
        origVideo.currentTime = fsVideo.currentTime;
        origVideo.muted = fsVideo.muted; // Copia estado de mute de volta
        origVideo.volume = fsVideo.volume; // Copia volume também
        
        // Sincroniza o ícone de volume do card original
        const cardContainer = origVideo.closest('.dep-video-card');
        if (cardContainer) {
          const origVolumeBtn = cardContainer.querySelector('.dep-volume-btn');
          const origVolumeSlider = cardContainer.querySelector('.dep-volume-slider');
          if (origVolumeBtn) {
            const iconVolOn = origVolumeBtn.querySelector('.icon-volume-on');
            const iconVolOff = origVolumeBtn.querySelector('.icon-volume-off');
            if (fsVideo.muted) {
              if (iconVolOn) iconVolOn.style.display = 'none';
              if (iconVolOff) iconVolOff.style.display = 'block';
            } else {
              if (iconVolOn) iconVolOn.style.display = 'block';
              if (iconVolOff) iconVolOff.style.display = 'none';
            }
          }
          if (origVolumeSlider) {
            origVolumeSlider.value = fsVideo.muted ? 0 : fsVideo.volume;
          }
        }
        
        origVideo.play().catch(() => {});
      }
    }

    if (fsModal && fsVideo && fsModal.dataset.depModalBound !== 'true') {
      fsModal.dataset.depModalBound = 'true';
      const closeBtn = fsModal.querySelector('.dep-fs-close-btn');
      const backdrop = fsModal.querySelector('.dep-fs-backdrop');
      if (closeBtn) closeBtn.addEventListener('click', closeCellularFullscreen);
      if (backdrop) backdrop.addEventListener('click', closeCellularFullscreen);
      
      const phoneFrame = fsModal.querySelector('.dep-fs-phone-frame');
      
      fsVideo.addEventListener('play', () => {
        if (phoneFrame) phoneFrame.classList.add('playing');
      });
      
      fsVideo.addEventListener('pause', () => {
        if (phoneFrame) {
          phoneFrame.classList.remove('playing');
          phoneFrame.classList.remove('touch-active');
        }
      });
      
      fsVideo.addEventListener('ended', () => {
        if (phoneFrame) {
          phoneFrame.classList.remove('playing');
          phoneFrame.classList.remove('touch-active');
        }
        const startVal = fsVideo.getAttribute('data-start') ? parseFloat(fsVideo.getAttribute('data-start')) : 0;
        fsVideo.currentTime = startVal;
      });
      
      const triggerFsPlay = (e) => {
        e.stopPropagation();
        if (fsVideo.paused) {
          fsVideo.play().catch(() => {});
        } else {
          fsVideo.pause();
        }
      };

      if (phoneFrame) {
        phoneFrame.addEventListener('click', (e) => {
          if (phoneFrame.classList.contains('playing') && e.pointerType === 'touch') {
            e.stopPropagation();
            e.preventDefault();
            if (!phoneFrame.classList.contains('touch-active')) {
              phoneFrame.classList.add('touch-active');
              clearTimeout(phoneFrame.touchTimeout);
              phoneFrame.touchTimeout = setTimeout(() => {
                phoneFrame.classList.remove('touch-active');
              }, 3000);
            } else {
              phoneFrame.classList.remove('touch-active');
              triggerFsPlay(e);
            }
          } else if (e.target === fsVideo) {
            triggerFsPlay(e);
          }
        });
      }
      
      // Conecta controles customizados do modal
      setupCustomControls(fsModal, fsVideo);
    }

    // Função modular para inicializar os controles customizados
    function setupCustomControls(container, video) {
      const controls = container.querySelector('.dep-custom-controls');
      if (!controls) return;

      controls.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      const playPauseBtn = controls.querySelector('.dep-play-pause-btn');
      const rewindBtn    = controls.querySelector('.dep-rewind-btn');
      const forwardBtn   = controls.querySelector('.dep-forward-btn');
      const volumeBtn    = controls.querySelector('.dep-volume-btn');
      const volumeSlider = controls.querySelector('.dep-volume-slider');
      const fullscreenBtn = controls.querySelector('.dep-fullscreen-btn');
      const timeline     = controls.querySelector('.dep-controls-timeline-wrapper');
      const progress     = controls.querySelector('.dep-controls-timeline-progress');
      const timeText     = controls.querySelector('.dep-ctrl-time');

      if (!playPauseBtn) return;

      const iconPlay = playPauseBtn.querySelector('.icon-play');
      const iconPause = playPauseBtn.querySelector('.icon-pause');

      playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });

      if (rewindBtn) {
        rewindBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const startVal = video.getAttribute('data-start') ? parseFloat(video.getAttribute('data-start')) : 0;
          video.currentTime = Math.max(startVal, video.currentTime - 10);
        });
      }

      if (forwardBtn) {
        forwardBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const endVal = video.getAttribute('data-end') ? parseFloat(video.getAttribute('data-end')) : (video.duration || 0);
          video.currentTime = Math.min(endVal, video.currentTime + 10);
        });
      }

      if (volumeBtn) {
        const iconVolOn = volumeBtn.querySelector('.icon-volume-on');
        const iconVolOff = volumeBtn.querySelector('.icon-volume-off');
        volumeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          video.muted = !video.muted;
          if (video.muted) {
            if (iconVolOn) iconVolOn.style.display = 'none';
            if (iconVolOff) iconVolOff.style.display = 'block';
            if (volumeSlider) volumeSlider.value = 0;
          } else {
            if (iconVolOn) iconVolOn.style.display = 'block';
            if (iconVolOff) iconVolOff.style.display = 'none';
            if (volumeSlider) volumeSlider.value = video.volume || 1;
          }
        });
      }

      if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
          e.stopPropagation();
          const val = parseFloat(e.target.value);
          video.volume = val;
          if (val === 0) {
            video.muted = true;
          } else {
            video.muted = false;
          }
          if (volumeBtn) {
            const iconVolOn = volumeBtn.querySelector('.icon-volume-on');
            const iconVolOff = volumeBtn.querySelector('.icon-volume-off');
            if (video.muted) {
              if (iconVolOn) iconVolOn.style.display = 'none';
              if (iconVolOff) iconVolOff.style.display = 'block';
            } else {
              if (iconVolOn) iconVolOn.style.display = 'block';
              if (iconVolOff) iconVolOff.style.display = 'none';
            }
          }
        });
      }

      if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openCellularFullscreen(video);
        });
      }

      function formatTime(secs) {
        if (isNaN(secs)) return '00:00';
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = Math.floor(secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
      }

      video.addEventListener('timeupdate', () => {
        const startVal = video.getAttribute('data-start') ? parseFloat(video.getAttribute('data-start')) : 0;
        const endVal = video.getAttribute('data-end') ? parseFloat(video.getAttribute('data-end')) : null;

        // Limitar o fim do vídeo (carlos eduardo para em 6s)
        if (endVal !== null && video.currentTime >= endVal) {
          video.pause();
          video.currentTime = endVal;
          video.dispatchEvent(new Event('ended'));
          return;
        }

        // Evitar que o cursor de tempo volte para trás do tempo inicial (se definido)
        if (video.currentTime < startVal) {
          video.currentTime = startVal;
        }

        const duration = endVal !== null ? endVal : video.duration;
        if (duration) {
          const effectiveDuration = duration - startVal;
          const effectiveCurrent = Math.max(0, video.currentTime - startVal);
          const pct = (effectiveCurrent / effectiveDuration) * 100;
          if (progress) progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
          if (timeText) {
            timeText.textContent = `${formatTime(effectiveCurrent)} / ${formatTime(effectiveDuration)}`;
          }
        }
      });

      if (timeline) {
        timeline.addEventListener('click', (e) => {
          e.stopPropagation();
          const rect = timeline.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const width = rect.width;
          const startVal = video.getAttribute('data-start') ? parseFloat(video.getAttribute('data-start')) : 0;
          const endVal = video.getAttribute('data-end') ? parseFloat(video.getAttribute('data-end')) : video.duration;
          if (endVal) {
            const pct = clickX / width;
            video.currentTime = startVal + pct * (endVal - startVal);
          }
        });
      }

      video.addEventListener('play', () => {
        if (iconPlay) iconPlay.style.display = 'none';
        if (iconPause) iconPause.style.display = 'block';
      });
      video.addEventListener('pause', () => {
        if (iconPlay) iconPlay.style.display = 'block';
        if (iconPause) iconPause.style.display = 'none';
      });
    }

    function bindTestimonialCard(card) {
      if (!card || card.dataset.depBound === 'true') return;
      const video   = card.querySelector('.dep-video');
      const playBtn = card.querySelector('.dep-play-btn');

      if (!video) {
        card.dataset.depBound = 'true';
        return;
      }
      card.dataset.depBound = 'true';

      // Inicializa os controles customizados para este card
      setupCustomControls(card, video);

      // Evento de reprodução nativo do vídeo: sincroniza o visual e pausa outros
      video.addEventListener('play', () => {
        if (document.documentElement.dataset.ecIeEditing === 'true') {
          video.pause();
          return;
        }
        document.querySelectorAll('.dep-video-card').forEach(c => {
          if (c !== card) {
            const v = c.querySelector('.dep-video');
            if (v) v.pause();
          }
        });
        card.classList.add('playing');
      });

      // Evento de pausa nativo do vídeo: restaura botão play customizado e tag glass
      video.addEventListener('pause', () => {
        card.classList.remove('playing');
        card.classList.remove('touch-active');
      });

      // Evento de término do vídeo: limpa estados e retorna ao fragmento da thumbnail
      video.addEventListener('ended', () => {
        card.classList.remove('playing');
        card.classList.remove('touch-active');
        card.removeAttribute('data-started');
        
        // Retornar para o frame inicial
        const startVal = video.getAttribute('data-start') ? parseFloat(video.getAttribute('data-start')) : 0;
        video.currentTime = startVal;
      });

      // Interceptação de Fullscreen Nativo do elemento de vídeo do card
      video.addEventListener('webkitbeginfullscreen', (e) => {
        e.preventDefault();
        video.webkitExitFullscreen();
        openCellularFullscreen(video);
      });
      video.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement === video) {
          document.exitFullscreen().then(() => {
            openCellularFullscreen(video);
          });
        }
      });

      // Função de controle de reprodução
      function triggerPlay(e) {
        if (document.documentElement.dataset.ecIeEditing === 'true') return;
        e.stopPropagation();
        if (video.paused) {
          if (!card.hasAttribute('data-started')) {
            const startVal = video.getAttribute('data-start') ? parseFloat(video.getAttribute('data-start')) : 0;
            video.currentTime = startVal;
            card.setAttribute('data-started', 'true');
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }

      if (playBtn) playBtn.addEventListener('click', triggerPlay);
      
      // Permite alternar play/pause ao clicar em qualquer lugar do card (fora dos controles)
      card.addEventListener('click', function(e) {
        if (document.documentElement.dataset.ecIeEditing === 'true') return;
        if (card.classList.contains('playing') && e.pointerType === 'touch') {
          e.stopPropagation();
          e.preventDefault();
          if (!card.classList.contains('touch-active')) {
            card.classList.add('touch-active');
            // Remove a classe após 3 segundos
            clearTimeout(card.touchTimeout);
            card.touchTimeout = setTimeout(() => {
              card.classList.remove('touch-active');
            }, 3000);
          } else {
            card.classList.remove('touch-active');
            triggerPlay(e);
          }
        } else {
          triggerPlay(e);
        }
      });
    }

    cards.forEach(bindTestimonialCard);

    const dualContainer = document.querySelector('#sobre-2 .about-media-dual-videos');
    function syncDualMultiCarousel() {
      if (!dualContainer) return;
      const wrapperEl = dualContainer.closest('.about-media-wrapper');
      if (!wrapperEl) return;
      const cardCount = dualContainer.querySelectorAll(':scope > .dep-video-card').length;
      dualContainer.setAttribute('data-card-count', String(cardCount));
      if (cardCount > 2) {
        dualContainer.setAttribute('data-card-count-multi', 'true');
      } else {
        dualContainer.removeAttribute('data-card-count-multi');
      }

      let prevBtn = wrapperEl.querySelector(':scope > .about-dual-nav-btn.is-prev');
      let nextBtn = wrapperEl.querySelector(':scope > .about-dual-nav-btn.is-next');

      if (cardCount > 2) {
        if (!prevBtn) {
          prevBtn = document.createElement('button');
          prevBtn.type = 'button';
          prevBtn.className = 'about-dual-nav-btn is-prev';
          prevBtn.setAttribute('aria-label', 'Ver mídia anterior');
          prevBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
          prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const firstCard = dualContainer.querySelector(':scope > .dep-video-card');
            const step = firstCard ? firstCard.getBoundingClientRect().width + 8 : 230;
            dualContainer.scrollBy({ left: -step, behavior: 'smooth' });
          });
          wrapperEl.appendChild(prevBtn);
        }
        if (!nextBtn) {
          nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'about-dual-nav-btn is-next';
          nextBtn.setAttribute('aria-label', 'Ver próxima mídia');
          nextBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
          nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const firstCard = dualContainer.querySelector(':scope > .dep-video-card');
            const step = firstCard ? firstCard.getBoundingClientRect().width + 8 : 230;
            dualContainer.scrollBy({ left: step, behavior: 'smooth' });
          });
          wrapperEl.appendChild(nextBtn);
        }
      } else {
        if (prevBtn) prevBtn.remove();
        if (nextBtn) nextBtn.remove();
      }
    }

    if (dualContainer) {
      syncDualMultiCarousel();
      dualContainer.__ecRefreshDirectorCards = () => {
        dualContainer.querySelectorAll('.dep-video-card').forEach(bindTestimonialCard);
        syncDualMultiCarousel();
      };
    }

    /* ---- touch swipe (somente quando o módulo de navegação estiver disponível) ---- */
    const wrapper = document.querySelector('.testimonials-carousel-track-wrapper');
    const hasCarouselNavigation = typeof goTo === 'function' &&
      typeof updateCardWidth === 'function' &&
      typeof updateDots === 'function' &&
      typeof currentIndex !== 'undefined';

    if (wrapper && hasCarouselNavigation) {
      let startX = 0;
      wrapper.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
      wrapper.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) goTo(currentIndex + (dx < 0 ? 1 : -1));
      }, { passive: true });

      wrapper.setAttribute('tabindex', '0');
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-label', 'Depoimentos de clientes e parceiros');
      wrapper.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(currentIndex - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1); }
      });
    }

    /* ---- resize recalc ---- */
    if (hasCarouselNavigation) {
      window.addEventListener('resize', debounce(() => {
        updateCardWidth();
        updateDots();
        goTo(currentIndex);
      }, 150));

      /* ---- init ---- */
      updateDots();
      setTimeout(() => goTo(0), 300);
    }
  }


  /* ===================================================================
     Linha do Tempo Interativa "Nossa Trajetória"
     =================================================================== */
  function initTrajetoriaTimeline() {
    var data = [
      {
        year: "2015",
        title: "Fundação da ENDCONTROL Engenharia",
        desc: "Fundação em Belém (PA), focada em integridade mecânica, ensaios não destrutivos (ENDs) e inspeções de vasos sob pressão e caldeiras (NR-13).",
        img: "./assets/Paginas/SOLUCOES/05-gerenciamento-de-projetos/S2 CARD/endcontrol-institucional-lideranca-gestao-projetos-escritorio.webp"
      },
      {
        year: "2017",
        title: "Expansão para Mineração & Siderurgia",
        desc: "Parcerias estratégicas e consolidação em grandes complexos minerários e de alumina no Pará (Marabá, Paragominas e Carajás).",
        img: "./assets/Imagens-Diversas/Institucional/endcontrol-ultrassom-phased-array-inspecao-solda-dutos-tubulacoes.webp"
      },
      {
        year: "2019",
        title: "Pioneirismo em RBI e Acesso por Cordas",
        desc: "Implementação da metodologia de Inspeção Baseada em Risco (RBI) e certificação em Acesso por Cordas para auditorias em estruturas de grande altura.",
        img: "./assets/Paginas/SOLUCOES/08-adequacao-normativa/S2 CARD/endcontrol-inspecao-altura-nr35-escada-tanque-industrial.webp"
      },
      {
        year: "2021",
        title: "Consolidação Offshore & Petroquímica",
        desc: "Expansão da atuação para o setor de Óleo & Gás na Bacia de Campos (RJ) e indústrias petroquímicas no Polo de Camaçari (BA).",
        img: "./assets/Paginas/SOLUCOES/03-ensaios-nao-destrutivos/S2 CARD/endcontrol-ensaios-nao-destrutivos-ultrassom-medicao-espessura-naval.webp"
      },
      {
        year: "2024",
        title: "Inteligência Artificial & Diagnósticos Preditivos",
        desc: "Integração de modelos de IA e simulação 3D para previsibilidade de integridade, ultrapassando 1.300 equipamentos inspecionados e 800+ projetos concluídos.",
        img: "./assets/Paginas/SOLUCOES/01-integridade-estrutural/S2 CARD/endcontrol-integridade-estrutural-aquisicao-dados-planta-industrial.webp"
      }
    ];

    var timelineSec = document.getElementById('linha-tempo');
    if (!timelineSec) return;

    var imgEl = document.getElementById('trajetoria-active-img');
    var yearEl = document.getElementById('trajetoria-active-year');
    var titleEl = document.getElementById('trajetoria-active-title');
    var descEl = document.getElementById('trajetoria-active-desc');
    var nextBtn = document.getElementById('trajetoria-next-arrow-btn');
    var prevBtn = document.getElementById('trajetoria-prev-arrow-btn');
    var progressBar = document.getElementById('trajetoria-track-progress-bar');
    var nodes = document.querySelectorAll('.trajetoria-node');
    var scrollContainer = document.querySelector('.trajetoria-scroll-container');

    if (!imgEl || !yearEl || !titleEl || !descEl || nodes.length === 0) return;

    var currentIndex = 0;

    function updateArrowStates() {
      if (prevBtn) {
        if (currentIndex === 0) {
          prevBtn.classList.add('is-disabled');
        } else {
          prevBtn.classList.remove('is-disabled');
        }
      }
      if (nextBtn) {
        if (currentIndex === data.length - 1) {
          nextBtn.classList.add('is-disabled');
        } else {
          nextBtn.classList.remove('is-disabled');
        }
      }
    }

    function updateTimeline(index, animate) {
      if (index < 0 || index >= data.length) return;
      currentIndex = index;

      var item = data[index];

      // Atualiza nós ativos e completados
      nodes.forEach(function (node, i) {
        if (i === index) {
          node.classList.add('active');
          node.classList.remove('completed');
        } else if (i < index) {
          node.classList.add('completed');
          node.classList.remove('active');
        } else {
          node.classList.remove('active');
          node.classList.remove('completed');
        }
      });

      // Atualiza barra de progresso
      var percentage = (index / (data.length - 1)) * 100;
      if (progressBar) {
        progressBar.style.width = percentage + '%';
      }

      // Atualiza estado visual das setas
      updateArrowStates();

      // Animação de transição
      if (animate) {
        imgEl.classList.add('fade-out');
        yearEl.classList.add('fade-out');
        var detailsContainer = document.querySelector('.trajetoria-event-details');
        if (detailsContainer) {
          detailsContainer.classList.add('fade-out');
        }

        setTimeout(function () {
          imgEl.src = item.img;
          imgEl.alt = item.title;
          yearEl.textContent = item.year;
          titleEl.textContent = item.title;
          descEl.textContent = item.desc;

          imgEl.classList.remove('fade-out');
          yearEl.classList.remove('fade-out');
          if (detailsContainer) {
            detailsContainer.classList.remove('fade-out');
          }
        }, 300);
      } else {
        imgEl.src = item.img;
        imgEl.alt = item.title;
        yearEl.textContent = item.year;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
      }

      // Scroll mobile para centralizar nó ativo
      if (window.innerWidth <= 768 && scrollContainer) {
        var activeNode = nodes[index];
        if (activeNode) {
          var containerWidth = scrollContainer.offsetWidth;
          var nodeLeft = activeNode.offsetLeft;
          var nodeWidth = activeNode.offsetWidth;
          scrollContainer.scrollTo({
            left: nodeLeft - (containerWidth / 2) + (nodeWidth / 2),
            behavior: 'smooth'
          });
        }
      }
    }

    // Clique nos nós da timeline
    nodes.forEach(function (node, i) {
      node.addEventListener('click', function () {
        if (currentIndex !== i) {
          updateTimeline(i, true);
        }
      });
    });

    // Botão avançar (Next) - não é carrossel infinito
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var nextIndex = currentIndex + 1;
        if (nextIndex < data.length) {
          updateTimeline(nextIndex, true);
        }
      });
    }

    // Botão voltar (Prev) - não é carrossel infinito
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var prevIndex = currentIndex - 1;
        if (prevIndex >= 0) {
          updateTimeline(prevIndex, true);
        }
      });
    }

    // Gestos Swipe para navegar na timeline pelo mobile (arrastando a seção)
    var contentWrapper = document.querySelector('.trajetoria-content-wrapper');
    if (contentWrapper) {
      var touchStartX = 0;
      var touchStartY = 0;

      contentWrapper.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      contentWrapper.addEventListener('touchend', function (e) {
        if (!touchStartX) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;

        // Verifica se o movimento foi predominantemente horizontal e longo o suficiente
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
          if (dx < 0) {
            // Swipe esquerda -> avançar ano
            var nextIndex = currentIndex + 1;
            if (nextIndex < data.length) {
              updateTimeline(nextIndex, true);
            }
          } else {
            // Swipe direita -> voltar ano
            var prevIndex = currentIndex - 1;
            if (prevIndex >= 0) {
              updateTimeline(prevIndex, true);
            }
          }
        }
        touchStartX = 0;
        touchStartY = 0;
      }, { passive: true });
    }

    updateTimeline(0, false);
  }

  /* ===================================================================
     High-Performance Scroll Highlights Handler (Values + Metrics + Neon Cards)
     =================================================================== */
  function initMobileScrollHighlights() {
    var isMobile = window.innerWidth <= 680;

    // 1. Value blocks (Mobile only) - IntersectionObserver
    var valueBlocks = document.querySelectorAll('.about-premium-dark-section .value-block');
    if (valueBlocks.length > 0 && isMobile) {
      var valueObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('active', entry.isIntersecting);
        });
      }, {
        rootMargin: '0px 0px -40% 0px' // Threshold at 60% of viewport
      });
      valueBlocks.forEach(function (block) {
        valueObserver.observe(block);
      });
    }

    // 2. Metric cards (Desktop & Mobile) - IntersectionObserver
    var metricCards = document.querySelectorAll('.about-metrics-grid .metric-card');
    if (metricCards.length > 0) {
      var metricObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('active', entry.isIntersecting);
        });
      }, {
        rootMargin: '0px 0px -30% 0px' // Threshold at 70% of viewport
      });
      metricCards.forEach(function (card) {
        metricObserver.observe(card);
      });
    }

    // 3. Neon cards (Missão, Visão, Valores) - Gated Scroll on Mobile / Observer on Desktop
    var neonCards = document.querySelectorAll('#diretrizes .neon-card');
    var diretrizesSection = document.getElementById('diretrizes');

    if (neonCards.length > 0 && diretrizesSection) {
      if (isMobile) {
        var isSectionVisible = false;
        var ticking = false;

        function handleNeonScroll() {
          var viewportHeight = window.innerHeight;
          var closestCard = null;
          var minDistance = Infinity;
          var viewportCenter = viewportHeight * 0.50;

          neonCards.forEach(function (card) {
            var rect = card.getBoundingClientRect();
            var cardCenter = rect.top + rect.height / 2;
            var distance = Math.abs(cardCenter - viewportCenter);

            if (rect.bottom > 0 && rect.top < viewportHeight) {
              if (distance < minDistance) {
                minDistance = distance;
                closestCard = card;
              }
            }
          });

          neonCards.forEach(function (card) {
            if (card === closestCard) {
              card.classList.add('active');
            } else {
              card.classList.remove('active');
            }
          });
        }

        function onScrollTick() {
          if (!ticking) {
            window.requestAnimationFrame(function () {
              handleNeonScroll();
              ticking = false;
            });
            ticking = true;
          }
        }

        var sectionObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (!isSectionVisible) {
                isSectionVisible = true;
                window.addEventListener('scroll', onScrollTick, { passive: true });
                handleNeonScroll();
              }
            } else {
              if (isSectionVisible) {
                isSectionVisible = false;
                window.removeEventListener('scroll', onScrollTick);
                neonCards.forEach(function (card) {
                  card.classList.remove('active');
                });
              }
            }
          });
        }, {
          rootMargin: '100px 0px 100px 0px'
        });

        sectionObserver.observe(diretrizesSection);
      } else {
        var neonObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            entry.target.classList.toggle('active', entry.isIntersecting);
          });
        }, {
          rootMargin: '0px 0px -25% 0px'
        });
        neonCards.forEach(function (card) {
          neonObserver.observe(card);
        });
      }
    }
  }

  /* ===================================================================
     Hero Background Photo Slideshow (Arrow Navigation + Auto-Play)
     =================================================================== */
  function initHeroSlider() {
    var sliderContainer = document.querySelector('.hero-bg-slider');
    if (!sliderContainer) return;

    var photos = sliderContainer.querySelectorAll('.hero-bg-photo');
    if (photos.length < 2) return;

    var prevBtn = document.getElementById('heroArrowPrev');
    var nextBtn = document.getElementById('heroArrowNext');

    var currentIndex = 0;
    photos.forEach(function (p, idx) {
      if (p.classList.contains('active')) {
        currentIndex = idx;
      }
    });

    var slideInterval = null;
    var transitionTimeout = null;
    var INTERVAL_TIME = 5000; // 5 segundos por fotografia

    // Pre-carregar imagens para transição fluida
    photos.forEach(function (img) {
      if (img.src) {
        var temp = new Image();
        temp.src = img.src;
      }
    });

    function goToSlide(index) {
      if (index === currentIndex) return;
      var prevPhoto = photos[currentIndex];
      currentIndex = (index + photos.length) % photos.length;
      var nextPhoto = photos[currentIndex];

      if (transitionTimeout) {
        clearTimeout(transitionTimeout);
      }

      // Garante limpeza prévia de prev-active
      photos.forEach(function (p) {
        p.classList.remove('prev-active');
      });

      // Foto anterior mantida visível por baixo durante a transição
      prevPhoto.classList.remove('active');
      prevPhoto.classList.add('prev-active');

      // Nova foto entra por cima com fade suave
      nextPhoto.classList.add('active');

      // Remove prev-active após a transição de 1.6s
      transitionTimeout = setTimeout(function () {
        prevPhoto.classList.remove('prev-active');
      }, 1600);
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    var isHeroVisible = true;
    function isInlineEditing() {
      return document.documentElement.dataset.ecIeEditing === 'true';
    }

    function startTimer() {
      stopTimer();
      if (isInlineEditing() || !isHeroVisible || document.hidden) return;
      slideInterval = setInterval(function () {
        if (!isInlineEditing()) {
          nextSlide();
        }
      }, INTERVAL_TIME);
    }

    function stopTimer() {
      if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
      }
    }

    function resetTimer() {
      startTimer();
    }

    // Eventos Exclusivos dos Botões de Seta
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        prevSlide();
        resetTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        nextSlide();
        resetTimer();
      });
    }

    // Pausar transição quando a aba estiver em segundo plano para economia de memória
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopTimer();
      } else if (isHeroVisible) {
        startTimer();
      }
    });

    new MutationObserver(function () {
      if (isInlineEditing()) {
        stopTimer();
      } else if (isHeroVisible && !document.hidden) {
        startTimer();
      }
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-ec-ie-editing']
    });

    // Pausar transição quando a seção Hero rolar para fora do viewport
    if ('IntersectionObserver' in window) {
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isHeroVisible = entry.isIntersecting;
          if (isHeroVisible && !document.hidden) {
            startTimer();
          } else {
            stopTimer();
          }
        });
      }, { threshold: 0.05 });
      heroObserver.observe(sliderContainer);
    } else {
      startTimer();
    }
  }

  /* ===================================================================
     Navegação Manual por Setas (Setores que Atendemos)
     =================================================================== */
  function initSectorsMarquee() {
    const track = document.querySelector('.sectors-marquee-track');
    const btnUp = document.getElementById('sectorsNavUp');
    const btnDown = document.getElementById('sectorsNavDown');
    const cardPanel = document.querySelector('.info-card-panel--marquee');

    if (!track) return;

    function getCurrentY() {
      const style = window.getComputedStyle(track);
      const matrix = new WebKitCSSMatrix(style.transform);
      return matrix.m42 || 0;
    }

    if (btnUp) {
      btnUp.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const currentY = getCurrentY();
        track.style.animation = 'none';
        let newY = currentY + 34;
        if (newY > 0) newY = -(track.scrollHeight / 2);
        track.style.transform = `translateY(${newY}px)`;
      });
    }

    if (btnDown) {
      btnDown.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const currentY = getCurrentY();
        track.style.animation = 'none';
        let newY = currentY - 34;
        if (Math.abs(newY) >= track.scrollHeight / 2) newY = 0;
        track.style.transform = `translateY(${newY}px)`;
      });
    }

    if (cardPanel) {
      cardPanel.addEventListener('mouseleave', function () {
        if (document.documentElement.dataset.ecIeEditing === 'true') return;
        if (track.style.animation === 'none') {
          track.style.animation = 'sectorsScrollUp 24s linear infinite';
        }
      });
    }

    new MutationObserver(function () {
      if (document.documentElement.dataset.ecIeEditing !== 'true' && track.style.animation === 'none') {
        track.style.animation = 'sectorsScrollUp 24s linear infinite';
      }
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-ec-ie-editing']
    });
  }

  function initProcessInteractions() {
    document.querySelectorAll('.sn-process-track-zone').forEach(function (track) {
      const units = Array.prototype.slice.call(track.querySelectorAll('.sn-step-unit'));
      if (!units.length) return;

      const firstUnit = units[0];
      const firstNode = firstUnit.querySelector('.sn-step-node');
      let resetTimer = null;
      const RESET_DELAY = 1600; // Retorna suavemente para o passo 01 após 1.6s

      function clearResetTimer() {
        if (resetTimer) {
          clearTimeout(resetTimer);
          resetTimer = null;
        }
      }

      function scheduleReset() {
        clearResetTimer();
        resetTimer = setTimeout(function () {
          units.forEach(function (u) {
            u.classList.remove('is-active');
          });
          track.classList.remove('has-other-hover');
          if (firstNode) firstNode.classList.add('sn-step-node-filled');
        }, RESET_DELAY);
      }

      function activateUnit(index) {
        clearResetTimer();
        units.forEach(function (u, i) {
          if (i === index) {
            u.classList.add('is-active');
          } else {
            u.classList.remove('is-active');
          }
        });

        if (index > 0) {
          track.classList.add('has-other-hover');
          if (firstNode) firstNode.classList.remove('sn-step-node-filled');
        } else {
          track.classList.remove('has-other-hover');
          if (firstNode) firstNode.classList.add('sn-step-node-filled');
        }
      }

      units.forEach(function (unit, index) {
        unit.addEventListener('mouseenter', function () {
          activateUnit(index);
        });

        unit.addEventListener('focusin', function () {
          activateUnit(index);
        });

        unit.addEventListener('mouseleave', function () {
          scheduleReset();
        });

        unit.addEventListener('focusout', function () {
          scheduleReset();
        });
      });

      track.addEventListener('mouseleave', function () {
        scheduleReset();
      });
    });
  }

  /* ===================================================================
     Carrossel Interativo de Indicadores do Hero com Destaque Individual
     - 3 grupos de 4 indicadores (todos os 12 indicadores oficiais da Home)
     - Destaque individual com contagem fluida e barra de progresso suave
     - Alternância suave de cor de fundo entre os grupos (#67A8B8 e #00ACE4)
     - Navegação por setas (1 a 1 com avanço contínuo entre grupos)
     - Dots centralizados na base da seção
     - Hover desktop preciso na .hero-focus-zone com retomada suave
     - Mobile: 2 indicadores por vez, swipe com scroll-snap e pausa ao toque
     - Pausa em abas ocultas e fora da tela (IntersectionObserver)
     - Total suporte a acessibilidade (aria-labels, teclado, prefers-reduced-motion)
     =================================================================== */
  /* ===================================================================
     Contador Split-Flap dos Indicadores do Hero (V15 Fade Residual)
     - Split-Flap mecânico com folheamento 3D realista dígito a dígito
     - 2 grupos com alternância de cor primária (#67A8B8) e secundária (#00ACE4)
     - Dobra mecânica de barra inteira (V13/V15 Flip-Clock com Fade Residual)
     - Avanço progressivo de foco (0 a 3) com aceleração gradual de contagem
     - Pausa e foco ao passar o mouse ou focar por teclado
     - Controles de navegação (setas e dots interativos)
     - Suporte a swipe touch mobile e scroll responsivo
     - Pausa de animações quando a aba ou seção estiver fora de vista
     =================================================================== */
  function initHeroIndicatorsCarousel() {
    var container = document.getElementById("heroBenefitsBar") || document.querySelector(".hero-benefits-bar");
    if (!container) return;

    var live = container.querySelector("#live") || document.getElementById("live");
    var track = container.querySelector("#track") || document.getElementById("track");
    var groupFlip = container.querySelector("#groupFlip") || document.getElementById("groupFlip");
    var dots = container.querySelector("#dots") || document.getElementById("dots");
    var prev = container.querySelector("#prev") || document.getElementById("prev");
    var next = container.querySelector("#next") || document.getElementById("next");

    if (!live || !track || !groupFlip || !dots || !prev || !next) return;

    var DEFAULT_ITEMS = [
      { value: "+18", label: "anos de experiência" },
      { value: "+27", label: "estados alcançados" },
      { value: "96%", label: "índice de satisfação" },
      { value: "24h", label: "monitoramento contínuo" },
      { value: "100%", label: "atuação em todo o Brasil" },
      { value: "+1.250", label: "projetos entregues" },
      { value: "+120", label: "grandes clientes atendidos" },
      { value: "0%", label: "paradas não programadas" }
    ];

    function escapeHtml(raw) {
      return String(raw || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function buildGroupsFromItems(items) {
      var list = Array.isArray(items) && items.length > 0 ? items : DEFAULT_ITEMS;
      var colors = ["#67A8B8", "#00ACE4"];
      var groups = [];
      for (var i = 0; i < list.length; i += 4) {
        groups.push({
          color: colors[groups.length % colors.length],
          items: list.slice(i, i + 4).map(function (entry) {
            return {
              value: String(entry.value || ""),
              label: String(entry.label || "")
            };
          })
        });
      }
      return groups;
    }

    var GROUPS = buildGroupsFromItems(DEFAULT_ITEMS);
    var cmsIndicatorsAttr = container.getAttribute("data-cms-indicators");
    if (cmsIndicatorsAttr) {
      try {
        var parsedIndicators = JSON.parse(cmsIndicatorsAttr);
        if (Array.isArray(parsedIndicators) && parsedIndicators.length > 0) {
          GROUPS = buildGroupsFromItems(parsedIndicators);
        }
      } catch (e) {
        // Fallback to default indicators
      }
    }

    var DIGIT_FLIP = 145;
    var GROUP_CLOSE = 500;
    var GROUP_PAUSE = 70;
    var GROUP_OPEN = 540;
    var GROUP_SETTLE = 70;
    var CONTENT_FADE_OUT = 180;
    var CONTENT_FADE_IN_DELAY = 90;
    var CONTENT_FADE_IN = 320;
    var FOCUS_STEP = 1450;
    var ALL_WHITE_HOLD = 1500;
    var MOTION_BEAT = 185;

    var groupIndex = 0;
    var focusStage = 0;

    var focusTimer = null;
    var groupTimer = null;
    var motionTimer = null;

    var paused = false;
    var changing = false;
    var motionToken = 0;

    var pointerDown = false;
    var startX = 0;
    var startScroll = 0;

    var counterState = [];
    var isOffscreen = false;
    var isTabHidden = false;

    var wait = function (ms) {
      return new Promise(function (resolve) {
        setTimeout(resolve, ms);
      });
    };

    function parseValue(raw) {
      var prefixMatch = raw.match(/^[^\d]*/);
      var suffixMatch = raw.match(/[^\d]*$/);
      var prefix = prefixMatch ? prefixMatch[0] : "";
      var suffix = suffixMatch ? suffixMatch[0] : "";
      var digits = raw.replace(/\D/g, "");
      var target = Number(digits || 0);
      var thousands = /\d\.\d{3}/.test(raw);
      return { prefix: prefix, suffix: suffix, target: target, thousands: thousands };
    }

    function digitHTML(value) {
      return (
        '<span class="digit" data-value="' + value + '">' +
          '<span class="upper"><span>' + value + '</span></span>' +
          '<span class="lower"><span>' + value + '</span></span>' +
          '<span class="flip-upper"><span>' + value + '</span></span>' +
          '<span class="flip-lower"><span>' + value + '</span></span>' +
        '</span>'
      );
    }

    function getDigits(number, width) {
      return String(number).padStart(width, "0").split("");
    }

    function valueHTML(item, final) {
      var meta = parseValue(item.value);
      var width = Math.max(1, String(meta.target).length);
      var initial = final ? meta.target : 0;
      var chars = getDigits(initial, width);

      var safePrefix = escapeHtml(meta.prefix);
      var safeSuffix = escapeHtml(meta.suffix);

      var html = "";

      if (safePrefix) {
        html += '<span class="affix">' + safePrefix + '</span>';
      }

      chars.forEach(function (character, index) {
        html += digitHTML(character);

        if (meta.thousands && chars.length - index - 1 === 3) {
          html += '<span class="affix">.</span>';
        }
      });

      if (safeSuffix) {
        html += '<span class="affix">' + safeSuffix + '</span>';
      }

      return '<div class="value" data-width="' + width + '">' + html + '</div>';
    }

    function metricHTML(item, index, final) {
      var safeAria = escapeHtml(item.value + ", " + item.label);
      var safeLabel = escapeHtml(item.label);
      return (
        '<article class="metric" data-i="' + index + '">' +
          '<div class="hit" tabindex="0" aria-label="' + safeAria + '">' +
            valueHTML(item, final) +
            '<div class="label">' + safeLabel + '</div>' +
          '</div>' +
        '</article>'
      );
    }

    function groupHTML(group, final) {
      if (final === undefined) final = true;
      return (
        '<div class="track">' +
          group.items.map(function (item, index) {
            return metricHTML(item, index, final);
          }).join("") +
        '</div>'
      );
    }

    function metrics() {
      return Array.prototype.slice.call(track.querySelectorAll(".metric"));
    }

    function render() {
      var group = GROUPS[groupIndex];

      live.style.backgroundColor = group.color;
      container.classList.toggle("theme-color-a", groupIndex === 0);
      container.classList.toggle("theme-color-b", groupIndex === 1);

      track.innerHTML = group.items.map(function (item, index) {
        return metricHTML(item, index, false);
      }).join("");

      counterState = group.items.map(function (item) {
        var meta = parseValue(item.value);
        return {
          current: 0,
          target: meta.target,
          item: item,
          busy: false,
          finished: meta.target === 0
        };
      });

      wireHover();
      renderDots();

      focusStage = 0;
      paintFocus();

      startMotionEngine();
      scheduleFocusAdvance();
    }

    function renderDots() {
      dots.innerHTML = GROUPS.map(function (_, index) {
        return (
          '<button class="dot ' + (index === groupIndex ? "active" : "") + '" ' +
            'data-g="' + index + '" aria-label="Grupo ' + (index + 1) + '">' +
          '</button>'
        );
      }).join("");

      var dotEls = dots.querySelectorAll(".dot");
      dotEls.forEach(function (dot) {
        dot.addEventListener("click", function () {
          var target = Number(dot.dataset.g);
          if (target !== groupIndex) {
            flipToGroup(target);
          }
        });
      });
    }

    function flipDigit(element, newValue) {
      var oldValue = element.dataset.value;

      if (oldValue === newValue) {
        return Promise.resolve();
      }

      var upper = element.querySelector(".upper > span");
      var lower = element.querySelector(".lower > span");
      var movingUpper = element.querySelector(".flip-upper > span");
      var movingLower = element.querySelector(".flip-lower > span");

      upper.textContent = newValue;
      lower.textContent = newValue;
      movingUpper.textContent = oldValue;
      movingLower.textContent = newValue;

      element.classList.remove("flipping");
      void element.offsetWidth;
      element.classList.add("flipping");

      return new Promise(function (resolve) {
        setTimeout(function () {
          element.dataset.value = newValue;
          element.classList.remove("flipping");

          upper.textContent = newValue;
          lower.textContent = newValue;
          movingUpper.textContent = newValue;
          movingLower.textContent = newValue;

          resolve();
        }, DIGIT_FLIP + 8);
      });
    }

    async function setNumber(valueElement, number, item, token) {
      if (token !== motionToken) {
        return false;
      }

      var meta = parseValue(item.value);
      var width = Number(valueElement.dataset.width);
      var wanted = getDigits(number, width);
      var digitElements = Array.prototype.slice.call(valueElement.querySelectorAll(".digit"));

      var flips = [];

      digitElements.forEach(function (digit, index) {
        if (digit.dataset.value !== wanted[index]) {
          flips.push(flipDigit(digit, wanted[index]));
        }
      });

      if (flips.length) {
        await Promise.all(flips);
      }

      return token === motionToken;
    }

    function velocityFor(index, state) {
      if (state.finished) {
        return 0;
      }

      var remaining = state.target - state.current;

      if (remaining <= 0) {
        return 0;
      }

      var distance = index - focusStage;

      if (distance < 0) {
        return remaining;
      }

      if (distance === 0) {
        return Math.max(1, Math.ceil(remaining * 0.22));
      }

      if (distance === 1) {
        return Math.max(1, Math.ceil(state.target * 0.035));
      }

      if (distance === 2) {
        return Math.max(1, Math.ceil(state.target * 0.018));
      }

      return Math.max(1, Math.ceil(state.target * 0.009));
    }

    async function motionBeat(token) {
      if (changing || paused || token !== motionToken || isOffscreen || isTabHidden || document.documentElement.dataset.ecIeEditing === "true") {
        return;
      }

      var allMetrics = metrics();

      var updates = counterState.map(async function (state, index) {
        if (state.busy || state.finished) {
          return;
        }

        var velocity = velocityFor(index, state);

        if (velocity <= 0) {
          return;
        }

        var nextValue = Math.min(state.target, state.current + velocity);

        if (nextValue === state.current) {
          return;
        }

        var metric = allMetrics[index];
        if (!metric) {
          return;
        }

        var valueElement = metric.querySelector(".value");

        state.busy = true;

        var valid = await setNumber(
          valueElement,
          nextValue,
          state.item,
          token
        );

        if (valid) {
          state.current = nextValue;

          if (state.current >= state.target) {
            state.current = state.target;
            state.finished = true;
          }
        }

        state.busy = false;
      });

      await Promise.all(updates);
    }

    function startMotionEngine() {
      clearInterval(motionTimer);

      var token = ++motionToken;

      motionBeat(token);

      motionTimer = setInterval(function () {
        motionBeat(token);
      }, MOTION_BEAT);
    }

    function paintFocus() {
      metrics().forEach(function (metric, index) {
        metric.classList.toggle("lit", index <= focusStage);
        metric.classList.toggle("focused", index === focusStage);
      });

      ensureVisible(focusStage);
    }

    function maxFocusIndex() {
      var currentGroup = GROUPS[groupIndex];
      return Math.max(0, (currentGroup && currentGroup.items ? currentGroup.items.length : 1) - 1);
    }

    function clearSequenceTimers() {
      clearTimeout(focusTimer);
      clearTimeout(groupTimer);
    }

    function scheduleFocusAdvance() {
      clearSequenceTimers();

      if (paused || changing || isOffscreen || isTabHidden || document.documentElement.dataset.ecIeEditing === "true") {
        return;
      }

      if (focusStage < maxFocusIndex()) {
        focusTimer = setTimeout(function () {
          focusStage += 1;
          paintFocus();
          scheduleFocusAdvance();
        }, FOCUS_STEP);

        return;
      }

      groupTimer = setTimeout(async function () {
        var allMetrics = metrics();
        var token = motionToken;

        await Promise.all(
          counterState.map(async function (state, index) {
            if (state.current < state.target) {
              var value = allMetrics[index] ? allMetrics[index].querySelector(".value") : null;

              if (value) {
                await setNumber(value, state.target, state.item, token);
                state.current = state.target;
                state.finished = true;
              }
            }
          })
        );

        await wait(320);

        if (GROUPS.length > 1) {
          flipToGroup((groupIndex + 1) % GROUPS.length);
        } else {
          focusStage = 0;
          paintFocus();
          scheduleFocusAdvance();
        }

      }, FOCUS_STEP + ALL_WHITE_HOLD);
    }

    function resume() {
      if (paused || changing || isOffscreen || isTabHidden) {
        return;
      }

      startMotionEngine();
      scheduleFocusAdvance();
    }

    function manualFocus(index) {
      focusStage = Math.max(0, Math.min(index, maxFocusIndex()));
      paintFocus();
    }

    function stepIndicator(direction) {
      if (changing) {
        return;
      }

      clearSequenceTimers();

      var nextFocus = focusStage + direction;

      if (nextFocus > maxFocusIndex()) {
        if (GROUPS.length > 1) {
          flipToGroup((groupIndex + 1) % GROUPS.length);
        } else {
          manualFocus(0);
          if (!paused && !isOffscreen && !isTabHidden) {
            focusTimer = setTimeout(scheduleFocusAdvance, 700);
          }
        }
        return;
      }

      if (nextFocus < 0) {
        if (GROUPS.length > 1) {
          var target =
            (groupIndex - 1 + GROUPS.length) %
            GROUPS.length;
          var targetMax = Math.max(0, (GROUPS[target] && GROUPS[target].items ? GROUPS[target].items.length : 1) - 1);
          flipToGroup(target, targetMax);
        } else {
          manualFocus(maxFocusIndex());
          if (!paused && !isOffscreen && !isTabHidden) {
            focusTimer = setTimeout(scheduleFocusAdvance, 700);
          }
        }
        return;
      }

      manualFocus(nextFocus);

      if (!paused && !isOffscreen && !isTabHidden) {
        focusTimer = setTimeout(scheduleFocusAdvance, 700);
      }
    }

    async function flipToGroup(targetGroup, startingFocus) {
      if (startingFocus === undefined) startingFocus = 0;
      if (changing || targetGroup === groupIndex) {
        return;
      }

      changing = true;

      clearSequenceTimers();
      clearInterval(motionTimer);

      ++motionToken;

      var oldGroup = GROUPS[groupIndex];
      var newGroup = GROUPS[targetGroup];

      /* Remove os números/labels atuais antes da dobra mecânica */
      live.classList.remove(
        "content-entering",
        "content-visible"
      );
      live.classList.add("content-leaving");

      await wait(CONTENT_FADE_OUT);

      groupFlip.innerHTML = (
        '<!-- NEW TOP fica aguardando atrás da aba superior antiga -->' +
        '<div class="group-half top static-new-top">' +
          '<div class="half-content" style="background:' + newGroup.color + '">' +
            groupHTML(newGroup, true) +
          '</div>' +
        '</div>' +

        '<!-- OLD BOTTOM permanece estático até a abertura da nova metade inferior -->' +
        '<div class="group-half bottom static-old-bottom">' +
          '<div class="half-content" style="background:' + oldGroup.color + '">' +
            groupHTML(oldGroup, true) +
          '</div>' +
        '</div>' +

        '<!-- Aba física superior antiga -->' +
        '<div class="group-half top moving-old-top">' +
          '<div class="half-content" style="background:' + oldGroup.color + '">' +
            groupHTML(oldGroup, true) +
          '</div>' +
        '</div>' +

        '<!-- Aba física inferior nova -->' +
        '<div class="group-half bottom moving-new-bottom">' +
          '<div class="half-content" style="background:' + newGroup.color + '">' +
            groupHTML(newGroup, true) +
          '</div>' +
        '</div>' +

        '<div class="group-hinge"></div>'
      );

      groupFlip.classList.add("running");

      var oldTop = groupFlip.querySelector(".moving-old-top");
      var newBottom = groupFlip.querySelector(".moving-new-bottom");

      await new Promise(function (resolve) {
        requestAnimationFrame(function () {
          requestAnimationFrame(resolve);
        });
      });

      live.style.opacity = "0";

      var reducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reducedMotion && oldTop && newBottom) {
        /* FASE 1: Aba superior antiga fecha de 0deg a -89.6deg */
        groupFlip.classList.add("phase-close");

        var closeAnimation = oldTop.animate(
          [
            { offset: 0, transform: "rotateX(0deg)", filter: "brightness(1)" },
            { offset: 0.30, transform: "rotateX(-18deg)", filter: "brightness(.98)" },
            { offset: 0.65, transform: "rotateX(-54deg)", filter: "brightness(.88)" },
            { offset: 0.88, transform: "rotateX(-79deg)", filter: "brightness(.77)" },
            { offset: 1, transform: "rotateX(-89.6deg)", filter: "brightness(.70)" }
          ],
          {
            duration: GROUP_CLOSE,
            easing: "cubic-bezier(.40,.02,.61,1)",
            fill: "forwards"
          }
        );

        if (closeAnimation && closeAnimation.finished) {
          await closeAnimation.finished;
        } else {
          await wait(GROUP_CLOSE);
        }

        groupFlip.classList.remove("phase-close");

        /* Parada mecânica na dobradiça */
        await wait(GROUP_PAUSE);

        /* FASE 2: Aba inferior nova abre de +89.6deg a 0deg */
        groupFlip.classList.add("phase-open");

        var openAnimation = newBottom.animate(
          [
            { offset: 0, transform: "rotateX(89.6deg)", filter: "brightness(.70)" },
            { offset: 0.18, transform: "rotateX(79deg)", filter: "brightness(.76)" },
            { offset: 0.52, transform: "rotateX(48deg)", filter: "brightness(.87)" },
            { offset: 0.82, transform: "rotateX(14deg)", filter: "brightness(.97)" },
            { offset: 1, transform: "rotateX(0deg)", filter: "brightness(1)" }
          ],
          {
            duration: GROUP_OPEN,
            easing: "cubic-bezier(.18,.72,.22,1)",
            fill: "forwards"
          }
        );

        if (openAnimation && openAnimation.finished) {
          await openAnimation.finished;
        } else {
          await wait(GROUP_OPEN);
        }

        groupFlip.classList.remove("phase-open");

        await wait(GROUP_SETTLE);
      }

      groupFlip.classList.remove("running");
      groupFlip.innerHTML = "";

      groupIndex = targetGroup;

      live.classList.remove(
        "content-leaving",
        "content-visible"
      );
      live.classList.add("content-entering");

      live.style.opacity = "1";
      changing = false;

      render();

      await wait(CONTENT_FADE_IN_DELAY);

      live.classList.remove("content-entering");
      live.classList.add("content-visible");

      await wait(CONTENT_FADE_IN);

      live.classList.remove("content-visible");

      if (startingFocus > 0) {
        clearSequenceTimers();
        focusStage = Math.min(startingFocus, maxFocusIndex());
        paintFocus();

        groupTimer = setTimeout(function () {
          if (GROUPS.length > 1) {
            flipToGroup((groupIndex + 1) % GROUPS.length);
          }
        }, FOCUS_STEP + ALL_WHITE_HOLD);
      }
    }

    function ensureVisible(index) {
      if (window.innerWidth > 820) {
        return;
      }

      var all = metrics();
      var metric = all[index];

      if (!metric) {
        return;
      }

      var left = metric.offsetLeft;
      var right = left + metric.offsetWidth;
      var viewLeft = track.scrollLeft;
      var viewRight = viewLeft + track.clientWidth;

      if (left < viewLeft) {
        track.scrollTo({ left: left, behavior: "smooth" });
      } else if (right > viewRight) {
        track.scrollTo({
          left: right - track.clientWidth,
          behavior: "smooth"
        });
      }
    }

    function wireHover() {
      track.querySelectorAll(".metric").forEach(function (metric) {
        var index = Number(metric.dataset.i);
        var hit = metric.querySelector(".hit");
        if (!hit) return;

        hit.addEventListener("mouseenter", function () {
          if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
            return;
          }

          paused = true;
          clearSequenceTimers();

          focusStage = index;
          paintFocus();
        });

        hit.addEventListener("mouseleave", function () {
          if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
            return;
          }

          paused = false;
          setTimeout(resume, 380);
        });

        hit.addEventListener("focus", function () {
          paused = true;
          clearSequenceTimers();
          focusStage = index;
          paintFocus();
        });

        hit.addEventListener("blur", function () {
          paused = false;
          setTimeout(resume, 380);
        });
      });
    }

    prev.addEventListener("click", function () { stepIndicator(-1); });
    next.addEventListener("click", function () { stepIndicator(1); });

    track.addEventListener("pointerdown", function (event) {
      if (window.innerWidth > 820) {
        return;
      }

      pointerDown = true;
      paused = true;
      clearSequenceTimers();

      startX = event.clientX;
      startScroll = track.scrollLeft;

      if (track.setPointerCapture) {
        track.setPointerCapture(event.pointerId);
      }
    });

    track.addEventListener("pointermove", function (event) {
      if (!pointerDown) {
        return;
      }

      track.scrollLeft = startScroll - (event.clientX - startX);
    });

    track.addEventListener("pointerup", function (event) {
      if (!pointerDown) {
        return;
      }

      pointerDown = false;

      var dx = event.clientX - startX;

      paused = false;

      if (Math.abs(dx) > 36) {
        stepIndicator(dx < 0 ? 1 : -1);
      } else {
        setTimeout(resume, 350);
      }
    });

    track.addEventListener("pointercancel", function () {
      pointerDown = false;
      paused = false;
      setTimeout(resume, 350);
    });

    // Pausa animações se a aba for colocada em background
    document.addEventListener("visibilitychange", function () {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        clearSequenceTimers();
        clearInterval(motionTimer);
      } else if (!isOffscreen) {
        resume();
      }
    });

    // IntersectionObserver: só executa animações e timers quando visível na tela
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            isOffscreen = false;
            if (!isTabHidden) {
              resume();
            }
          } else {
            isOffscreen = true;
            clearSequenceTimers();
            clearInterval(motionTimer);
          }
        });
      }, { threshold: 0.15 });

      observer.observe(container);
    }

    container.__ecUpdateIndicators = function (nextItems) {
      clearSequenceTimers();
      clearInterval(motionTimer);
      ++motionToken;
      changing = false;
      groupFlip.classList.remove("running", "phase-close", "phase-open");
      groupFlip.innerHTML = "";
      live.style.opacity = "1";
      live.classList.remove("content-leaving", "content-entering", "content-visible");
      GROUPS = buildGroupsFromItems(nextItems);
      groupIndex = 0;
      focusStage = 0;
      render();
    };

    render();
  }

  function initClientsCarousel() {
    var marquee = document.querySelector("#clientes .logo-marquee") || document.querySelector(".logo-marquee");
    if (!marquee || marquee.dataset.jsMarquee === "true") return;

    marquee.dataset.jsMarquee = "true";

    var prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "logo-marquee__arrow logo-marquee__arrow--prev";
    prevBtn.setAttribute("aria-label", "Logos anteriores");
    prevBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';

    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "logo-marquee__arrow logo-marquee__arrow--next";
    nextBtn.setAttribute("aria-label", "Próximos logos");
    nextBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

    marquee.appendChild(prevBtn);
    marquee.appendChild(nextBtn);

    var hovered = false;
    var isOffscreen = false;
    var loopWidth = 0;
    var offset = 0;
    var pendingStep = 0;
    var lastTime = 0;
    var SPEED_PX_PER_SEC = 42;

    function getTracks() {
      return Array.prototype.filter.call(marquee.children, function (child) {
        return child.classList && child.classList.contains("logo-marquee__track");
      });
    }

    function measureLoop() {
      var tracks = getTracks();
      if (!tracks.length) return 0;
      var w = tracks[0].getBoundingClientRect().width;
      if (w > 0) loopWidth = w;
      return loopWidth;
    }

    function applyTransform() {
      if (loopWidth <= 0) return;
      var wrapped = ((offset % loopWidth) + loopWidth) % loopWidth;
      offset = wrapped;
      var tracks = getTracks();
      for (var i = 0; i < tracks.length; i++) {
        tracks[i].style.transform = "translate3d(" + (-wrapped).toFixed(2) + "px, 0, 0)";
      }
    }

    marquee.addEventListener("mouseenter", function () {
      hovered = true;
    });
    marquee.addEventListener("mouseleave", function () {
      hovered = false;
    });

    prevBtn.addEventListener("click", function () {
      pendingStep -= 260;
    });
    nextBtn.addEventListener("click", function () {
      pendingStep += 260;
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isOffscreen = !entry.isIntersecting;
        });
      }, { threshold: 0.05 });
      observer.observe(marquee);
    }

    marquee.__ecRefreshClientLogos = function () {
      loopWidth = 0;
      offset = 0;
      pendingStep = 0;
      measureLoop();
      applyTransform();
    };

    function tick(now) {
      if (!lastTime) lastTime = now;
      var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      var isEditingActive = document.documentElement.dataset.ecIeEditing === "true";
      if (!isEditingActive && !document.hidden && !isOffscreen) {
        if (loopWidth <= 0) measureLoop();
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!hovered) {
          var speed = reducedMotion ? 22 : SPEED_PX_PER_SEC;
          offset += speed * dt;
        }
        if (Math.abs(pendingStep) > 0.4) {
          var step = pendingStep * 0.16;
          offset += step;
          pendingStep -= step;
        } else {
          pendingStep = 0;
        }
        applyTransform();
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     Bootstrap
     =================================================================== */
  function bootstrapMain() {
    initCanonicalSolutionsMenu();
    initMenu();
    initHeaderScroll();
    initCursorGlow();
    initSectionSpotlights();
    initFAQ();
    initLeadForm();
    initRevealAnimation();
    initModals();
    initTestimonialsCarousel();
    initTrajetoriaTimeline();
    initMobileScrollHighlights();
    initHeroSlider();
    initHeroIndicatorsCarousel();
    initClientsCarousel();
    initSectorsMarquee();
    initProcessInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapMain, { once: true });
  } else {
    bootstrapMain();
  }
})();
