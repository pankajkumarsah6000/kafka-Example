const kafka = require("./kafka");

const producer = kafka.producer();

async function sendOrderEvent() {
  await producer.connect();
  console.log("✅ Producer connected!");

  await producer.send({
    topic: "orders",
    messages: [
      {
        key: "order-001",
        value: JSON.stringify({
          orderId: "ORD-001",
          item: "Laptop",
          price: 999,
          status: "placed",
        }),
      },
    ],
  });

  console.log("📤 Order event sent successfully!");

  await producer.disconnect();
}

sendOrderEvent().catch(console.error);