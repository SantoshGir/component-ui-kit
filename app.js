import { createButton, createCard, createModal, createToast } from './components.js';

function mountDemo() {
  const buttonDemo = document.querySelector('#button-demo');
  const cardDemo = document.querySelector('#card-demo');
  const modalDemo = document.querySelector('#modal-demo');
  const toastDemo = document.querySelector('#toast-demo');

  const showToast = (message, type = 'info') => {
    createToast({ message, type });
  };

  const primaryButton = createButton({
    text: 'Primary action',
    variant: 'primary',
    onClick: () => showToast('Primary button clicked.', 'success'),
  });

  const secondaryButton = createButton({
    text: 'Secondary button',
    variant: 'secondary',
    onClick: () => showToast('Secondary button clicked.', 'info'),
  });

  const dangerButton = createButton({
    text: 'Danger action',
    variant: 'danger',
    onClick: () => showToast('Danger button clicked.', 'error'),
  });

  const ghostButton = createButton({
    text: 'Ghost button',
    variant: 'ghost',
    onClick: () => showToast('Ghost button clicked.', 'info'),
  });

  buttonDemo.append(primaryButton, secondaryButton, dangerButton, ghostButton);

  cardDemo.append(
    createCard({
      title: 'Flexible card',
      description: 'This card accepts a title, copy, and action buttons as props.',
      image: { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80', alt: 'Developer workspace' },
      actions: [
        createButton({ text: 'Preview', variant: 'secondary' }),
        createButton({ text: 'Open', variant: 'primary' }),
      ],
    }),
    createCard({
      title: 'Composable card',
      description: 'Cards can be reused with different content blocks and button variants.',
      actions: [
        createButton({ text: 'Learn more', variant: 'ghost' }),
        createButton({ text: 'Share', variant: 'danger' }),
      ],
    })
  );

  const firstModal = createModal({
    title: 'Welcome to the kit',
    content: 'This modal opens and closes with the component API. It also lets you trigger follow-up actions when the dialog is confirmed or cancelled.',
    confirmText: 'Continue',
    cancelText: 'Dismiss',
    onConfirm: () => showToast('Modal confirmed.', 'success'),
    onCancel: () => showToast('Modal dismissed.', 'info'),
  });

  const secondModal = createModal({
    title: 'Delete item',
    content: 'This destructive modal uses a different visual treatment and action set.',
    confirmText: 'Delete',
    cancelText: 'Keep',
    onConfirm: () => showToast('Item deleted.', 'error'),
    onCancel: () => showToast('Deletion cancelled.', 'info'),
  });

  modalDemo.append(
    createButton({
      text: 'Open welcome modal',
      variant: 'primary',
      onClick: () => firstModal.open(),
    }),
    createButton({
      text: 'Open delete modal',
      variant: 'danger',
      onClick: () => secondModal.open(),
    })
  );

  toastDemo.append(
    createButton({
      text: 'Show success toast',
      variant: 'primary',
      onClick: () => showToast('Success toast fired.', 'success'),
    }),
    createButton({
      text: 'Show error toast',
      variant: 'danger',
      onClick: () => showToast('Error toast fired.', 'error'),
    }),
    createButton({
      text: 'Stack toasts',
      variant: 'secondary',
      onClick: () => {
        showToast('Stacked toast one', 'info');
        window.setTimeout(() => showToast('Stacked toast two', 'success'), 200);
        window.setTimeout(() => showToast('Stacked toast three', 'error'), 400);
      },
    })
  );
}

document.addEventListener('DOMContentLoaded', mountDemo);
