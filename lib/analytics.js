const PURCHASE_STORAGE_KEY = 'adhd_mirror_purchase_tracked';

export function trackPurchase({ transactionId } = {}) {
  if (typeof window === 'undefined') return;

  const id = transactionId || 'unknown';

  try {
    if (localStorage.getItem(PURCHASE_STORAGE_KEY) === id) return;
  } catch (_) {}

  const payload = {
    currency: 'GBP',
    value: 3.99,
    transaction_id: id,
    items: [
      {
        item_id: 'adhd_mirror_full_report',
        item_name: 'ADHD Mirror Full Report',
        price: 3.99,
        quantity: 1,
      },
    ],
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'purchase', payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'purchase', ...payload });
  }

  try {
    localStorage.setItem(PURCHASE_STORAGE_KEY, id);
  } catch (_) {}
}
