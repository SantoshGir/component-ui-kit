export function createButton({
  text,
  variant = 'primary',
  onClick,
  className = '',
  disabled = false,
  type = 'button',
} = {}) {
  const button = document.createElement('button');
  button.type = type;
  button.className = ['btn', `btn-${variant}`, className].filter(Boolean).join(' ');
  button.textContent = text;

  if (onClick) {
    button.addEventListener('click', onClick);
  }

  if (disabled) {
    button.disabled = true;
  }

  return button;
}

export function createCard({ title, description, image, actions = [], className = '' } = {}) {
  const card = document.createElement('article');
  card.className = ['card', className].filter(Boolean).join(' ');

  if (image) {
    const imageElement = document.createElement('img');
    imageElement.src = image.src;
    imageElement.alt = image.alt || title || 'Card preview';
    imageElement.className = 'card__image';
    card.appendChild(imageElement);
  }

  const content = document.createElement('div');
  content.className = 'card__content';

  if (title) {
    const heading = document.createElement('h3');
    heading.textContent = title;
    content.appendChild(heading);
  }

  if (description) {
    const copy = document.createElement('p');
    copy.textContent = description;
    content.appendChild(copy);
  }

  card.appendChild(content);

  const actionList = Array.isArray(actions) ? actions : [actions];
  if (actionList.length) {
    const actionsContainer = document.createElement('div');
    actionsContainer.className = 'card__actions';

    actionList.forEach((action) => {
      const node = action instanceof HTMLElement ? action : createButton(action);
      actionsContainer.appendChild(node);
    });

    card.appendChild(actionsContainer);
  }

  return card;
}

export function createModal({
  title = 'Modal',
  content,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  size = 'medium',
} = {}) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  const dialog = document.createElement('div');
  dialog.className = ['modal', `modal--${size}`].filter(Boolean).join(' ');

  const header = document.createElement('div');
  header.className = 'modal__header';
  const titleElement = document.createElement('h3');
  titleElement.textContent = title;
  header.appendChild(titleElement);

  const body = document.createElement('div');
  body.className = 'modal__body';

  if (typeof content === 'string') {
    body.innerHTML = `<p>${content}</p>`;
  } else if (content instanceof Node) {
    body.appendChild(content);
  } else {
    body.innerHTML = '<p>Content unavailable.</p>';
  }

  const footer = document.createElement('div');
  footer.className = 'modal__footer';

  const closeModal = () => {
    overlay.classList.remove('is-open');
    window.setTimeout(() => overlay.remove(), 180);
    document.removeEventListener('keydown', handleEscape);
  };

  const handleEscape = (event) => {
    if (event.key === 'Escape') {
      closeModal();
      if (onCancel) {
        onCancel();
      }
    }
  };

  const cancelButton = createButton({
    text: cancelText,
    variant: 'secondary',
    onClick: () => {
      closeModal();
      if (onCancel) {
        onCancel();
      }
    },
  });

  const confirmButton = createButton({
    text: confirmText,
    variant: 'primary',
    onClick: () => {
      closeModal();
      if (onConfirm) {
        onConfirm();
      }
    },
  });

  footer.append(cancelButton, confirmButton);
  dialog.append(header, body, footer);
  overlay.appendChild(dialog);

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      closeModal();
      if (onCancel) {
        onCancel();
      }
    }
  });

  const open = () => {
    document.body.appendChild(overlay);
    window.requestAnimationFrame(() => overlay.classList.add('is-open'));
    document.addEventListener('keydown', handleEscape);
  };

  const close = () => {
    closeModal();
  };

  return { element: overlay, open, close };
}

export function createToast({ message, type = 'info', duration = 3000 } = {}) {
  let container = document.querySelector('.toast-stack');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-stack';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = ['toast', `toast--${type}`].filter(Boolean).join(' ');

  const content = document.createElement('div');
  content.className = 'toast__content';
  content.textContent = message;

  const dismissButton = createButton({
    text: '×',
    variant: 'ghost',
    className: 'toast__close',
    onClick: dismiss,
  });

  toast.append(content, dismissButton);
  container.appendChild(toast);

  function dismiss() {
    if (toast.classList.contains('is-leaving')) {
      return;
    }

    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 180);
  }

  if (duration > 0) {
    window.setTimeout(dismiss, duration);
  }

  return { element: toast, dismiss };
}
