(function () {
  const routeToFile = {
    dashboard: 'index.html',
    conversations: 'conversations.html',
    crm: 'crm.html',
    workshops: 'workshops.html',
    workshopsEnrollments: 'workshops-enrollments.html',
    workshopsAttendance: 'workshops-attendance.html',
    finance: 'finance.html',
    insights: 'insights.html',
    chatbot: 'chatbot.html',
    settings: 'settings.html'
  };

  const fileToRoute = Object.fromEntries(
    Object.entries(routeToFile).map(([route, file]) => [file, route])
  );

  function inferRouteFromPath() {
    const path = window.location.pathname || '';
    const file = path.split('/').pop() || 'index.html';
    if (fileToRoute[file]) return fileToRoute[file];
    return 'dashboard';
  }

  function hrefForRoute(route) {
    return routeToFile[route] || 'index.html';
  }

  function updateLinks(activeRoute) {
    document.querySelectorAll('[data-route]').forEach((el) => {
      const target = el.getAttribute('data-route');
      if (!target) return;
      if (el.tagName === 'A') el.setAttribute('href', hrefForRoute(target));
      el.classList.toggle('active', target === activeRoute);
      el.setAttribute('aria-current', target === activeRoute ? 'page' : 'false');
    });
  }

  function init(options) {
    const onRoute = options && options.onRouteChange ? options.onRouteChange : function () {};
    let currentRoute = options && options.initialRoute ? options.initialRoute : inferRouteFromPath();

    function render(route) {
      currentRoute = routeToFile[route] ? route : 'dashboard';
      updateLinks(currentRoute);
      onRoute(currentRoute);
    }

    function navigate(route, replace) {
      const finalRoute = routeToFile[route] ? route : 'dashboard';
      const nextUrl = hrefForRoute(finalRoute);
      if (replace) {
        window.location.replace(nextUrl);
      } else {
        window.location.href = nextUrl;
      }
    }

    window.addEventListener('click', (event) => {
      const routeLink = event.target.closest('[data-route]');
      if (!routeLink) return;
      const route = routeLink.getAttribute('data-route');
      if (!route) return;
      event.preventDefault();
      navigate(route, false);
    });

    render(currentRoute);

    return {
      getCurrentRoute: () => currentRoute,
      navigate,
      hrefForRoute
    };
  }

  window.FlowKitRouter = {
    init,
    hrefForRoute,
    inferRouteFromPath
  };
})();
