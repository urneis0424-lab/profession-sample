import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use("/api/*", cors());

app.get("/api/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/api/contact", async (c) => {
  const body = await c.req.json<{
    name: string;
    company?: string;
    email: string;
    tel?: string;
    type?: string;
    message: string;
  }>();

  if (!body.name || !body.email || !body.message) {
    return c.json({ error: "必須項目が入力されていません" }, 400);
  }

  // In production: send email via SendGrid / Resend / Mailchannels
  console.log("Contact form submission:", body);

  return c.json({ success: true });
});

export default app;
