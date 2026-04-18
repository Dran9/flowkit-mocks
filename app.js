(function () {
  const data = window.FlowKitData;

  const ui = {
    route: 'dashboard',
    sidebarCollapsed: localStorage.getItem('fk-sidebar-collapsed') === '1',
    mobileSidebarOpen: false,
    workshopsSubmenuOpen: true,
    liveConnected: true,
    crmTab: 'leads',
    leadFilter: 'Todos',
    workshopFilter: 'Todos',
    enrollmentFilters: {
      workshop: 'all',
      payment: 'all',
      mode: 'all',
      attendance: 'all'
    },
    chatbot: {
      view: 'builder',
      selectedTool: 'cursor',
      previewOpen: false,
      typeMenuNodeId: null,
      selectedNodeId: data.flowNodes[0] ? data.flowNodes[0].id : null,
      selectedSessionLeadId: data.activeSessions[0] ? data.activeSessions[0].leadId : null,
      expandedNodeIds: data.flowNodes.reduce((acc, node, index) => {
        acc[node.id] = index === 0;
        return acc;
      }, {})
    },
    conversation: {
      selectedId: data.conversations[0] ? data.conversations[0].id : null,
      drawerOpen: false,
      mobileChatOpen: false,
      quickMenuOpen: false,
      attachMenuOpen: false,
      quickResponsesPanelOpen: false,
      quickResponses: [
        { id: 'qr-1', title: '/saludo', type: 'text', content: 'Hola, gracias por escribir. ¿Buscas constelar o participar?' },
        { id: 'qr-2', title: '/precio', type: 'text', content: 'Constelar: 250 Bs. · Participar: 150 Bs.' },
        { id: 'qr-3', title: '/brochure', type: 'image', content: 'https://placehold.co/320x200/eef2ff/1e3a8a?text=Info+Taller', caption: 'Te comparto la imagen con los datos del taller.' }
      ],
      listCollapsed: false
    },
    attendance: {
      workshopId: null,
      search: '',
      sortKey: 'name',
      sortDir: 1
    },
    modals: {
      workshop: false,
      proof: null,
      confirmPayment: null,
      emergency: false
    },
    settings: loadSettings()
  };

  const charts = {};

  function loadSettings() {
    const stored = localStorage.getItem('fk-settings');
    if (!stored) return structuredClone(data.settings);
    try {
      return { ...structuredClone(data.settings), ...JSON.parse(stored) };
    } catch (_error) {
      return structuredClone(data.settings);
    }
  }

  function saveSettings() {
    localStorage.setItem('fk-settings', JSON.stringify(ui.settings));
  }

  function renderTag(tag) {
    const tone = data.getColorByCategory(tag.category);
    return `<span class="badge badge-${tone}">${tag.category}: ${tag.value}</span>`;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function workshopLabel(status) {
    if (status === 'inscripciones_abiertas') return 'Inscripciones abiertas';
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  function statusBadge(status) {
    const map = {
      open: 'blue',
      pending: 'amber',
      resolved: 'emerald',
      escalated: 'rose',
      active: 'blue',
      converted: 'emerald',
      lost: 'rose',
      dormant: 'amber'
    };
    const tone = map[status] || 'cyan';
    return `<span class="badge badge-${tone}">${status}</span>`;
  }

  function paymentBadge(status) {
    const tone = status === 'paid' ? 'emerald' : status === 'partial' ? 'amber' : status === 'refunded' ? 'cyan' : 'rose';
    const label = status === 'partial' ? 'pago en sitio' : status;
    return `<span class="badge badge-${tone}">${label}</span>`;
  }

  function getLead(id) {
    return data.leads.find((item) => item.id === id);
  }

  function getWorkshop(id) {
    return data.workshops.find((item) => item.id === id);
  }

  function getConversation(id) {
    return data.conversations.find((item) => item.id === id);
  }

  function getEnrollmentByWorkshop(id) {
    return data.enrollments.filter((item) => item.workshopId === id);
  }

  function getUnreadCount() {
    return data.conversations.reduce((sum, convo) => sum + convo.unread, 0);
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function flowTypeMeta(type) {
    const map = {
      mensaje: { label: 'Mensaje', tone: 'blue', icon: 'message-circle', gradient: 'var(--flow-gradient-blue)' },
      ia: { label: 'IA', tone: 'purple', icon: 'sparkles', gradient: 'var(--flow-gradient-purple)' },
      captura: { label: 'Captura', tone: 'rose', icon: 'scan-text', gradient: 'var(--flow-gradient-rose)' },
      keywords: { label: 'Detección', tone: 'emerald', icon: 'radar', gradient: 'var(--flow-gradient-emerald)' },
      opciones: { label: 'Opciones', tone: 'amber', icon: 'list-todo', gradient: 'var(--flow-gradient-amber)' },
      accion: { label: 'Acción', tone: 'cyan', icon: 'zap', gradient: 'var(--flow-gradient-cyan)' }
    };
    return map[type] || map.mensaje;
  }

  function flowTypeOptions() {
    return ['mensaje', 'ia', 'captura', 'keywords', 'opciones', 'accion'];
  }

  function getFlowNodeById(id) {
    return data.flowNodes.find((node) => node.id === id);
  }

  function renderShell() {
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = `
      <div class="app-layout ${ui.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
        <aside class="sidebar ${ui.mobileSidebarOpen ? 'mobile-open' : ''}">
          <div class="sidebar-header">
            <div class="brand">
              <span class="brand-mark">FK</span>
              <div>
                <strong class="brand-title">FlowKit</strong>
              </div>
            </div>
            <button type="button" class="icon-btn" data-action="toggle-sidebar" aria-label="Colapsar sidebar">
              <i data-lucide="panel-left-close"></i>
            </button>
          </div>
          <nav class="sidebar-nav">
            <p class="sidebar-section-label">Módulos</p>
            <a class="nav-item" data-route="dashboard"><i data-lucide="layout-dashboard"></i><span class="nav-text">Dashboard</span></a>
            <a class="nav-item" data-route="conversations"><i data-lucide="messages-square"></i><span class="nav-text">Conversaciones</span><span class="badge badge-blue">${getUnreadCount()}</span></a>
            <a class="nav-item" data-route="crm"><i data-lucide="users"></i><span class="nav-text">CRM</span></a>
            <button type="button" class="submenu-toggle" data-action="toggle-workshops-submenu">
              <i data-lucide="briefcase-business"></i>
              <span class="nav-text">Workshops</span>
              <i data-lucide="${ui.workshopsSubmenuOpen ? 'chevron-down' : 'chevron-right'}"></i>
            </button>
            <div class="submenu-wrap ${ui.workshopsSubmenuOpen ? 'open' : ''}">
              <div class="submenu-inner">
                <a class="nav-sub-item" data-route="workshops"><span class="indicator-dot"></span><span class="nav-text">Crear taller</span></a>
                <a class="nav-sub-item" data-route="workshopsEnrollments"><span class="indicator-dot"></span><span class="nav-text">Inscripciones</span></a>
                <a class="nav-sub-item" data-route="workshopsAttendance"><span class="indicator-dot"></span><span class="nav-text">Asistencia</span></a>
              </div>
            </div>
            <a class="nav-item" data-route="finance"><i data-lucide="banknote"></i><span class="nav-text">Finanzas</span></a>
            <a class="nav-item" data-route="insights"><i data-lucide="chart-no-axes-column"></i><span class="nav-text">Insights</span></a>
            <a class="nav-item" data-route="chatbot"><i data-lucide="bot"></i><span class="nav-text">Embudo</span></a>
            <a class="nav-item" data-route="settings"><i data-lucide="settings"></i><span class="nav-text">Configuraciones</span></a>
          </nav>
          <div class="sidebar-footer">
            <div class="sidebar-footer-top">
              <span class="avatar">DM</span>
              <div class="sidebar-footer-meta">
                <strong>Daniel MacLean</strong>
                <span>Owner</span>
              </div>
              <button type="button" class="icon-btn" data-action="toggle-theme" aria-label="Cambiar tema">
                <i data-lucide="moon-star"></i>
              </button>
            </div>
          </div>
        </aside>
        <main class="workspace" id="workspace"></main>
      </div>
      <div class="toast-stack" id="toast-stack"></div>
      <div id="modal-host"></div>
    `;
    bindShellEvents();
  }

  function bindShellEvents() {
    const toggleSidebar = document.querySelector('[data-action="toggle-sidebar"]');
    if (toggleSidebar) {
      toggleSidebar.addEventListener('click', function () {
        if (window.innerWidth <= 767) {
          ui.mobileSidebarOpen = !ui.mobileSidebarOpen;
          renderShell();
          renderCurrentRoute();
        } else {
          ui.sidebarCollapsed = !ui.sidebarCollapsed;
          localStorage.setItem('fk-sidebar-collapsed', ui.sidebarCollapsed ? '1' : '0');
          renderShell();
          renderCurrentRoute();
        }
      });
    }

    const toggleTheme = document.querySelector('[data-action="toggle-theme"]');
    if (toggleTheme) {
      toggleTheme.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('fk-theme', next);
      });
    }

    const toggleWorkshops = document.querySelector('[data-action="toggle-workshops-submenu"]');
    if (toggleWorkshops) {
      toggleWorkshops.addEventListener('click', function () {
        ui.workshopsSubmenuOpen = !ui.workshopsSubmenuOpen;
        renderShell();
        renderCurrentRoute();
      });
    }
  }

  function renderWorkspaceHeader(title, subtitle) {
    return `
      <header class="workspace-header">
        <div>
          <button type="button" class="icon-btn mobile-menu-btn" data-action="open-mobile-sidebar"><i data-lucide="menu"></i></button>
          <h1 class="workspace-title">${title}</h1>
          <p class="workspace-subtitle">${subtitle}</p>
        </div>
        <span class="live-pill"><span class="live-pulse"></span>${ui.liveConnected ? 'En vivo' : 'Reconectando'}</span>
      </header>
    `;
  }

  function renderDashboard() {
    const leadsThisMonth = data.leads.length;
    const leadsNew = data.leads.filter((lead) => lead.status === 'new').length;
    const converted = data.leads.filter((lead) => lead.status === 'converted').length;
    const conversion = leadsThisMonth ? Math.round((converted / leadsThisMonth) * 100) : 0;
    const activeWorkshops = data.workshops.filter((workshop) => ['inscripciones_abiertas', 'planificado'].includes(workshop.status)).length;
    const incomes = data.transactions.filter((tx) => tx.type === 'ingreso').reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = data.transactions.filter((tx) => tx.type === 'gasto').reduce((sum, tx) => sum + tx.amount, 0);
    const net = incomes - expenses;

    return `
      ${renderWorkspaceHeader('Dashboard', 'Visión operativa en tiempo real del ciclo del taller')}
      <section class="grid kpi-grid">
        <article class="fk-card kpi-card"><h3>Leads este mes</h3><strong>${leadsThisMonth}</strong><p>Base total activa en CRM</p></article>
        <article class="fk-card kpi-card"><h3>Leads nuevos</h3><strong>${leadsNew}</strong><p>Entraron en la semana actual</p></article>
        <article class="fk-card kpi-card"><h3>Convertidos</h3><strong>${converted}</strong><p>Con inscripción confirmada</p></article>
        <article class="fk-card kpi-card"><h3>Tasa de conversión</h3><strong>${conversion}%</strong><p>Leads convertidos sobre total</p></article>
        <article class="fk-card kpi-card"><h3>Talleres activos</h3><strong>${activeWorkshops}</strong><p>En estado planificado o abierto</p></article>
        <article class="fk-card kpi-card"><h3>Ingresos mes</h3><strong>${data.currencyBs(incomes)}</strong><p>Suma automática de cobros</p></article>
        <article class="fk-card kpi-card"><h3>Gastos mes</h3><strong>${data.currencyBs(expenses)}</strong><p>Venue, ads, materiales</p></article>
        <article class="fk-card kpi-card"><h3>Ganancia neta</h3><strong>${data.currencyBs(net)}</strong><p>Resultado después de costos</p></article>
      </section>
      <section class="grid cols-2">
        <article class="fk-card">
          <h2 class="workspace-title">Actividad reciente</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Hora</th><th>Evento</th><th>Tipo</th></tr></thead>
              <tbody>
                ${data.activities.slice(0, 5).map((event) => `<tr><td>${event.at}</td><td>${event.text}</td><td>${statusBadge(event.type)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </article>
        <article class="fk-card">
          <h2 class="workspace-title">Talleres activos</h2>
          <div class="grid">
            ${data.workshops
              .filter((workshop) => workshop.status !== 'completado')
              .map((workshop) => {
                return `
                  <article class="field">
                    <small>${formatDate(workshop.date)} · ${workshop.venue}</small>
                    <p><strong>${workshop.name}</strong></p>
                    <p>${statusBadge(workshop.status)} · Cupos ${workshop.seatsTaken}/${workshop.seatsTotal}</p>
                  </article>
                `;
              })
              .join('')}
          </div>
        </article>
      </section>
    `;
  }

  function renderConversationList() {
    return data.conversations
      .map((convo) => {
        const active = convo.id === ui.conversation.selectedId ? 'active' : '';
        return `
          <article class="chat-list-item ${active}" data-action="select-conversation" data-id="${convo.id}">
            <div style="display:flex;align-items:center;gap:.5rem;">
              <span class="avatar">${convo.name.charAt(0)}</span>
              <div style="min-width:0;">
                <strong style="display:block;color:var(--text-primary);font-size:.85rem;">${convo.name}</strong>
                <span style="display:block;font-size:.75rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${convo.lastMessage}</span>
              </div>
              <span style="margin-left:auto;font-size:.75rem;color:var(--text-muted);">${convo.time}</span>
            </div>
            <div style="display:flex;align-items:center;gap:.4rem;margin-top:.35rem;">
              ${statusBadge(convo.status)}
              <span class="badge badge-${convo.channel === 'WA' ? 'emerald' : 'purple'}">${convo.channel}</span>
              ${convo.unread ? `<span class="badge badge-blue">${convo.unread}</span>` : ''}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderConversationChat() {
    const selected = getConversation(ui.conversation.selectedId);
    if (!selected) return '<div class="fk-card">Sin conversación seleccionada.</div>';
    const lead = getLead(selected.leadId);

    return `
      <div class="chat-main ${window.innerWidth <= 767 && !ui.conversation.mobileChatOpen ? 'mobile-hidden' : ''}">
        <div class="chat-header">
          ${window.innerWidth <= 767 ? '<button type="button" class="btn" data-action="back-to-list">Volver</button>' : ''}
          <span class="avatar">${selected.name.charAt(0)}</span>
          <div style="min-width:0;">
            <strong style="display:block;color:var(--text-primary);">${selected.name}</strong>
            <span style="font-size:.75rem;color:var(--text-muted);">${statusBadge(selected.status)} · ${selected.channel}</span>
            <div class="tag-list" style="margin-top:.25rem;">${(lead ? lead.tags.slice(0, 4) : []).map(renderTag).join('')}</div>
          </div>
          <div class="inline-actions">
            <button type="button" class="icon-btn" data-action="toggle-drawer"><i data-lucide="settings"></i></button>
          </div>
        </div>
        <div class="chat-scroll" id="chat-scroll">
          ${selected.messages.map((message) => `<article class="bubble ${message.type}"><p style="margin:0;">${message.text}</p><small style="color:var(--text-muted);">${message.at}</small></article>`).join('')}
        </div>
        <div class="chat-composer">
          <div style="position:relative;">
            <button type="button" class="icon-btn" data-action="toggle-attach-menu"><i data-lucide="plus"></i></button>
            ${ui.conversation.attachMenuOpen ? renderAttachMenu() : ''}
            ${ui.conversation.quickResponsesPanelOpen ? renderQuickResponsesPanel() : ''}
          </div>
          <div style="position:relative;flex:1;">
            <input class="input" id="composer-input" placeholder="Escribe un mensaje o / para comandos rápidos" />
            ${ui.conversation.quickMenuOpen ? renderQuickCommands() : ''}
          </div>
          <button type="button" class="btn btn-primary" data-action="send-message">Enviar</button>
        </div>
        <div class="drawer-overlay ${ui.conversation.drawerOpen ? 'open' : ''}" data-action="close-drawer"></div>
        <aside class="drawer ${ui.conversation.drawerOpen ? 'open' : ''}">
          <h3 class="workspace-title">Ajustes de conversación</h3>
          <div class="grid">
            <label class="field"><small>Asignación</small>
              <select class="input" data-action="assign-conversation">
                <option value="bot" ${selected.assignedTo === 'bot' ? 'selected' : ''}>Bot</option>
                <option value="daniel" ${selected.assignedTo === 'daniel' ? 'selected' : ''}>Daniel</option>
              </select>
            </label>
            <label class="field"><small>Bot ON/OFF</small>
              <select class="input" data-action="toggle-bot">
                <option value="on" ${selected.botEnabled ? 'selected' : ''}>ON</option>
                <option value="off" ${!selected.botEnabled ? 'selected' : ''}>OFF</option>
              </select>
            </label>
            <div class="field"><small>Notas internas</small><p>${selected.notes.length ? selected.notes.join(' · ') : 'Sin notas'}</p></div>
            <button type="button" class="btn" data-action="resume-bot">Resumir bot en nodo...</button>
          </div>
        </aside>
      </div>
    `;
  }

  function renderQuickCommands() {
    const commands = ['/qr-300', '/qr-250', '/qr-150', '/escalar', '/cerrar'];
    return `<div class="quick-menu">${commands.map((command) => `<button type="button" data-action="pick-command" data-command="${command}">${command}</button>`).join('')}</div>`;
  }

  function renderAttachMenu() {
    return `
      <div class="attach-menu-popover">
        <button type="button" class="attach-menu-item" data-action="attach-upload-image">
          <i data-lucide="image"></i>
          <span>Fotos y videos</span>
        </button>
        <button type="button" class="attach-menu-item" data-action="attach-upload-document">
          <i data-lucide="file-text"></i>
          <span>Documentos</span>
        </button>
        <button type="button" class="attach-menu-item" data-action="attach-quick-responses">
          <i data-lucide="zap"></i>
          <span>Respuestas rápidas</span>
        </button>
      </div>
    `;
  }

  function renderQuickResponsesPanel() {
    return `
      <div class="quick-responses-panel">
        <div class="quick-responses-head">
          <strong>Respuestas rápidas</strong>
          <button type="button" class="icon-btn" data-action="close-quick-responses-panel"><i data-lucide="x"></i></button>
        </div>
        <div class="quick-responses-list">
          ${ui.conversation.quickResponses
            .map((snippet) => {
              return `<button type="button" class="quick-response-item" data-action="insert-quick-response" data-id="${snippet.id}">
                <span class="quick-response-title mono">${snippet.title}</span>
                <span class="quick-response-type">${snippet.type === 'image' ? 'imagen' : 'texto'}</span>
              </button>`;
            })
            .join('')}
        </div>
        <div class="quick-responses-create">
          <input class="input mono" id="qr-new-title" placeholder="/atajo" />
          <input class="input" id="qr-new-content" placeholder="Texto del snippet o URL de imagen" />
          <input class="input" id="qr-new-caption" placeholder="Caption opcional (solo imagen)" />
          <button type="button" class="btn btn-primary" data-action="save-quick-response">Guardar snippet</button>
        </div>
      </div>
    `;
  }

  function renderConversations() {
    return `
      ${renderWorkspaceHeader('Conversaciones', 'Inbox operativo con simulación de mensajes en vivo')}
      <section class="chat-layout">
        <aside class="chat-list ${window.innerWidth <= 767 && ui.conversation.mobileChatOpen ? 'mobile-hidden' : ''}">
          <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.6rem;">
            <input class="input" id="conversation-search" placeholder="Buscar por nombre, teléfono o texto" />
            <button type="button" class="icon-btn" data-action="toggle-chat-list"><i data-lucide="${ui.conversation.listCollapsed ? 'panel-left-open' : 'panel-left-close'}"></i></button>
          </div>
          <div class="chip-row">
            <button type="button" class="chip active">open</button>
            <button type="button" class="chip">pending</button>
            <button type="button" class="chip">resolved</button>
          </div>
          <div class="grid">${renderConversationList()}</div>
        </aside>
        ${renderConversationChat()}
      </section>
    `;
  }

  function filteredLeads() {
    if (ui.leadFilter === 'Todos') return data.leads;
    if (ui.leadFilter === 'Calientes') return data.leads.filter((lead) => lead.score >= 70);
    if (ui.leadFilter === 'Sin respuesta 48h') return data.leads.filter((lead) => {
      const elapsed = Date.now() - new Date(lead.lastContact).getTime();
      return elapsed > 48 * 3600 * 1000;
    });
    if (ui.leadFilter === 'Convertidos') return data.leads.filter((lead) => lead.status === 'converted');
    return data.leads.filter((lead) => lead.status === 'lost');
  }

  function renderLeadCard(lead) {
    const relatedEnrollments = data.enrollments.filter((enrollment) => enrollment.leadId === lead.id);
    const conversation = data.conversations.find((item) => item.leadId === lead.id);
    return `
      <article class="fk-card" data-lead-card="${lead.id}">
        <div class="accordion-card-header">
          <input type="checkbox" />
          <span class="avatar">${lead.name.charAt(0)}</span>
          <div class="accordion-card-main">
            <strong style="color:var(--text-primary);">${lead.name}</strong>
            <p style="margin:.2rem 0 0;font-size:.75rem;color:var(--text-muted);">${lead.phone} · ${lead.channel}</p>
          </div>
          <select class="input" data-action="change-label" data-id="${lead.id}" style="max-width:130px;">
            <option value="cold" ${lead.label === 'cold' ? 'selected' : ''}>cold</option>
            <option value="nurture" ${lead.label === 'nurture' ? 'selected' : ''}>nurture</option>
            <option value="cliente" ${lead.label === 'cliente' ? 'selected' : ''}>cliente</option>
            <option value="lista_negra" ${lead.label === 'lista_negra' ? 'selected' : ''}>lista_negra</option>
          </select>
          <div style="min-width:120px;">
            <small style="display:block;color:var(--text-muted);font-size:.7rem;">Score ${lead.score}</small>
            <div class="progress"><span style="width:${lead.score}%;"></span></div>
          </div>
          <span class="badge badge-cyan">${lead.status}</span>
          <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="lead-${lead.id}">
            <i data-lucide="chevron-down"></i>
          </button>
        </div>
        <div class="accordion-wrap" id="lead-${lead.id}">
          <div class="accordion-inner">
            <div class="accordion-content">
              <section class="field">
                <small>Perfil</small>
                <div class="info-row">
                  <div><small>Teléfono</small><p>${lead.phone}</p></div>
                  <div><small>Email</small><p>${lead.email}</p></div>
                  <div><small>Ciudad</small><p>${lead.city}</p></div>
                  <div><small>Nombre WA</small><p>${lead.waName} (${lead.nameQuality})</p></div>
                </div>
              </section>
              <section class="field">
                <small>Historial de conversaciones</small>
                <p>${conversation ? `${conversation.lastMessage} (${conversation.time})` : 'Sin conversaciones'}</p>
              </section>
              <section class="field">
                <small>Tags</small>
                <div class="tag-list">${lead.tags.map(renderTag).join('')}</div>
              </section>
              <section class="field">
                <small>Inscripciones y LTV</small>
                <p>${relatedEnrollments.length} inscripciones · LTV ${data.currencyBs(lead.ltv)}</p>
              </section>
              <section class="field"><small>Notas internas</small><p>${lead.notes || 'Sin notas'}</p></section>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderNurtureTab() {
    const targets = data.leads.filter((lead) => lead.label === 'nurture' || lead.tags.some((tag) => tag.value === 'avisar_prox'));
    return `
      <section class="grid cols-2">
        <article class="fk-card">
          <h2 class="workspace-title">Leads en nurture</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Lead</th><th>Días sin contacto</th><th>Score</th><th>Siguiente acción</th><th>Acción</th></tr></thead>
              <tbody>
                ${targets
                  .map((lead) => {
                    return `<tr>
                      <td>${lead.name}</td>
                      <td>${Math.max(1, Math.floor((Date.now() - new Date(lead.lastContact).getTime()) / (24 * 3600 * 1000)))}</td>
                      <td>${lead.score}</td>
                      <td>${lead.tags.some((tag) => tag.value === 'avisar_prox') ? 'Aviso de próximo taller' : 'Secuencia día 3'}</td>
                      <td><button type="button" class="btn btn-primary" data-action="send-nurture-now" data-id="${lead.id}">Enviar ahora</button></td>
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </article>
        <article class="fk-card">
          <h2 class="workspace-title">Secuencias activas</h2>
          <div class="grid">
            <label class="field"><small>Día 3</small><textarea class="input mono">Hola {{nombre}}, te comparto este contenido sobre {{taller}} para que lo revises con calma.</textarea></label>
            <label class="field"><small>Día 7</small><textarea class="input mono">Hola {{nombre}}, si quieres te aparto un cupo para el próximo taller.</textarea></label>
            <label class="field"><small>Día 14</small><textarea class="input mono">Último recordatorio de inscripción para {{taller}}. Si te interesa, te apoyo a reservar hoy.</textarea></label>
            <label class="field"><small>URL de contenido</small><input class="input" value="https://youtu.be/flowkit-valor" /></label>
          </div>
        </article>
      </section>
      <article class="fk-card" style="margin-top:1rem;">
        <h2 class="workspace-title">Cola de envíos</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Lead</th><th>Paso</th><th>Fecha/Hora</th><th>Acción</th></tr></thead>
            <tbody>${data.nurtureQueue
              .map((row) => `<tr><td>${getLead(row.leadId).name}</td><td>${row.step}</td><td>${row.when}</td><td>${row.action}</td></tr>`)
              .join('')}</tbody>
          </table>
        </div>
      </article>
    `;
  }

  function renderCrm() {
    return `
      ${renderWorkspaceHeader('CRM', 'Leads operables con cards expandibles y nurture integrado')}
      <div class="tab-row">
        <button type="button" class="tab-btn ${ui.crmTab === 'leads' ? 'active' : ''}" data-action="crm-tab" data-tab="leads">Leads</button>
        <button type="button" class="tab-btn ${ui.crmTab === 'nurture' ? 'active' : ''}" data-action="crm-tab" data-tab="nurture">Nurture</button>
      </div>
      ${
        ui.crmTab === 'leads'
          ? `
        <div class="chip-row">
          ${['Todos', 'Calientes', 'Sin respuesta 48h', 'Convertidos', 'Archivados']
            .map((filter) => `<button type="button" class="chip ${ui.leadFilter === filter ? 'active' : ''}" data-action="lead-filter" data-filter="${filter}">${filter}</button>`)
            .join('')}
        </div>
        <section class="grid">${filteredLeads().map(renderLeadCard).join('')}</section>
      `
          : renderNurtureTab()
      }
    `;
  }

  function renderWorkshopCard(workshop) {
    const enrollments = getEnrollmentByWorkshop(workshop.id);
    const incomes = data.transactions
      .filter((tx) => tx.workshopId === workshop.id && tx.type === 'ingreso')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = data.transactions
      .filter((tx) => tx.workshopId === workshop.id && tx.type === 'gasto')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const paid = enrollments.filter((item) => item.paymentStatus === 'paid').length;
    const notifyCount = data.leads.filter((lead) => lead.tags.some((tag) => tag.value === 'avisar_prox')).length;

    return `
      <article class="fk-card" data-workshop-card="${workshop.id}">
        <div class="accordion-card-header">
          <input type="checkbox" />
          <div class="accordion-card-main">
            <strong style="color:var(--text-primary);">${workshop.name}</strong>
            <p style="margin:.2rem 0 0;font-size:.75rem;color:var(--text-muted);">${formatDate(workshop.date)} · ${workshop.venue}</p>
          </div>
          <select class="input" style="max-width:180px;" data-action="workshop-status" data-id="${workshop.id}">
            ${['borrador', 'planificado', 'inscripciones_abiertas', 'lleno', 'completado', 'cancelado']
              .map((status) => `<option value="${status}" ${status === workshop.status ? 'selected' : ''}>${status}</option>`)
              .join('')}
          </select>
          <span class="badge badge-blue">Cupos ${workshop.seatsTaken}/${workshop.seatsTotal}</span>
          <span class="badge badge-cyan">${data.currencyBs(workshop.constelarPrice)} / ${data.currencyBs(workshop.participarPrice)}</span>
          <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="workshop-${workshop.id}">
            <i data-lucide="chevron-down"></i>
          </button>
        </div>
        <div class="accordion-wrap" id="workshop-${workshop.id}">
          <div class="accordion-inner">
            <div class="accordion-content">
              <section class="field">
                <small>Inscripciones (${enrollments.length})</small>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Nombre</th><th>Modalidad</th><th>Pago</th><th>Asistencia</th><th>Acción</th></tr></thead>
                    <tbody>
                      ${enrollments
                        .map((item) => {
                          const lead = getLead(item.leadId);
                          return `<tr>
                            <td>${lead ? lead.name : item.leadId}</td>
                            <td>${item.mode}</td>
                            <td>${paymentBadge(item.paymentStatus)}</td>
                            <td>${item.attendance}</td>
                            <td><a data-route="workshopsEnrollments" class="btn">Ver detalle</a></td>
                          </tr>`;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>
              </section>
              <section class="field">
                <small>Finanzas</small>
                <p>Ingresos: ${data.currencyBs(incomes)} · Gastos: ${data.currencyBs(expenses)} · Neto: ${data.currencyBs(incomes - expenses)}</p>
              </section>
              <section class="field">
                <small>Copy</small>
                <textarea class="input">${workshop.copy}</textarea>
                <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem;">
                  <button type="button" class="btn" data-action="copy-workshop-copy" data-id="${workshop.id}">Copiar</button>
                  ${workshop.hashtags.map((hashtag) => `<span class="badge badge-purple">${hashtag}</span>`).join('')}
                </div>
              </section>
              <section class="field">
                <small>Stats</small>
                <p>Fill rate: ${Math.round((workshop.seatsTaken / workshop.seatsTotal) * 100)}% · % pagados: ${enrollments.length ? Math.round((paid / enrollments.length) * 100) : 0}%</p>
              </section>
              ${
                workshop.status === 'inscripciones_abiertas'
                  ? `<section class="field"><small>Avisos</small><p>${notifyCount} leads con tag avisar_prox</p><button type="button" class="btn btn-primary">Enviar aviso masivo</button></section>`
                  : ''
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function filteredWorkshops() {
    const map = {
      Todos: () => true,
      Activos: (workshop) => workshop.status === 'inscripciones_abiertas',
      Borrador: (workshop) => workshop.status === 'borrador',
      Completados: (workshop) => workshop.status === 'completado',
      Cancelados: (workshop) => workshop.status === 'cancelado'
    };
    return data.workshops.filter(map[ui.workshopFilter] || map.Todos);
  }

  function renderWorkshops() {
    return `
      ${renderWorkspaceHeader('Workshops', 'Creación, operación y cierre en cards expandibles')}
      <div style="display:flex;justify-content:space-between;gap:.6rem;align-items:center;margin-bottom:.8rem;flex-wrap:wrap;">
        <div class="chip-row" style="margin:0;">
          ${['Todos', 'Activos', 'Borrador', 'Completados', 'Cancelados']
            .map((filter) => `<button type="button" class="chip ${ui.workshopFilter === filter ? 'active' : ''}" data-action="workshop-filter" data-filter="${filter}">${filter}</button>`)
            .join('')}
        </div>
        <button type="button" class="btn btn-primary" data-action="open-new-workshop">Nuevo taller</button>
      </div>
      <section class="grid">${filteredWorkshops().map(renderWorkshopCard).join('')}</section>
    `;
  }

  function filteredEnrollments() {
    return data.enrollments.filter((enrollment) => {
      if (ui.enrollmentFilters.workshop !== 'all' && enrollment.workshopId !== ui.enrollmentFilters.workshop) return false;
      if (ui.enrollmentFilters.payment !== 'all' && enrollment.paymentStatus !== ui.enrollmentFilters.payment) return false;
      if (ui.enrollmentFilters.mode !== 'all' && enrollment.mode !== ui.enrollmentFilters.mode) return false;
      if (ui.enrollmentFilters.attendance !== 'all' && enrollment.attendance !== ui.enrollmentFilters.attendance) return false;
      return true;
    });
  }

  function renderEnrollments() {
    return `
      ${renderWorkspaceHeader('Workshops · Inscripciones', 'Vista global de pagos, modalidad y asistencia')}
      <div class="grid cols-3">
        <label class="field"><small>Taller</small>
          <select class="input" data-action="enrollment-filter" data-key="workshop">
            <option value="all">Todos</option>
            ${data.workshops.map((workshop) => `<option value="${workshop.id}" ${ui.enrollmentFilters.workshop === workshop.id ? 'selected' : ''}>${workshop.name}</option>`).join('')}
          </select>
        </label>
        <label class="field"><small>Pago</small>
          <select class="input" data-action="enrollment-filter" data-key="payment">
            ${['all', 'unpaid', 'partial', 'paid', 'refunded'].map((value) => `<option value="${value}" ${ui.enrollmentFilters.payment === value ? 'selected' : ''}>${value}</option>`).join('')}
          </select>
        </label>
        <label class="field"><small>Modalidad</small>
          <select class="input" data-action="enrollment-filter" data-key="mode">
            ${['all', 'constela', 'participa'].map((value) => `<option value="${value}" ${ui.enrollmentFilters.mode === value ? 'selected' : ''}>${value}</option>`).join('')}
          </select>
        </label>
      </div>
      <section class="grid" style="margin-top:1rem;">
        ${filteredEnrollments()
          .map((enrollment) => {
            const lead = getLead(enrollment.leadId);
            const workshop = getWorkshop(enrollment.workshopId);
            return `
              <article class="fk-card">
                <div class="accordion-card-header">
                  <div class="accordion-card-main">
                    <strong style="color:var(--text-primary);">${lead ? lead.name : enrollment.leadId}</strong>
                    <p style="margin:.25rem 0 0;font-size:.78rem;color:var(--text-muted);">${workshop ? workshop.name : enrollment.workshopId} · ${enrollment.enrolledAt}</p>
                  </div>
                  <span class="badge badge-purple">${enrollment.mode}</span>
                  ${paymentBadge(enrollment.paymentStatus)}
                  <span class="badge badge-cyan">${data.currencyBs(enrollment.amount)}</span>
                </div>
                <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.7rem;">
                  <button type="button" class="btn btn-primary" data-action="confirm-payment" data-id="${enrollment.id}">Confirmar pago</button>
                  <button type="button" class="btn btn-danger" data-action="reject-payment" data-id="${enrollment.id}">Rechazar</button>
                  <button type="button" class="btn" data-action="view-proof" data-id="${enrollment.id}">Ver comprobante</button>
                  <button type="button" class="btn" data-action="mark-attendance" data-id="${enrollment.id}">Marcar asistencia</button>
                </div>
              </article>
            `;
          })
          .join('')}
      </section>
    `;
  }

  function attendanceRowsForWorkshop() {
    const rows = data.enrollments
      .filter((enrollment) => enrollment.workshopId === ui.attendance.workshopId)
      .map((enrollment) => {
        const lead = getLead(enrollment.leadId);
        return {
          enrollment,
          lead,
          name: lead ? lead.name : 'Sin nombre',
          phone: lead ? lead.phone : 's/d'
        };
      })
      .filter((row) => {
        if (!ui.attendance.search.trim()) return true;
        const q = ui.attendance.search.toLowerCase();
        return row.name.toLowerCase().includes(q) || row.phone.includes(q);
      });
    const key = ui.attendance.sortKey;
    rows.sort((a, b) => {
      const va = key === 'amount' ? a.enrollment.amount : key === 'mode' ? a.enrollment.mode : key === 'payment' ? a.enrollment.paymentStatus : a.name;
      const vb = key === 'amount' ? b.enrollment.amount : key === 'mode' ? b.enrollment.mode : key === 'payment' ? b.enrollment.paymentStatus : b.name;
      if (va < vb) return -1 * ui.attendance.sortDir;
      if (va > vb) return 1 * ui.attendance.sortDir;
      return 0;
    });
    return rows;
  }

  function renderAttendance() {
    if (!ui.attendance.workshopId) {
      const sorted = [...data.workshops].sort((a, b) => (a.date < b.date ? 1 : -1));
      return `
        ${renderWorkspaceHeader('Workshops · Asistencia', 'Pantalla mobile-first para día de taller')}
        <section class="fk-card">
          <h2 class="workspace-title">Seleccionar taller</h2>
          <div class="grid">
            ${sorted
              .map((workshop) => {
                const opacity = workshop.status === 'completado' ? 'style="opacity:.65;"' : '';
                return `
                  <button type="button" class="field" ${opacity} data-action="attendance-open-workshop" data-id="${workshop.id}">
                    <small>${formatDate(workshop.date)} · ${workshop.venue}</small>
                    <p><strong>${workshop.name}</strong></p>
                    <p>${statusBadge(workshop.status)} · ${workshop.seatsTaken}/${workshop.seatsTotal} inscritos</p>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    }

    const workshop = getWorkshop(ui.attendance.workshopId);
    const rows = attendanceRowsForWorkshop();
    const present = rows.filter((row) => row.enrollment.attendance === 'present').length;
    const paid = rows.filter((row) => row.enrollment.paymentStatus === 'paid').length;

    return `
      ${renderWorkspaceHeader('Asistencia en vivo', 'Control de presentes, pagos en sitio y altas de emergencia')}
      <section class="fk-card" style="position:sticky;top:.3rem;z-index:3;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap;">
          <button type="button" class="btn" data-action="attendance-back">Volver</button>
          <strong style="color:var(--text-primary);">${workshop.name}</strong>
          <span class="badge badge-emerald">${ui.liveConnected ? 'Sincronizado' : 'Sin conexión en vivo'}</span>
        </div>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem;">
          <span class="badge badge-blue">${present} presentes / ${rows.length} inscritos</span>
          <span class="badge badge-amber">${paid} pagados / ${rows.length - paid} pendientes</span>
        </div>
      </section>
      <section class="fk-card" style="margin-top:.7rem;">
        <div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;">
          <input class="input" id="attendance-search" placeholder="Buscar por nombre o teléfono" value="${ui.attendance.search}" />
          <button type="button" class="btn btn-primary" data-action="open-emergency">Añadir participante</button>
        </div>
        <div class="table-wrap" style="margin-top:.8rem;">
          <table>
            <thead>
              <tr>
                <th>Asistencia</th>
                <th data-action="attendance-sort" data-key="name" style="cursor:pointer;">Nombre</th>
                <th>Teléfono</th>
                <th data-action="attendance-sort" data-key="mode" style="cursor:pointer;">Modalidad</th>
                <th data-action="attendance-sort" data-key="payment" style="cursor:pointer;">Pago</th>
                <th data-action="attendance-sort" data-key="amount" style="cursor:pointer;">Monto</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map((row) => {
                  const enrollment = row.enrollment;
                  return `
                    <tr>
                      <td>
                        <div style="display:flex;gap:.2rem;flex-wrap:wrap;">
                          <button type="button" class="chip ${enrollment.attendance === 'present' ? 'active' : ''}" data-action="set-attendance" data-id="${enrollment.id}" data-value="present">Presente</button>
                          <button type="button" class="chip ${enrollment.attendance === 'absent' ? 'active' : ''}" data-action="set-attendance" data-id="${enrollment.id}" data-value="absent">Ausente</button>
                          <button type="button" class="chip ${enrollment.attendance === 'pending' ? 'active' : ''}" data-action="set-attendance" data-id="${enrollment.id}" data-value="pending">Pendiente</button>
                        </div>
                      </td>
                      <td>${row.name}</td>
                      <td>${row.phone}</td>
                      <td>${enrollment.mode}</td>
                      <td>${paymentBadge(enrollment.paymentStatus)}</td>
                      <td>${data.currencyBs(enrollment.amount)}</td>
                      <td>${enrollment.paymentStatus === 'partial' ? `<button type="button" class="btn btn-primary" data-action="confirm-onsite" data-id="${enrollment.id}">Confirmar pago</button>` : ''}</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
      <button type="button" class="fab" data-action="open-emergency"><i data-lucide="plus"></i></button>
    `;
  }

  function renderFinance() {
    const incomes = data.transactions.filter((tx) => tx.type === 'ingreso').reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = data.transactions.filter((tx) => tx.type === 'gasto').reduce((sum, tx) => sum + tx.amount, 0);
    const goal = 5000;
    const progress = Math.min(100, Math.round((incomes / goal) * 100));

    return `
      ${renderWorkspaceHeader('Finanzas', 'Ingresos, gastos y seguimiento de meta mensual')}
      <section class="grid cols-2">
        <article class="fk-card">
          <h2 class="workspace-title">Resumen del mes</h2>
          <p>Ingresos: <strong>${data.currencyBs(incomes)}</strong></p>
          <p>Gastos: <strong>${data.currencyBs(expenses)}</strong></p>
          <p>Ganancia neta: <strong>${data.currencyBs(incomes - expenses)}</strong></p>
          <div class="progress"><span style="width:${progress}%;"></span></div>
          <p style="font-size:.8rem;color:var(--text-muted);">${progress}% de la meta (${data.currencyBs(goal)})</p>
          <button type="button" class="btn btn-primary" data-action="new-transaction">Nueva transacción</button>
        </article>
        <article class="fk-card">
          <h2 class="workspace-title">Ingresos vs gastos (6 meses)</h2>
          <canvas id="finance-chart" height="120"></canvas>
        </article>
      </section>
      <article class="fk-card" style="margin-top:1rem;">
        <h2 class="workspace-title">Transacciones</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Fecha</th><th>Tipo</th><th>Categoría</th><th>Taller</th><th>Monto</th></tr></thead>
            <tbody>
              ${data.transactions
                .map((tx) => `<tr><td>${tx.date}</td><td>${statusBadge(tx.type)}</td><td>${tx.category}</td><td>${tx.workshopId || '-'}</td><td>${data.currencyBs(tx.amount)}</td></tr>`)
                .join('')}
            </tbody>
          </table>
        </div>
      </article>
    `;
  }

  function renderInsights() {
    const topLeads = [...data.leads].sort((a, b) => b.ltv - a.ltv).slice(0, 5);
    return `
      ${renderWorkspaceHeader('Insights', 'Embudo, tendencias y métricas por fuente')}
      <section class="grid cols-2">
        <article class="fk-card">
          <h2 class="workspace-title">Funnel visual</h2>
          <div class="grid">
            <div class="field"><small>new</small><div class="progress"><span style="width:100%;"></span></div></div>
            <div class="field"><small>qualifying</small><div class="progress"><span style="width:72%;"></span></div></div>
            <div class="field"><small>converted</small><div class="progress"><span style="width:43%;"></span></div></div>
          </div>
        </article>
        <article class="fk-card">
          <h2 class="workspace-title">Trend semanal</h2>
          <canvas id="insights-weekly" height="120"></canvas>
        </article>
      </section>
      <section class="grid cols-3" style="margin-top:1rem;">
        <article class="fk-card"><h2 class="workspace-title">Conversión por fuente</h2><canvas id="insights-source" height="150"></canvas></article>
        <article class="fk-card"><h2 class="workspace-title">Salud financiera por taller</h2><canvas id="insights-health" height="150"></canvas></article>
        <article class="fk-card">
          <h2 class="workspace-title">Flow dropoff</h2>
          <div class="grid">
            ${data.insightSeries.flowDropoff.map((row) => `<div class="field"><small>${row.node}</small><p>${row.drop}% abandono</p></div>`).join('')}
          </div>
        </article>
      </section>
      <article class="fk-card" style="margin-top:1rem;">
        <h2 class="workspace-title">Top leads por LTV</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Lead</th><th>LTV</th><th>Estado</th></tr></thead>
            <tbody>${topLeads.map((lead) => `<tr><td>${lead.name}</td><td>${data.currencyBs(lead.ltv)}</td><td>${statusBadge(lead.status)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </article>
    `;
  }

  function renderFlowNodeCard(node, index) {
    const meta = flowTypeMeta(node.type);
    const expanded = !!ui.chatbot.expandedNodeIds[node.id];
    const selected = ui.chatbot.selectedNodeId === node.id;
    const passes = Math.max(25, 100 - index * 11);
    const dropoff = Math.max(3, 8 + index * 5);
    return `
      <article class="flow-node-card ${selected ? 'selected' : ''} group" data-action="flow-select-node" data-id="${node.id}">
        <div class="flow-node-accent" style="background:${meta.gradient};"></div>
        <header class="flow-node-head">
          <div class="flow-node-head-left">
            <div class="flow-type-wrap">
              <button type="button" class="flow-type-btn" data-action="flow-toggle-type-menu" data-id="${node.id}">
                <i data-lucide="${meta.icon}" class="flow-tone-${meta.tone}"></i>
                <span>${meta.label}</span>
                <i data-lucide="chevron-down"></i>
              </button>
              ${
                ui.chatbot.typeMenuNodeId === node.id
                  ? `<div class="flow-type-menu">
                    ${flowTypeOptions()
                      .map((type) => {
                        const option = flowTypeMeta(type);
                        return `<button type="button" data-action="flow-set-type" data-id="${node.id}" data-type="${type}">
                          <i data-lucide="${option.icon}" class="flow-tone-${option.tone}"></i>
                          <span>${option.label}</span>
                        </button>`;
                      })
                      .join('')}
                  </div>`
                  : ''
              }
            </div>
            <div>
              <input class="flow-title-input" data-flow-title="${node.id}" value="${node.title}" />
              <p class="flow-micro">${meta.label} · MÓDULO</p>
            </div>
          </div>
          <div class="flow-node-head-right">
            <label class="flow-timer-label">Timer</label>
            <input class="flow-timer-input mono" data-flow-delay="${node.id}" type="number" min="0" max="120" value="${node.delay}" />
            <div class="flow-card-actions">
              <button type="button" class="icon-btn" data-action="flow-duplicate-node" data-id="${node.id}"><i data-lucide="copy"></i></button>
              <button type="button" class="icon-btn" data-action="flow-delete-node" data-id="${node.id}"><i data-lucide="trash-2"></i></button>
            </div>
            <button type="button" class="icon-btn" data-action="flow-toggle-node" data-id="${node.id}">
              <i data-lucide="${expanded ? 'chevron-up' : 'chevron-down'}"></i>
            </button>
            <span class="flow-drag-handle"><i data-lucide="grip-vertical"></i></span>
          </div>
        </header>
        <div class="flow-node-body ${expanded ? 'open' : ''}">
          <div class="flow-node-body-inner">
            <div class="flow-phase-stack">
              <section class="flow-phase-row">
                <span class="flow-phase-dot"></span>
                <div class="flow-phase-box">
                  <p class="flow-phase-label">ENVIAR · WAEditor</p>
                  <textarea class="input" data-flow-text="${node.id}" rows="3">${node.text}</textarea>
                </div>
              </section>
              <section class="flow-phase-row">
                <span class="flow-phase-dot"></span>
                <div class="flow-phase-box">
                  <p class="flow-phase-label">ESPERAR · Config</p>
                  <input class="input mono" data-flow-wait="${node.id}" value="${node.delay}s antes de procesar" />
                </div>
              </section>
              <section class="flow-phase-row">
                <span class="flow-phase-dot"></span>
                <div class="flow-phase-box">
                  <p class="flow-phase-label">PROCESAR · Lógica/IA</p>
                  <select class="input" data-flow-process="${node.id}">
                    <option value="ai" ${node.type === 'ia' ? 'selected' : ''}>Generar respuesta con IA</option>
                    <option value="keywords" ${node.type === 'keywords' ? 'selected' : ''}>Detectar keywords</option>
                    <option value="capture" ${node.type === 'captura' ? 'selected' : ''}>Capturar dato</option>
                    <option value="action" ${node.type === 'accion' ? 'selected' : ''}>Ejecutar acción</option>
                  </select>
                </div>
              </section>
              <section class="flow-phase-row">
                <span class="flow-phase-dot"></span>
                <div class="flow-phase-box">
                  <p class="flow-phase-label">ENRUTAR · Condicional</p>
                  <input class="input mono" data-flow-next="${node.id}" value="if(ok) -> ${node.next}" />
                  <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.55rem;">
                    <span class="badge badge-emerald">Pases ${passes}%</span>
                    <span class="badge badge-amber">Dropoff ${dropoff}%</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
        <footer class="flow-node-foot"><span class="flow-node-pill"></span></footer>
      </article>
    `;
  }

  function renderFlowBuilderCanvas() {
    return `
      <div class="flow-canvas-grid ${ui.settings.circuitBreaker ? 'paused' : ''}">
        <div class="flow-feed">
          ${data.flowNodes.map((node, index) => renderFlowNodeCard(node, index)).join('')}
        </div>
        ${ui.settings.circuitBreaker ? '<div class="flow-circuit-overlay"></div>' : ''}
      </div>
    `;
  }

  function renderFlowAnalyticsView() {
    return `
      <div class="flow-canvas-grid flow-analytics-view">
        <div class="flow-feed">
          ${data.flowNodes
            .map((node, index) => {
              const meta = flowTypeMeta(node.type);
              const passes = Math.max(22, 100 - index * 13);
              const dropoff = Math.min(78, 6 + index * 8);
              return `
                <article class="flow-node-card flow-analytics-card">
                  <div class="flow-node-accent" style="background:${meta.gradient};"></div>
                  <header class="flow-node-head">
                    <div class="flow-node-head-left">
                      <span class="badge badge-${meta.tone}">${meta.label}</span>
                      <strong class="workspace-title">${node.title}</strong>
                    </div>
                    <span class="badge badge-cyan">PASES ${passes}</span>
                  </header>
                  <div class="flow-heat-link">
                    <div class="flow-heat-fill" style="width:${passes}%;"></div>
                  </div>
                  <p style="margin:.7rem 0 0;" class="workspace-subtitle">Dropoff: ${dropoff}% · Cuello ${dropoff > 30 ? 'caliente' : 'estable'}</p>
                </article>
              `;
            })
            .join('')}
        </div>
        <div class="flow-analytics-overlay"></div>
      </div>
    `;
  }

  function renderFlowLiveView() {
    const selectedSession =
      data.activeSessions.find((session) => session.leadId === ui.chatbot.selectedSessionLeadId) || data.activeSessions[0];
    const selectedLead = selectedSession ? getLead(selectedSession.leadId) : null;
    const selectedConversation = selectedSession ? data.conversations.find((conversation) => conversation.leadId === selectedSession.leadId) : null;
    const nodeIndex = selectedSession ? data.flowNodes.findIndex((node) => node.id === selectedSession.node) : -1;
    const timelineNodes = nodeIndex >= 0 ? data.flowNodes.slice(0, nodeIndex + 1) : [];

    return `
      <div class="flow-live-layout">
        <aside class="flow-live-list">
          <h3 class="workspace-title">Sesiones activas</h3>
          ${data.activeSessions
            .map((session) => {
              const active = session.leadId === (selectedSession ? selectedSession.leadId : '');
              const lead = getLead(session.leadId);
              const tone = lead && lead.score >= 70 ? 'emerald' : lead && lead.score >= 40 ? 'amber' : 'rose';
              return `
                <button type="button" class="flow-live-card ${active ? 'active' : ''}" data-action="flow-select-session" data-id="${session.leadId}">
                  <div class="flow-live-border tone-${tone}"></div>
                  <div>
                    <strong>${session.name}</strong>
                    <p>${session.node} · ${session.since}</p>
                  </div>
                </button>
              `;
            })
            .join('')}
        </aside>
        <section class="flow-live-detail">
          <div class="flow-live-chat">
            <h3 class="workspace-title">Transcripción</h3>
            <div class="flow-live-chat-scroll">
              ${
                selectedConversation
                  ? selectedConversation.messages
                      .slice(-10)
                      .map((message) => `<div class="bubble ${message.type}"><p style="margin:0;">${message.text}</p><small>${message.at}</small></div>`)
                      .join('')
                  : '<p class="workspace-subtitle">Sin transcripción disponible.</p>'
              }
            </div>
          </div>
          <aside class="flow-live-timeline">
            <h3 class="workspace-title">Timeline de nodos</h3>
            <div class="flow-live-timeline-list">
              ${timelineNodes
                .map((node, idx) => `<div class="flow-timeline-row ${idx === timelineNodes.length - 1 ? 'active' : ''}"><span></span><p>${node.title}</p></div>`)
                .join('')}
            </div>
            <div class="field"><small>Lead</small><p>${selectedLead ? selectedLead.name : 'Sin selección'}</p></div>
          </aside>
        </section>
      </div>
    `;
  }

  function renderFlowConfigView() {
    return `
      <div class="flow-canvas-grid">
        <div class="flow-feed">
          <article class="flow-node-card">
            <div class="flow-node-accent" style="background:var(--flow-gradient-rose);"></div>
            <header class="flow-node-head">
              <div class="flow-node-head-left">
                <strong class="workspace-title">Circuit Breaker</strong>
              </div>
              <button type="button" class="btn ${ui.settings.circuitBreaker ? 'btn-danger' : 'btn-primary'}" data-action="flow-toggle-circuit">
                ${ui.settings.circuitBreaker ? 'Pausado' : 'Activo'}
              </button>
            </header>
            <div class="flow-node-body open">
              <div class="flow-node-body-inner">
                <div class="grid cols-2">
                  <label class="field"><small>Umbral inactividad</small><input class="input" data-setting="dormantThresholdHours" value="${ui.settings.dormantThresholdHours}" /></label>
                  <label class="field"><small>Text buffer</small><input class="input" data-setting="textBufferSeconds" value="${ui.settings.textBufferSeconds}" /></label>
                  <label class="field"><small>Delay masivo</small><input class="input" data-setting="massDelaySeconds" value="${ui.settings.massDelaySeconds}" /></label>
                  <label class="field"><small>Hora de nurture</small><input class="input" data-setting="nurtureHour" value="${ui.settings.nurtureHour}" /></label>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function renderWhatsappPreviewPanel() {
    const node = getFlowNodeById(ui.chatbot.selectedNodeId) || data.flowNodes[0];
    const dark = isDarkTheme();
    const themeClass = dark ? 'wa-dark' : 'wa-light';
    return `
      <aside class="flow-wa-preview ${ui.chatbot.previewOpen ? 'open' : ''}">
        <div class="flow-wa-device">
          <div class="flow-wa-notch"></div>
          <div class="flow-wa-screen ${themeClass}">
            <header class="flow-wa-header">
              <strong>Asistente de Daniel</strong>
              <small>en línea</small>
            </header>
            <div class="flow-wa-chat">
              <article class="flow-wa-bubble bot">Hola, gracias por escribir. ¿Buscas constelar o participar?</article>
              <article class="flow-wa-bubble user">Constelar</article>
              <article class="flow-wa-bubble bot">${node ? node.text : 'Mensaje del nodo seleccionado'}</article>
              <div class="flow-wa-options">
                <button type="button">Constelar</button>
                <button type="button">Participar</button>
                <button type="button">Más info</button>
              </div>
            </div>
            <footer class="flow-wa-input">
              <span>Escribe un mensaje</span>
            </footer>
          </div>
        </div>
      </aside>
    `;
  }

  function renderChatbot() {
    const view = ui.chatbot.view;
    return `
      <section class="flow-builder-shell">
        <aside class="flow-toolbar">
          <div class="flow-toolbar-block">
            <button type="button" class="flow-toolbar-btn ${ui.chatbot.selectedTool === 'cursor' ? 'active' : ''}" data-action="flow-select-tool" data-tool="cursor"><i data-lucide="mouse-pointer-2"></i></button>
            <button type="button" class="flow-toolbar-btn ${ui.chatbot.selectedTool === 'zoom' ? 'active' : ''}" data-action="flow-select-tool" data-tool="zoom"><i data-lucide="search"></i></button>
          </div>
          <div class="flow-toolbar-block">
            ${flowTypeOptions()
              .map((type) => {
                const option = flowTypeMeta(type);
                return `<button type="button" class="flow-toolbar-btn flow-tone-${option.tone}" data-action="flow-add-node" data-type="${type}" title="Añadir ${option.label}"><i data-lucide="${option.icon}"></i></button>`;
              })
              .join('')}
          </div>
          <div class="flow-toolbar-block flow-toolbar-views">
            <button type="button" class="flow-toolbar-btn ${view === 'builder' ? 'active' : ''}" data-action="flow-view" data-view="builder"><i data-lucide="network"></i></button>
            <button type="button" class="flow-toolbar-btn ${view === 'analytics' ? 'active' : ''}" data-action="flow-view" data-view="analytics"><i data-lucide="activity"></i></button>
            <button type="button" class="flow-toolbar-btn ${view === 'live' ? 'active' : ''}" data-action="flow-view" data-view="live"><i data-lucide="radio"></i></button>
            <button type="button" class="flow-toolbar-btn ${view === 'config' ? 'active' : ''}" data-action="flow-view" data-view="config"><i data-lucide="sliders-horizontal"></i></button>
          </div>
        </aside>

        <div class="flow-main">
          <header class="flow-topbar">
            <div>
              <h1 class="workspace-title">Embudo</h1>
              <p class="workspace-subtitle">Constructor vertical de módulos con simulador WhatsApp</p>
            </div>
            <div class="flow-topbar-actions">
              <button type="button" class="btn ${ui.settings.circuitBreaker ? 'btn-danger' : 'btn-primary'}" data-action="flow-toggle-circuit">
                ${ui.settings.circuitBreaker ? 'Circuit Breaker: Pausado' : 'Circuit Breaker: Activo'}
              </button>
              <button type="button" class="icon-btn" data-action="flow-theme-toggle"><i data-lucide="sun-moon"></i></button>
              <button type="button" class="btn" data-action="flow-toggle-preview">${ui.chatbot.previewOpen ? 'Cerrar Preview' : 'Preview'}</button>
            </div>
          </header>
          ${
            ui.settings.circuitBreaker
              ? '<div class="flow-pause-banner"><i data-lucide="triangle-alert"></i><span>Embudo pausado: no se procesan sesiones nuevas hasta reactivar.</span></div>'
              : ''
          }
          <div class="flow-content">
            ${view === 'builder' ? renderFlowBuilderCanvas() : ''}
            ${view === 'analytics' ? renderFlowAnalyticsView() : ''}
            ${view === 'live' ? renderFlowLiveView() : ''}
            ${view === 'config' ? renderFlowConfigView() : ''}
            ${ui.chatbot.previewOpen ? renderWhatsappPreviewPanel() : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderSettings() {
    return `
      ${renderWorkspaceHeader('Configuraciones', 'Control completo de automatizaciones y equipo')}
      <section class="grid">
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Horarios</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-horarios"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap open" id="settings-horarios"><div class="accordion-inner"><div class="accordion-content">
            <label class="field"><small>Cron nurture diario</small><input class="input" data-setting="nurtureHour" value="${ui.settings.nurtureHour}" /></label>
            <label class="field"><small>Delay mensajes masivos (s)</small><input class="input" type="number" data-setting="massDelaySeconds" value="${ui.settings.massDelaySeconds}" /></label>
            <div class="info-row">
              <label class="field"><small>Silencio desde</small><input class="input" data-setting="silentWindowStart" value="${ui.settings.silentWindowStart}" /></label>
              <label class="field"><small>Silencio hasta</small><input class="input" data-setting="silentWindowEnd" value="${ui.settings.silentWindowEnd}" /></label>
            </div>
          </div></div></div>
        </article>
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Bot</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-bot"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap" id="settings-bot"><div class="accordion-inner"><div class="accordion-content">
            <label class="field"><small>Dormant threshold (h)</small><input class="input" type="number" data-setting="dormantThresholdHours" value="${ui.settings.dormantThresholdHours}" /></label>
            <label class="field"><small>Text buffer (s)</small><input class="input" type="number" data-setting="textBufferSeconds" value="${ui.settings.textBufferSeconds}" /></label>
            <button type="button" class="btn ${ui.settings.circuitBreaker ? 'btn-danger' : 'btn-primary'}" data-action="toggle-circuit-breaker">${ui.settings.circuitBreaker ? 'Reactivar embudo' : 'Pausar embudo'}</button>
          </div></div></div>
        </article>
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Pagos y OCR</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-payments"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap" id="settings-payments"><div class="accordion-inner"><div class="accordion-content">
            <div class="info-row">
              <label class="field"><small>Monto participa</small><input class="input" type="number" data-setting="amountParticipa" value="${ui.settings.amountParticipa}" /></label>
              <label class="field"><small>Monto constela</small><input class="input" type="number" data-setting="amountConstela" value="${ui.settings.amountConstela}" /></label>
            </div>
            <div class="grid cols-2">
              ${[1, 2, 3, 4]
                .map(
                  (slot) => `<div class="field"><small>Slot QR ${slot}</small><input class="input" placeholder="Label y monto" value="QR ${slot} · Bs. ${slot % 2 ? 150 : 250}" /></div>`
                )
                .join('')}
            </div>
            <label class="field"><small>Modo debug OCR</small>
              <select class="input" data-setting="ocrDebug">
                <option value="false" ${!ui.settings.ocrDebug ? 'selected' : ''}>Inactivo</option>
                <option value="true" ${ui.settings.ocrDebug ? 'selected' : ''}>Activo</option>
              </select>
            </label>
          </div></div></div>
        </article>
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Notificaciones</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-notifications"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap" id="settings-notifications"><div class="accordion-inner"><div class="accordion-content">
            ${[
              ['nuevoLead', 'Nuevo lead'],
              ['pagoConfirmado', 'Pago confirmado'],
              ['escalacion', 'Escalación'],
              ['nuevoMensaje', 'Mensaje entrante']
            ]
              .map(
                ([key, label]) => `<label class="field" style="display:flex;align-items:center;gap:.6rem;"><input type="checkbox" data-setting-check="${key}" ${
                  ui.settings.notifications[key] ? 'checked' : ''
                } /> <span>${label}</span></label>`
              )
              .join('')}
          </div></div></div>
        </article>
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Equipo</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-team"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap" id="settings-team"><div class="accordion-inner"><div class="accordion-content">
            <div class="table-wrap">
              <table>
                <thead><tr><th>Usuario</th><th>Rol</th><th>Módulos permitidos</th></tr></thead>
                <tbody>${data.users.map((user) => `<tr><td>${user.name}</td><td>${user.role}</td><td>${user.modules.join(', ')}</td></tr>`).join('')}</tbody>
              </table>
            </div>
          </div></div></div>
        </article>
        <article class="fk-card">
          <div class="accordion-card-header">
            <strong class="workspace-title">Mi cuenta</strong>
            <button type="button" class="icon-btn accordion-toggle" data-action="toggle-accordion" data-target="settings-account"><i data-lucide="chevron-down"></i></button>
          </div>
          <div class="accordion-wrap" id="settings-account"><div class="accordion-inner"><div class="accordion-content">
            <label class="field"><small>Cambiar PIN</small><input class="input mono" maxlength="4" placeholder="0000" /></label>
            <button type="button" class="btn btn-primary">Guardar PIN</button>
          </div></div></div>
        </article>
      </section>
    `;
  }

  function renderRouteContent() {
    if (ui.route === 'dashboard') return renderDashboard();
    if (ui.route === 'conversations') return renderConversations();
    if (ui.route === 'crm') return renderCrm();
    if (ui.route === 'workshops') return renderWorkshops();
    if (ui.route === 'workshopsEnrollments') return renderEnrollments();
    if (ui.route === 'workshopsAttendance') return renderAttendance();
    if (ui.route === 'finance') return renderFinance();
    if (ui.route === 'insights') return renderInsights();
    if (ui.route === 'chatbot') return renderChatbot();
    return renderSettings();
  }

  function renderCurrentRoute() {
    const workspace = document.getElementById('workspace');
    if (!workspace) return;
    workspace.classList.toggle('flow-workspace', ui.route === 'chatbot');
    workspace.innerHTML = renderRouteContent();
    renderModals();
    bindCommonInteractions();
    renderChartsForRoute();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderModals() {
    const host = document.getElementById('modal-host');
    if (!host) return;
    const nodes = [];

    if (ui.modals.workshop) {
      nodes.push(`
        <div class="modal-backdrop" data-action="close-modal" data-modal="workshop">
          <div class="modal" onclick="event.stopPropagation()">
            <h3 class="workspace-title">Nuevo taller</h3>
            <div class="grid cols-2">
              <div class="grid">
                <label class="field"><small>Nombre</small><input class="input" id="new-workshop-name" value="Constelaciones Familiares — Julio" /></label>
                <label class="field"><small>Fecha</small><input class="input" id="new-workshop-date" value="2026-07-12" /></label>
                <label class="field"><small>Venue</small><input class="input" id="new-workshop-venue" value="Sala Prana" /></label>
                <label class="field"><small>Precios</small><input class="input" id="new-workshop-prices" value="260 / 160" /></label>
                <button type="button" class="btn btn-primary" data-action="save-workshop">Guardar taller</button>
              </div>
              <div class="field">
                <small>Preview de copy en tiempo real</small>
                <p id="new-workshop-preview">Completa los campos para generar el copy automático.</p>
              </div>
            </div>
          </div>
        </div>
      `);
    }

    if (ui.modals.proof) {
      const enrollment = data.enrollments.find((item) => item.id === ui.modals.proof);
      const lead = enrollment ? getLead(enrollment.leadId) : null;
      nodes.push(`
        <div class="modal-backdrop" data-action="close-modal" data-modal="proof">
          <div class="modal" onclick="event.stopPropagation()">
            <h3 class="workspace-title">Comprobante (OCR simulado)</h3>
            <p>${lead ? lead.name : 'Lead'} · ${enrollment ? data.currencyBs(enrollment.amount) : ''}</p>
            <img src="https://placehold.co/640x360/f4f4f5/3f3f46?text=Comprobante+OCR" alt="Comprobante OCR" style="width:100%;border-radius:.75rem;border:1px solid var(--border-color);" />
            <div class="grid cols-3" style="margin-top:.7rem;">
              <div class="field"><small>Monto extraído</small><p>${enrollment ? data.currencyBs(enrollment.amount) : '-'}</p></div>
              <div class="field"><small>Fecha</small><p>2026-04-15</p></div>
              <div class="field"><small>Banco</small><p>Banco Mercantil</p></div>
            </div>
          </div>
        </div>
      `);
    }

    if (ui.modals.confirmPayment) {
      const enrollment = data.enrollments.find((item) => item.id === ui.modals.confirmPayment);
      const lead = enrollment ? getLead(enrollment.leadId) : null;
      nodes.push(`
        <div class="modal-backdrop" data-action="close-modal" data-modal="confirmPayment">
          <div class="modal" onclick="event.stopPropagation()">
            <h3 class="workspace-title">Confirmar pago en sitio</h3>
            <p>Inscrito: <strong>${lead ? lead.name : '-'}</strong></p>
            <p>Monto: <strong>${enrollment ? data.currencyBs(enrollment.amount) : '-'}</strong></p>
            <div style="display:flex;gap:.5rem;justify-content:flex-end;">
              <button type="button" class="btn" data-action="close-modal" data-modal="confirmPayment">Cancelar</button>
              <button type="button" class="btn btn-primary" data-action="do-confirm-onsite" data-id="${ui.modals.confirmPayment}">Confirmar</button>
            </div>
          </div>
        </div>
      `);
    }

    if (ui.modals.emergency) {
      nodes.push(`
        <div class="modal-backdrop" data-action="close-modal" data-modal="emergency">
          <div class="modal" onclick="event.stopPropagation()">
            <h3 class="workspace-title">Añadir participante de emergencia</h3>
            <div class="grid">
              <label class="field"><small>Nombre completo</small><input id="emergency-name" class="input" /></label>
              <label class="field"><small>Teléfono</small><input id="emergency-phone" class="input" /></label>
              <div class="info-row">
                <label class="field"><small>Modalidad</small>
                  <select id="emergency-mode" class="input">
                    <option value="participa">Participa</option>
                    <option value="constela">Constela</option>
                  </select>
                </label>
                <label class="field"><small>Estado de pago</small>
                  <select id="emergency-payment" class="input">
                    <option value="unpaid">Pendiente</option>
                    <option value="partial">Pago en sitio</option>
                    <option value="paid">Pagado</option>
                  </select>
                </label>
              </div>
              <label class="field"><small>Monto</small><input id="emergency-amount" class="input" type="number" value="150" /></label>
              <button type="button" class="btn btn-primary" data-action="save-emergency">Guardar</button>
            </div>
          </div>
        </div>
      `);
    }

    host.innerHTML = nodes.join('');
  }

  function bindCommonInteractions() {
    document.querySelectorAll('[data-action="close-modal"]').forEach((button) => {
      button.addEventListener('click', function () {
        const modal = button.getAttribute('data-modal');
        if (modal === 'workshop') ui.modals.workshop = false;
        if (modal === 'proof') ui.modals.proof = null;
        if (modal === 'confirmPayment') ui.modals.confirmPayment = null;
        if (modal === 'emergency') ui.modals.emergency = false;
        renderCurrentRoute();
      });
    });

    const workspace = document.getElementById('workspace');
    if (!workspace) return;

    workspace.querySelectorAll('[data-action]').forEach((element) => {
      const action = element.getAttribute('data-action');
      if (!action) return;
      element.addEventListener('click', (event) => handleAction(action, element, event));
    });

    const modalHost = document.getElementById('modal-host');
    if (modalHost) {
      modalHost.querySelectorAll('[data-action]').forEach((element) => {
        const action = element.getAttribute('data-action');
        if (!action) return;
        element.addEventListener('click', (event) => handleAction(action, element, event));
      });
    }

    workspace.querySelectorAll('input[data-setting],select[data-setting]').forEach((input) => {
      input.addEventListener('change', function () {
        const key = input.getAttribute('data-setting');
        if (!key) return;
        const value = input.type === 'number' ? Number(input.value) : input.value;
        ui.settings[key] = value;
        saveSettings();
        showToast('Configuración guardada', `${key}: ${value}`);
      });
    });

    workspace.querySelectorAll('input[data-setting-check]').forEach((input) => {
      input.addEventListener('change', function () {
        const key = input.getAttribute('data-setting-check');
        if (!key) return;
        ui.settings.notifications[key] = input.checked;
        saveSettings();
      });
    });

    const attendanceSearch = document.getElementById('attendance-search');
    if (attendanceSearch) {
      attendanceSearch.addEventListener('input', function () {
        ui.attendance.search = attendanceSearch.value;
        renderCurrentRoute();
      });
    }

    const composer = document.getElementById('composer-input');
    if (composer) {
      composer.addEventListener('input', function () {
        const hasSlash = composer.value.trim().startsWith('/');
        if (ui.conversation.quickMenuOpen !== hasSlash) {
          ui.conversation.quickMenuOpen = hasSlash;
          renderCurrentRoute();
        }
      });
      composer.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          handleSendMessage();
        }
      });
    }

    const workshopFormInputs = ['new-workshop-name', 'new-workshop-date', 'new-workshop-venue', 'new-workshop-prices'];
    workshopFormInputs.forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('input', updateWorkshopPreview);
    });
    if (ui.modals.workshop) updateWorkshopPreview();

    const emergencyMode = document.getElementById('emergency-mode');
    if (emergencyMode) {
      emergencyMode.addEventListener('change', function () {
        const amount = document.getElementById('emergency-amount');
        if (!amount) return;
        amount.value = emergencyMode.value === 'constela' ? String(ui.settings.amountConstela) : String(ui.settings.amountParticipa);
      });
    }
  }

  function handleAction(action, element, event) {
    if (action.startsWith('flow-') && action !== 'flow-select-node' && event) {
      event.stopPropagation();
    }
    if (action === 'toggle-accordion') {
      if (event) event.stopPropagation();
      const targetId = element.getAttribute('data-target');
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      target.classList.toggle('open');
      return;
    }
    if (action === 'open-mobile-sidebar') {
      ui.mobileSidebarOpen = true;
      renderShell();
      renderCurrentRoute();
      return;
    }
    if (action === 'crm-tab') {
      ui.crmTab = element.getAttribute('data-tab');
      renderCurrentRoute();
      return;
    }
    if (action === 'lead-filter') {
      ui.leadFilter = element.getAttribute('data-filter') || 'Todos';
      renderCurrentRoute();
      return;
    }
    if (action === 'change-label') return;
    if (action === 'send-nurture-now') {
      const lead = getLead(element.getAttribute('data-id'));
      if (lead) showToast('Nurture manual', `Mensaje enviado a ${lead.name}`);
      return;
    }
    if (action === 'workshop-filter') {
      ui.workshopFilter = element.getAttribute('data-filter') || 'Todos';
      renderCurrentRoute();
      return;
    }
    if (action === 'open-new-workshop') {
      ui.modals.workshop = true;
      renderCurrentRoute();
      return;
    }
    if (action === 'save-workshop') {
      const name = document.getElementById('new-workshop-name');
      const date = document.getElementById('new-workshop-date');
      const venue = document.getElementById('new-workshop-venue');
      const prices = document.getElementById('new-workshop-prices');
      if (!name || !date || !venue || !prices) return;
      data.workshops.push({
        id: `w-${100 + data.workshops.length + 1}`,
        name: name.value,
        date: date.value,
        startTime: '16:00',
        endTime: '20:00',
        status: 'borrador',
        venue: venue.value,
        venueAddress: 'Cochabamba',
        mapsUrl: '',
        seatsTotal: 24,
        seatsTaken: 0,
        constelarPrice: Number(prices.value.split('/')[0]) || 250,
        participarPrice: Number(prices.value.split('/')[1]) || 150,
        hashtags: ['#constelaciones', '#cochabamba'],
        copy: `${name.value}. Fecha ${date.value}. Venue ${venue.value}.`,
        expenses: []
      });
      ui.modals.workshop = false;
      showToast('Taller creado', `${name.value} guardado en borrador`);
      renderCurrentRoute();
      return;
    }
    if (action === 'copy-workshop-copy') {
      const workshop = getWorkshop(element.getAttribute('data-id'));
      if (!workshop) return;
      navigator.clipboard.writeText(workshop.copy).catch(() => {});
      showToast('Copy copiado', workshop.name);
      return;
    }
    if (action === 'workshop-status') return;
    if (action === 'enrollment-filter') {
      const key = element.getAttribute('data-key');
      if (!key) return;
      ui.enrollmentFilters[key] = element.value;
      renderCurrentRoute();
      return;
    }
    if (action === 'confirm-payment') {
      const enrollment = data.enrollments.find((item) => item.id === element.getAttribute('data-id'));
      if (!enrollment) return;
      enrollment.paymentStatus = 'paid';
      showToast('Pago confirmado', `Inscripción ${enrollment.id} actualizada`);
      renderCurrentRoute();
      return;
    }
    if (action === 'reject-payment') {
      const enrollment = data.enrollments.find((item) => item.id === element.getAttribute('data-id'));
      if (!enrollment) return;
      enrollment.status = 'cancelled';
      showToast('Pago rechazado', `Inscripción ${enrollment.id} marcada como cancelada`);
      renderCurrentRoute();
      return;
    }
    if (action === 'view-proof') {
      ui.modals.proof = element.getAttribute('data-id');
      renderCurrentRoute();
      return;
    }
    if (action === 'mark-attendance') {
      const enrollment = data.enrollments.find((item) => item.id === element.getAttribute('data-id'));
      if (!enrollment) return;
      enrollment.attendance = enrollment.attendance === 'present' ? 'pending' : 'present';
      renderCurrentRoute();
      return;
    }
    if (action === 'attendance-open-workshop') {
      ui.attendance.workshopId = element.getAttribute('data-id');
      renderCurrentRoute();
      return;
    }
    if (action === 'attendance-back') {
      ui.attendance.workshopId = null;
      ui.attendance.search = '';
      renderCurrentRoute();
      return;
    }
    if (action === 'attendance-sort') {
      const key = element.getAttribute('data-key');
      if (!key) return;
      if (ui.attendance.sortKey === key) ui.attendance.sortDir *= -1;
      else {
        ui.attendance.sortKey = key;
        ui.attendance.sortDir = 1;
      }
      renderCurrentRoute();
      return;
    }
    if (action === 'set-attendance') {
      const enrollment = data.enrollments.find((item) => item.id === element.getAttribute('data-id'));
      if (!enrollment) return;
      enrollment.attendance = element.getAttribute('data-value');
      renderCurrentRoute();
      return;
    }
    if (action === 'confirm-onsite') {
      ui.modals.confirmPayment = element.getAttribute('data-id');
      renderCurrentRoute();
      return;
    }
    if (action === 'do-confirm-onsite') {
      const enrollment = data.enrollments.find((item) => item.id === element.getAttribute('data-id'));
      if (!enrollment) return;
      enrollment.paymentStatus = 'paid';
      ui.modals.confirmPayment = null;
      showToast('Pago confirmado', `${enrollment.id} actualizado a pagado`);
      renderCurrentRoute();
      return;
    }
    if (action === 'open-emergency') {
      ui.modals.emergency = true;
      renderCurrentRoute();
      return;
    }
    if (action === 'save-emergency') {
      const name = document.getElementById('emergency-name');
      const phone = document.getElementById('emergency-phone');
      const mode = document.getElementById('emergency-mode');
      const payment = document.getElementById('emergency-payment');
      const amount = document.getElementById('emergency-amount');
      if (!name || !name.value.trim() || !mode || !payment || !amount) return;
      const leadId = `l-${String(data.leads.length + 1).padStart(3, '0')}`;
      const enrollmentId = `e-${String(data.enrollments.length + 1).padStart(3, '0')}`;
      data.leads.push({
        id: leadId,
        name: name.value.trim(),
        phone: phone ? phone.value || 's/d' : 's/d',
        email: '',
        city: 'Cochabamba',
        waName: name.value.trim(),
        nameQuality: 'nombre_completo',
        label: 'cliente',
        status: 'converted',
        score: 80,
        channel: 'whatsapp',
        lastContact: new Date().toISOString(),
        tags: [{ category: 'stage', value: 'converted' }, { category: 'quality', value: 'lead_caliente' }],
        notes: 'Alta manual en asistencia.',
        ltv: Number(amount.value)
      });
      data.enrollments.push({
        id: enrollmentId,
        workshopId: ui.attendance.workshopId,
        leadId,
        mode: mode.value,
        paymentStatus: payment.value,
        status: 'confirmed',
        attendance: 'pending',
        amount: Number(amount.value),
        enrolledAt: new Date().toISOString().slice(0, 10)
      });
      ui.modals.emergency = false;
      showToast('Participante añadido', name.value.trim());
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-view') {
      ui.chatbot.view = element.getAttribute('data-view') || 'builder';
      ui.chatbot.typeMenuNodeId = null;
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-select-tool') {
      ui.chatbot.selectedTool = element.getAttribute('data-tool') || 'cursor';
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-toggle-preview') {
      ui.chatbot.previewOpen = !ui.chatbot.previewOpen;
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-theme-toggle') {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('fk-theme', next);
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-toggle-circuit') {
      if (!window.confirm(ui.settings.circuitBreaker ? '¿Reactivar embudo global?' : '¿Pausar embudo global?')) return;
      ui.settings.circuitBreaker = !ui.settings.circuitBreaker;
      saveSettings();
      renderCurrentRoute();
      return;
    }
    if (action === 'toggle-circuit-breaker') {
      if (!window.confirm(ui.settings.circuitBreaker ? '¿Reactivar embudo global?' : '¿Pausar embudo global?')) return;
      ui.settings.circuitBreaker = !ui.settings.circuitBreaker;
      saveSettings();
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-toggle-node') {
      const nodeId = element.getAttribute('data-id');
      if (!nodeId) return;
      ui.chatbot.expandedNodeIds[nodeId] = !ui.chatbot.expandedNodeIds[nodeId];
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-toggle-type-menu') {
      const nodeId = element.getAttribute('data-id');
      if (!nodeId) return;
      ui.chatbot.typeMenuNodeId = ui.chatbot.typeMenuNodeId === nodeId ? null : nodeId;
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-set-type') {
      const nodeId = element.getAttribute('data-id');
      const nextType = element.getAttribute('data-type');
      const node = nodeId ? getFlowNodeById(nodeId) : null;
      if (!node || !nextType) return;
      node.type = nextType;
      ui.chatbot.typeMenuNodeId = null;
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-duplicate-node') {
      const nodeId = element.getAttribute('data-id');
      const node = nodeId ? getFlowNodeById(nodeId) : null;
      if (!node) return;
      const clone = {
        ...node,
        id: `fn-${String(Date.now()).slice(-6)}`,
        title: `${node.title} (copia)`
      };
      const index = data.flowNodes.findIndex((item) => item.id === node.id);
      if (index < 0) return;
      data.flowNodes.splice(index + 1, 0, clone);
      ui.chatbot.expandedNodeIds[clone.id] = true;
      showToast('Nodo duplicado', clone.title);
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-delete-node') {
      const nodeId = element.getAttribute('data-id');
      const index = data.flowNodes.findIndex((node) => node.id === nodeId);
      if (index < 0) return;
      if (!window.confirm('¿Eliminar este nodo del embudo?')) return;
      const [removed] = data.flowNodes.splice(index, 1);
      delete ui.chatbot.expandedNodeIds[nodeId];
      if (ui.chatbot.selectedNodeId === nodeId) {
        ui.chatbot.selectedNodeId = data.flowNodes[0] ? data.flowNodes[0].id : null;
      }
      showToast('Nodo eliminado', removed.title);
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-select-node') {
      const nodeId = element.getAttribute('data-id');
      if (!nodeId) return;
      ui.chatbot.selectedNodeId = nodeId;
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-add-node') {
      const type = element.getAttribute('data-type') || 'mensaje';
      const meta = flowTypeMeta(type);
      const nextId = `fn-${String(Date.now()).slice(-6)}`;
      data.flowNodes.push({
        id: nextId,
        type,
        title: `Nuevo ${meta.label}`,
        delay: 1,
        next: 'fin',
        text: 'Escribe aquí el contenido del módulo.'
      });
      ui.chatbot.expandedNodeIds[nextId] = true;
      ui.chatbot.selectedNodeId = nextId;
      ui.chatbot.view = 'builder';
      showToast('Nodo añadido', `Se agregó ${meta.label}`);
      renderCurrentRoute();
      return;
    }
    if (action === 'flow-select-session') {
      const leadId = element.getAttribute('data-id');
      if (!leadId) return;
      ui.chatbot.selectedSessionLeadId = leadId;
      renderCurrentRoute();
      return;
    }
    if (action === 'select-conversation') {
      ui.conversation.selectedId = element.getAttribute('data-id');
      if (window.innerWidth <= 767) ui.conversation.mobileChatOpen = true;
      const selected = getConversation(ui.conversation.selectedId);
      if (selected) selected.unread = 0;
      renderCurrentRoute();
      return;
    }
    if (action === 'back-to-list') {
      ui.conversation.mobileChatOpen = false;
      renderCurrentRoute();
      return;
    }
    if (action === 'toggle-drawer') {
      ui.conversation.drawerOpen = !ui.conversation.drawerOpen;
      renderCurrentRoute();
      return;
    }
    if (action === 'close-drawer') {
      ui.conversation.drawerOpen = false;
      renderCurrentRoute();
      return;
    }
    if (action === 'toggle-attach-menu') {
      if (event) event.stopPropagation();
      ui.conversation.attachMenuOpen = !ui.conversation.attachMenuOpen;
      if (ui.conversation.attachMenuOpen) ui.conversation.quickResponsesPanelOpen = false;
      renderCurrentRoute();
      return;
    }
    if (action === 'attach-quick-responses') {
      if (event) event.stopPropagation();
      ui.conversation.attachMenuOpen = false;
      ui.conversation.quickResponsesPanelOpen = true;
      renderCurrentRoute();
      return;
    }
    if (action === 'attach-upload-image') {
      if (event) event.stopPropagation();
      ui.conversation.attachMenuOpen = false;
      ui.conversation.quickResponsesPanelOpen = false;
      simulateFileUpload('Imagen');
      renderCurrentRoute();
      return;
    }
    if (action === 'attach-upload-document') {
      if (event) event.stopPropagation();
      ui.conversation.attachMenuOpen = false;
      ui.conversation.quickResponsesPanelOpen = false;
      simulateFileUpload('Documento');
      renderCurrentRoute();
      return;
    }
    if (action === 'close-quick-responses-panel') {
      ui.conversation.quickResponsesPanelOpen = false;
      renderCurrentRoute();
      return;
    }
    if (action === 'insert-quick-response') {
      if (event) event.stopPropagation();
      const snippetId = element.getAttribute('data-id');
      const snippet = ui.conversation.quickResponses.find((item) => item.id === snippetId);
      const input = document.getElementById('composer-input');
      if (!snippet || !input) return;
      if (snippet.type === 'image') {
        simulateFileUpload('Imagen (snippet)');
        input.value = snippet.caption || '';
      } else {
        input.value = snippet.content;
      }
      ui.conversation.quickResponsesPanelOpen = false;
      renderCurrentRoute();
      return;
    }
    if (action === 'save-quick-response') {
      const titleInput = document.getElementById('qr-new-title');
      const contentInput = document.getElementById('qr-new-content');
      const captionInput = document.getElementById('qr-new-caption');
      if (!titleInput || !contentInput) return;
      const title = titleInput.value.trim();
      const content = contentInput.value.trim();
      const caption = captionInput ? captionInput.value.trim() : '';
      if (!title || !content) return;
      const isImage = /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(content) || content.includes('placehold.co');
      ui.conversation.quickResponses.unshift({
        id: `qr-${Date.now()}`,
        title: title.startsWith('/') ? title : `/${title}`,
        type: isImage ? 'image' : 'text',
        content,
        caption
      });
      showToast('Snippet guardado', isImage ? 'Tipo imagen' : 'Tipo texto');
      renderCurrentRoute();
      return;
    }
    if (action === 'pick-command') {
      const command = element.getAttribute('data-command') || '';
      const input = document.getElementById('composer-input');
      if (input) input.value = command;
      ui.conversation.quickMenuOpen = false;
      ui.conversation.quickResponsesPanelOpen = false;
      handleSendMessage();
      return;
    }
    if (action === 'send-message') {
      handleSendMessage();
      return;
    }
    if (action === 'resume-bot') {
      showToast('Resumir bot', 'Selecciona el nodo en el que quieres retomar');
      return;
    }
    if (action === 'toggle-chat-list') {
      ui.conversation.listCollapsed = !ui.conversation.listCollapsed;
      return;
    }
  }

  function handleSendMessage() {
    const input = document.getElementById('composer-input');
    const text = input ? input.value.trim() : '';
    if (!text) return;
    const conversation = getConversation(ui.conversation.selectedId);
    if (!conversation) return;
    conversation.messages.push({
      id: `m-${Date.now()}`,
      type: 'outbound-owner',
      text,
      at: new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })
    });
    conversation.lastMessage = text;
    conversation.time = 'Ahora';
    conversation.status = 'pending';
    conversation.inboxState = 'pending';
    if (input) input.value = '';
    ui.conversation.quickMenuOpen = false;
    ui.conversation.attachMenuOpen = false;
    ui.conversation.quickResponsesPanelOpen = false;
    renderCurrentRoute();
  }

  function simulateFileUpload(kind) {
    showToast('Carga simulada', `${kind} añadido al composer`);
  }

  function updateWorkshopPreview() {
    const name = document.getElementById('new-workshop-name');
    const date = document.getElementById('new-workshop-date');
    const venue = document.getElementById('new-workshop-venue');
    const prices = document.getElementById('new-workshop-prices');
    const preview = document.getElementById('new-workshop-preview');
    if (!name || !date || !venue || !prices || !preview) return;
    preview.textContent = `Reservas por WhatsApp. ${name.value}. Fecha ${date.value}. Venue ${venue.value}. Costos ${prices.value} Bs.`;
  }

  function showToast(title, description) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const toast = document.createElement('article');
    toast.className = 'toast';
    toast.innerHTML = `<strong style="display:block;color:var(--text-primary);">${title}</strong><span style="font-size:.8rem;color:var(--text-muted);">${description}</span>`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function renderChartsForRoute() {
    if (typeof window.Chart === 'undefined') return;
    Object.keys(charts).forEach((key) => {
      if (charts[key]) {
        charts[key].destroy();
        delete charts[key];
      }
    });

    if (ui.route === 'finance') {
      const ctx = document.getElementById('finance-chart');
      if (!ctx) return;
      charts.finance = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr'],
          datasets: [
            { label: 'Ingresos', data: [2200, 2500, 2800, 2600, 3200, 3400], backgroundColor: '#34d399' },
            { label: 'Gastos', data: [1000, 1200, 1100, 1400, 1300, 990], backgroundColor: '#f59e0b' }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    if (ui.route === 'insights') {
      const weekly = document.getElementById('insights-weekly');
      const source = document.getElementById('insights-source');
      const health = document.getElementById('insights-health');
      if (weekly) {
        charts.weekly = new window.Chart(weekly, {
          type: 'line',
          data: {
            labels: data.insightSeries.weekly.labels,
            datasets: [
              { label: 'Nuevos leads', data: data.insightSeries.weekly.leads, borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.15)', tension: 0.35, fill: true },
              { label: 'Conversiones', data: data.insightSeries.weekly.conversions, borderColor: '#059669', backgroundColor: 'rgba(5,150,105,.1)', tension: 0.35, fill: true }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }
      if (source) {
        charts.source = new window.Chart(source, {
          type: 'doughnut',
          data: {
            labels: data.insightSeries.sources.map((item) => item.source),
            datasets: [{ data: data.insightSeries.sources.map((item) => item.value), backgroundColor: ['#2563eb', '#7c3aed', '#f59e0b', '#06b6d4'] }]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }
      if (health) {
        charts.health = new window.Chart(health, {
          type: 'bar',
          data: {
            labels: data.insightSeries.workshopHealth.map((item) => item.workshop),
            datasets: [
              { label: 'Pagado', data: data.insightSeries.workshopHealth.map((item) => item.paid), backgroundColor: '#10b981' },
              { label: 'Parcial', data: data.insightSeries.workshopHealth.map((item) => item.partial), backgroundColor: '#f59e0b' },
              { label: 'Pendiente', data: data.insightSeries.workshopHealth.map((item) => item.pending), backgroundColor: '#f43f5e' }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }
    }
  }

  function simulateRealtimeMessage() {
    const openConversations = data.conversations.filter((convo) => convo.status !== 'resolved');
    if (!openConversations.length) return;
    const convo = openConversations[Math.floor(Math.random() * openConversations.length)];
    const snippets = [
      'Hola, ¿todavía hay cupos?',
      'Te acabo de enviar el comprobante.',
      '¿A qué hora empieza exactamente?',
      '¿Puedo ir con mi hermana?',
      'Gracias, me interesa participar.'
    ];
    const text = snippets[Math.floor(Math.random() * snippets.length)];
    convo.messages.push({
      id: `m-${Date.now()}`,
      type: 'inbound',
      text,
      at: new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })
    });
    convo.lastMessage = text;
    convo.time = 'Ahora';
    convo.unread += 1;
    showToast(`Mensaje nuevo · ${convo.name}`, text.slice(0, 72));
    data.activities.unshift({
      id: `a-${Date.now()}`,
      at: new Date().toLocaleString('es-BO', { hour12: false }),
      text: `Nuevo mensaje de ${convo.name}: ${text}`,
      type: 'conversation'
    });
    data.activities = data.activities.slice(0, 12);
    renderShell();
    renderCurrentRoute();
  }

  function simulateKpiDrift() {
    ui.liveConnected = Math.random() > 0.1;
    const lead = data.leads[Math.floor(Math.random() * data.leads.length)];
    if (lead) {
      lead.score = Math.max(5, Math.min(99, lead.score + (Math.random() > 0.5 ? 1 : -1)));
    }
    if (ui.route === 'dashboard') renderCurrentRoute();
  }

  function setupTheme() {
    const storedTheme = localStorage.getItem('fk-theme') || 'light';
    document.documentElement.setAttribute('data-theme', storedTheme);
  }

  function initApp() {
    setupTheme();
    renderShell();

    const router = window.FlowKitRouter.init({
      initialRoute: window.__FLOWKIT_INITIAL_ROUTE || window.FlowKitRouter.inferRouteFromPath(),
      onRouteChange(route) {
        ui.route = route;
        ui.mobileSidebarOpen = false;
        renderCurrentRoute();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 767 && ui.mobileSidebarOpen) {
        ui.mobileSidebarOpen = false;
        renderShell();
        renderCurrentRoute();
      }
    });

    setInterval(simulateRealtimeMessage, 30000);
    setInterval(simulateKpiDrift, 60000);

    window.FlowKitApp = {
      router
    };
  }

  document.addEventListener('change', function (event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches('select[data-action="change-label"]')) {
      const lead = getLead(target.getAttribute('data-id'));
      if (!lead) return;
      lead.label = target.value;
      showToast('Label actualizado', `${lead.name} → ${target.value}`);
      renderCurrentRoute();
      return;
    }
    if (target.matches('select[data-action="workshop-status"]')) {
      const workshop = getWorkshop(target.getAttribute('data-id'));
      if (!workshop) return;
      workshop.status = target.value;
      showToast('Estado de taller', `${workshop.name} → ${target.value}`);
      renderCurrentRoute();
      return;
    }
    if (target.matches('select[data-action="assign-conversation"]')) {
      const conversation = getConversation(ui.conversation.selectedId);
      if (!conversation) return;
      conversation.assignedTo = target.value;
      showToast('Asignación actualizada', `${conversation.name} → ${target.value}`);
      return;
    }
    if (target.matches('select[data-action="toggle-bot"]')) {
      const conversation = getConversation(ui.conversation.selectedId);
      if (!conversation) return;
      conversation.botEnabled = target.value === 'on';
      showToast('Bot actualizado', conversation.botEnabled ? 'Bot activado' : 'Bot detenido');
      return;
    }
    if (target.matches('input[data-flow-title]')) {
      const node = getFlowNodeById(target.getAttribute('data-flow-title'));
      if (!node) return;
      node.title = target.value.trim() || node.title;
      return;
    }
    if (target.matches('input[data-flow-delay]')) {
      const node = getFlowNodeById(target.getAttribute('data-flow-delay'));
      if (!node) return;
      node.delay = Math.max(0, Math.min(120, Number(target.value) || 0));
      return;
    }
    if (target.matches('textarea[data-flow-text]')) {
      const node = getFlowNodeById(target.getAttribute('data-flow-text'));
      if (!node) return;
      node.text = target.value;
      if (ui.chatbot.previewOpen) renderCurrentRoute();
      return;
    }
    if (target.matches('input[data-flow-next]')) {
      const node = getFlowNodeById(target.getAttribute('data-flow-next'));
      if (!node) return;
      const next = target.value.includes('->') ? target.value.split('->').pop().trim() : target.value.trim();
      node.next = next || node.next;
      return;
    }
    if (target.matches('select[data-flow-process]')) {
      const node = getFlowNodeById(target.getAttribute('data-flow-process'));
      if (!node) return;
      const map = { ai: 'ia', keywords: 'keywords', capture: 'captura', action: 'accion' };
      node.type = map[target.value] || node.type;
      renderCurrentRoute();
      return;
    }
  });

  document.addEventListener('click', function (event) {
    if (ui.route !== 'chatbot') return;
    if (!ui.chatbot.typeMenuNodeId) return;
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest('.flow-type-wrap')) return;
    ui.chatbot.typeMenuNodeId = null;
    renderCurrentRoute();
  });

  initApp();
})();
