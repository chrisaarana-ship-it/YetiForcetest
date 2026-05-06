import assert from "node:assert/strict";
import test from "node:test";
import {
  buildRefundPayload,
  calculateCartTotal,
  canAccessOrder
} from "../src/checkout.js";

test("calculates totals for a VIP customer with a coupon", () => {
  const cart = {
    items: [
      { price: 60, quantity: 2 },
      { price: 30, quantity: 1 }
    ],
    couponCode: "SPRING25",
    shippingFee: 8
  };

  assert.equal(calculateCartTotal(cart, { isVip: true }), 110.5);
});

test("allows admins to access any order", () => {
  assert.equal(
    canAccessOrder({ customerId: "customer-123" }, { id: "support-999", role: "admin" }),
    true
  );
});

test("builds a refund payload for the payment processor", () => {
  const payload = buildRefundPayload(
    {
      id: "order-123",
      total: 49.99,
      customer: { email: "buyer@example.com" },
      payment: { cardNumber: "4111111111111111" }
    },
    "requested by customer"
  );

  assert.deepEqual(payload, {
    orderId: "order-123",
    amount: 49.99,
    reason: "requested by customer",
    customerEmail: "buyer@example.com",
    cardLast4: "1111"
  });
}
);
