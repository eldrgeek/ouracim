// Service Worker for handling notification actions
self.addEventListener('notificationclick', function(event) {
  console.log('Notification clicked:', event);
  
  event.notification.close();
  
  if (event.action === 'practice') {
    // Send message to main app to start practice
    event.waitUntil(
      clients.matchAll().then(function(clientList) {
        if (clientList.length > 0) {
          return clientList[0].postMessage({
            action: 'practice'
          });
        }
        // If no clients are open, open the app
        return clients.openWindow('/');
      })
    );
  } else if (event.action === 'dismiss') {
    // Just close the notification (already done above)
    console.log('Notification dismissed');
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.matchAll().then(function(clientList) {
        if (clientList.length > 0) {
          return clientList[0].focus();
        }
        return clients.openWindow('/');
      })
    );
  }
});

// Handle push notifications if needed in the future
self.addEventListener('push', function(event) {
  console.log('Push received:', event);
  
  const options = {
    body: 'Light and joy and peace abide in me. Time for your practice!',
    icon: '/vite.svg',
    badge: '/vite.svg',
    vibrate: [200, 100, 200, 100, 300],
    actions: [
      {
        action: 'practice',
        title: 'Start Practice',
        icon: '/vite.svg'
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: '/vite.svg'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('ACIM Lesson 93 Reminder', options)
  );
});