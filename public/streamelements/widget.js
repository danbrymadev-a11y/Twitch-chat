const MAX_MESSAGES = 6;
const MESSAGE_DURATION = 12000;
let messageCount = 0;

const heartSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

const sparkleSvg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z"/></svg>`;

const smallSparkleSvg = `<svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z"/></svg>`;

function getTagText(userType) {
  switch(userType) {
    case 'mod': return 'mod';
    case 'vip': return 'vip';
    case 'subscriber': return 'sub';
    case 'follower': return 'follow';
    case 'new-sub': return 'new sub';
    default: return '';
  }
}

function addMessage(username, message, userType) {
  const container = document.getElementById('chat-container');
  const id = `msg-${messageCount++}`;
  const tagText = getTagText(userType);
  
  const messageHtml = `
    <div class="chat-message type-${userType}" id="${id}">
      <div class="message-wrapper">
        <div class="username-badge">${username}</div>
        <div class="bg-shadow"></div>
        <div class="message-container">
          <div class="deco-curve"></div>
          <div class="deco-heart">${heartSvg}</div>
          <p class="message-text ${tagText ? 'has-tag' : ''}">${message}</p>
          ${tagText ? `<div class="user-tag">${tagText}</div>` : ''}
          <div class="bottom-bar"></div>
          <div class="deco-sparkle">${smallSparkleSvg}</div>
        </div>
        <div class="external-sparkle">${sparkleSvg}</div>
        <div class="external-sparkle-small">${smallSparkleSvg}</div>
      </div>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', messageHtml);
  
  // Remove old messages
  const messages = container.querySelectorAll('.chat-message');
  if (messages.length > MAX_MESSAGES) {
    const oldMessage = messages[0];
    oldMessage.classList.add('removing');
    setTimeout(() => oldMessage.remove(), 400);
  }
  
  // Auto remove after duration
  setTimeout(() => {
    const msg = document.getElementById(id);
    if (msg) {
      msg.classList.add('removing');
      setTimeout(() => msg.remove(), 400);
    }
  }, MESSAGE_DURATION);
}

// StreamElements event listener
window.addEventListener('onEventReceived', function(obj) {
  if (!obj.detail.event) return;
  
  const listener = obj.detail.listener.split("-")[0];
  const event = obj.detail.event;
  
  let name = '';
  let message = '';
  let userType = 'regular';
  
  if (listener === "message") {
    name = event.data.displayName || event.data.nick;
    message = event.data.text;
    
    if (event.data.badges) {
      const badges = event.data.badges;
      if (badges.some(b => b.type === 'moderator')) {
        userType = 'mod';
      } else if (badges.some(b => b.type === 'vip')) {
        userType = 'vip';
      } else if (badges.some(b => b.type === 'subscriber')) {
        userType = 'subscriber';
      }
    }
    
    addMessage(name, message, userType);
  }
  else if (listener === "follower") {
    name = "NUEVO FOLLOW";
    message = `${event.name} ahora te sigue`;
    userType = 'follower';
    addMessage(name, message, userType);
  }
  else if (listener === "subscriber") {
    name = "NUEVA SUB";
    message = `${event.name} se ha suscrito`;
    userType = 'new-sub';
    addMessage(name, message, userType);
  }
});

// Widget load event
window.addEventListener('onWidgetLoad', function(obj) {
  // Widget loaded and ready
});
