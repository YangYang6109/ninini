(() => {
  'use strict';

  const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);
  const isLocalHost = LOCAL_HOSTS.has(window.location.hostname);
  const httpsUrl = `https://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`;

  // 摄像头和屏幕共享需要安全上下文。公开访问时统一跳转到 HTTPS。
  if (window.location.protocol === 'http:' && !isLocalHost) {
    window.location.replace(httpsUrl);
    return;
  }

  function isTopLevelDocument() {
    try {
      return window.top === window.self;
    } catch {
      return false;
    }
  }

  function isDisplayCaptureAllowed() {
    const policy = document.permissionsPolicy || document.featurePolicy;
    if (!policy?.allowsFeature) return true;

    try {
      return policy.allowsFeature('display-capture');
    } catch {
      return true;
    }
  }

  function getContextIssue(mode) {
    if (!window.isSecureContext) {
      return mode === 'camera'
        ? '摄像头被浏览器阻止：当前页面不是安全访问环境。请确认地址栏以 https:// 开头，并在网站设置中启用强制安全访问。'
        : '屏幕共享被浏览器阻止：当前页面不是安全访问环境。请确认地址栏以 https:// 开头，并在网站设置中启用强制安全访问。';
    }

    if (mode === 'screen' && !isTopLevelDocument()) {
      return '屏幕共享被浏览器阻止：当前工具运行在内嵌页面中。请在桌面浏览器的新标签页中直接打开此页面。';
    }

    if (mode === 'screen' && !isDisplayCaptureAllowed()) {
      return '屏幕共享被页面权限策略阻止：当前页面未允许屏幕捕获。请移除代理或内容分发服务响应头中的屏幕捕获限制。';
    }

    return '';
  }

  function applyCapturePreflight() {
    const mode = document.body?.dataset.mode;
    if (mode !== 'screen' && mode !== 'camera') return;

    const startBtn = document.getElementById('startBtn');
    const statusText = document.getElementById('statusText');
    const issue = getContextIssue(mode);

    document.documentElement.dataset.secureContext = String(window.isSecureContext);
    document.documentElement.dataset.topLevelContext = String(isTopLevelDocument());
    document.documentElement.dataset.displayCaptureAllowed = String(isDisplayCaptureAllowed());

    if (!issue || !startBtn || !statusText) return;

    statusText.textContent = issue;
    statusText.dataset.type = 'error';
    startBtn.title = issue;

    startBtn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      statusText.textContent = issue;
      statusText.dataset.type = 'error';
    }, true);

    console.error('采集环境检查未通过', {
      issue,
      href: window.location.href,
      origin: window.location.origin,
      protocol: window.location.protocol,
      secureContext: window.isSecureContext,
      topLevelContext: isTopLevelDocument(),
      displayCaptureAllowed: isDisplayCaptureAllowed()
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyCapturePreflight, { once: true });
  } else {
    applyCapturePreflight();
  }
})();
