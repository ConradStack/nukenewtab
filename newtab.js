// Chromium blocks pages (including extension pages) from navigating to
// internal edge:// URLs through a plain link, so shortcut clicks are routed
// through the chrome.tabs API, which extensions may use for those URLs
// without any extra manifest permission.
document.addEventListener('DOMContentLoaded', function() {
  if (!(window.chrome && chrome.tabs)) {
    return; // Not running as an extension page; leave links as-is.
  }

  document.querySelectorAll('a.shortcut').forEach(function(link) {
    var url = link.getAttribute('href');

    link.addEventListener('click', function(event) {
      event.preventDefault();
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        // Ctrl/Cmd+click: background tab. Shift+click: foreground tab.
        chrome.tabs.create({ url: url, active: event.shiftKey });
      } else {
        chrome.tabs.update({ url: url });
      }
    });

    // Middle-click opens in a background tab.
    link.addEventListener('auxclick', function(event) {
      if (event.button === 1) {
        event.preventDefault();
        chrome.tabs.create({ url: url, active: false });
      }
    });
  });
});
