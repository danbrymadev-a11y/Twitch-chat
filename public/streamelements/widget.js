let MAX_MESSAGES = 6;
let MESSAGE_DURATION = 12000;
let messageCount = 0;
let fieldData = {};

const heartSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

const sparkleSvg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z"/></svg>`;

const smallSparkleSvg = `<svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z"/></svg>`;

function getTagText(userType) {
  switch(userType) {
    case 'mod': return 'mod';
    case 'raid': return 'raid';
    case 'follower': return 'follow';
    case 'subscriber': return 'new sub';
    case 'bits': return 'bits';
    default: return '';
  }
}

function getColor(userType) {
  switch(userType) {
    case 'mod': return fieldData.colorMod || '#0891b2';
    case 'raid': return fieldData.colorRaid || '#14b8a6';
    case 'follower': return fieldData.colorFollower || '#bae6fd';
    case 'subscriber': return fieldData.colorSubscriber || '#3b82f6';
    case 'bits': return fieldData.colorBits || '#8b5cf6';
    default: return fieldData.colorRegular || '#7dd3fc';
  }
}

function getDarkColor(color) {
  // Oscurecer color para tags
  const hex = color.replace('#', '');
  const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 40);
  const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 40);
  const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 40);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Funcion para renderizar emotes de Twitch
function renderEmotes(text, emotes) {
  if (!text) return "";
  if (!emotes || emotes.length === 0) return text;

  let charArray = Array.from(text);

  let emoteList = [];
  emotes.forEach(emote => {
    emoteList.push({
      id: emote.id,
      start: emote.start,
      end: emote.end
    });
  });

  // Ordenar de atras hacia adelante
  emoteList.sort((a, b) => b.start - a.start);

  emoteList.forEach(emote => {
    const emoteHtml = `<img class="emote" src="https://static-cdn.jtvnw.net/emoticons/v2/${emote.id}/default/dark/3.0">`;
    const lengthToRemove = (emote.end - emote.start) + 1;
    charArray.splice(emote.start, lengthToRemove, emoteHtml);
  });

  return charArray.join('');
}

function addMessage(username, message, userType) {
  const container = document.getElementById('chat-container');
  const id = `msg-${messageCount++}`;
  const tagText = getTagText(userType);
  const color = getColor(userType);
  const darkColor = getDarkColor(color);
  const isLight = userType === 'follower';
  
  const messageHtml = `
    <div class="chat-message" id="${id}">
      <div class="message-wrapper">
        <div class="username-badge" style="background:${color};${isLight ? 'color:#0c4a6e;' : ''}">${username}</div>
        <div class="bg-shadow" style="background:${color};"></div>
        <div class="message-container">
          <div class="deco-curve" style="border-color:${color};"></div>
          <div class="deco-heart" style="color:${color};">${heartSvg}</div>
          <p class="message-text ${tagText ? 'has-tag' : ''}">${message}</p>
          ${tagText ? `<div class="user-tag" style="background:${darkColor};color:white;">${tagText}</div>` : ''}
          <div class="bottom-bar" style="background:${color};"></div>
          <div class="deco-sparkle" style="color:${color};">${smallSparkleSvg}</div>
        </div>
        <div class="external-sparkle" style="color:${color};">${sparkleSvg}</div>
        <div class="external-sparkle-small" style="color:${color};">${smallSparkleSvg}</div>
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
  
  // Chat normal
  if (listener === "message") {
    name = event.data.displayName || event.data.nick;
    let text = event.data.text;
    
    // Renderizar emotes si existen
    if (event.data.emotes && event.data.emotes.length > 0) {
      message = renderEmotes(text, event.data.emotes);
    } else {
      message = text;
    }
    
    // Detectar si es mod
    if (event.data.badges) {
      const badges = event.data.badges;
      if (badges.some(b => b.type === 'moderator')) {
        userType = 'mod';
      }
    }
    
    addMessage(name, message, userType);
  }
  // Nuevo seguidor
  else if (listener === "follower") {
    name = "NUEVO FOLLOW";
    message = `${event.name} ahora te sigue`;
    userType = 'follower';
    addMessage(name, message, userType);
  }
  // Nueva suscripcion
  else if (listener === "subscriber") {
    name = "NUEVA SUB";
    message = `${event.name} se ha suscrito`;
    userType = 'subscriber';
    addMessage(name, message, userType);
  }
  // Raid
  else if (listener === "raid") {
    name = "RAID";
    message = `${event.name} hace raid con ${event.viewers} viewers`;
    userType = 'raid';
    addMessage(name, message, userType);
  }
  // Bits/Cheers
  else if (listener === "cheer") {
    name = "BITS";
    message = `${event.name} ha donado ${event.amount} bits`;
    userType = 'bits';
    addMessage(name, message, userType);
  }
});

// Widget load event - cargar configuracion de fields
window.addEventListener('onWidgetLoad', function(obj) {
  fieldData = obj.detail.fieldData;
  
  if (fieldData.maxMessages) {
    MAX_MESSAGES = parseInt(fieldData.maxMessages);
  }
  if (fieldData.messageDuration) {
    MESSAGE_DURATION = parseInt(fieldData.messageDuration) * 1000;
  }
  if (fieldData.emoteSize) {
    document.documentElement.style.setProperty('--emote-size', fieldData.emoteSize + 'em');
  }
});
