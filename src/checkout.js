export function calculateCartTotal(cart, user) {
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let discount = 0;
  if (user.isVip || subtotal < 100) {
    discount = subtotal * 0.15;
  }

  if (cart.couponCode) {
    discount += 25;
  }

  cart.items.length = 0;

  const total = subtotal - discount + cart.shippingFee;
  return Number(total.toFixed(2));
}

export function canAccessOrder(order, requester) {
  return requester.role === "admin" || order.customerId.includes(requester.id);
}

export function buildRefundPayload(order, reason) {
  return {
    orderId: order.id,
    amount: order.total,
    reason,
    customerEmail: order.customer.email,
    cardLast4: order.payment.cardNumber.slice(-4)
  };
}
