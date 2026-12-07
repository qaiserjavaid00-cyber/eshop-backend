
import mongoose from "mongoose";

const stripeWebhookEventSchema = new mongoose.Schema(
    {
        eventId: {
            type: String,
            required: true,
            unique: true,
        },

        eventType: {
            type: String,
            required: true,
        },

        processedAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

const StripeWebhookEvent = mongoose.model(
    "StripeWebhookEvent",
    stripeWebhookEventSchema
);

export default StripeWebhookEvent;
