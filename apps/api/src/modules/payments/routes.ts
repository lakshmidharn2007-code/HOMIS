import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { RazorpayPaymentProvider } from "@hospital/integrations";

import { writeAuditLog } from "../../core/audit.js";
import { env } from "../../core/env.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

const paymentProvider = new RazorpayPaymentProvider();

export async function paymentRoutes(app: FastifyInstance): Promise<void> {
  app.post("/payments/checkout/:orderId", { preHandler: [authenticateRequest, requireAccess("payments", "checkout")] }, async (request, reply) => {
    const { orderId } = request.params as { orderId: string };

    const medicationOrder = await prisma.medicationOrder.findUnique({
      where: {
        id: orderId
      }
    });

    if (!medicationOrder) {
      throw new ValidationError("Medication order not found");
    }

    const session = await paymentProvider.createCheckoutSession({
      orderId: medicationOrder.id,
      amount: Number(medicationOrder.totalAmount),
      currency: "INR",
      receipt: `receipt_${medicationOrder.id}`,
      customerId: medicationOrder.patientId
    });

    const payment = await prisma.paymentTransaction.create({
      data: {
        patientId: medicationOrder.patientId,
        medicationOrderId: medicationOrder.id,
        provider: "RAZORPAY",
        status: "CREATED",
        amount: medicationOrder.totalAmount,
        providerOrderId: session.providerOrderId,
        receiptNumber: session.metadata?.receipt,
        metadata: session.metadata
      }
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "PAYMENT_EVENT",
      entityName: "PaymentTransaction",
      entityId: payment.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: payment
    });

    sendOk(request, reply, { payment, session }, 201);
  });

  app.post("/payments/webhooks/razorpay", async (request, reply) => {
    const signature = request.headers["x-razorpay-signature"]?.toString() ?? "";
    const payload = JSON.stringify(request.body ?? {});

    if (!paymentProvider.verifyWebhookSignature(payload, signature)) {
      throw new ValidationError("Invalid webhook signature");
    }

    const body = request.body as {
      payload?: {
        payment?: {
          entity?: {
            order_id?: string;
            id?: string;
            status?: string;
          };
        };
      };
    };

    const providerOrderId = body.payload?.payment?.entity?.order_id;
    if (!providerOrderId) {
      throw new ValidationError("Missing provider order id");
    }

    const payment = await prisma.paymentTransaction.update({
      where: {
        providerOrderId
      },
      data: {
        status: body.payload?.payment?.entity?.status === "captured" ? "CAPTURED" : "FAILED",
        providerPaymentId: body.payload?.payment?.entity?.id,
        providerSignature: signature,
        metadata: {
          webhookSecretConfigured: Boolean(env.RAZORPAY_WEBHOOK_SECRET)
        }
      }
    });

    await prisma.medicationOrder.update({
      where: {
        id: payment.medicationOrderId
      },
      data: {
        status: payment.status === "CAPTURED" ? "PAID" : "READY_FOR_PAYMENT"
      }
    });

    await writeAuditLog({
      action: "PAYMENT_EVENT",
      entityName: "PaymentTransaction",
      entityId: payment.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: payment
    });

    sendOk(request, reply, { received: true });
  });
}

