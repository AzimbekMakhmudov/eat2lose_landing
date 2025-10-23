import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // TODO: Integrate with your email service provider
    // Examples:

    // 1. Mailchimp
    // const response = await fetch(
    //   `https://${process.env.MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`,
    //   {
    //     method: 'POST',
    //     headers: {
    //       Authorization: `Bearer ${process.env.MAILCHIMP_API_KEY}`,
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //       email_address: email,
    //       status: 'subscribed',
    //     }),
    //   }
    // );

    // 2. SendGrid
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({
    //   to: process.env.ADMIN_EMAIL,
    //   from: process.env.SENDER_EMAIL,
    //   subject: 'New Waitlist Signup',
    //   text: `New signup: ${email}`,
    // });

    // 3. ConvertKit
    // const response = await fetch(
    //   `https://api.convertkit.com/v3/forms/${process.env.CONVERTKIT_FORM_ID}/subscribe`,
    //   {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       api_key: process.env.CONVERTKIT_API_KEY,
    //       email: email,
    //     }),
    //   }
    // );

    // 4. Simple Database Storage (Example with Supabase)
    // const { createClient } = require('@supabase/supabase-js');
    // const supabase = createClient(
    //   process.env.SUPABASE_URL,
    //   process.env.SUPABASE_KEY
    // );
    // await supabase.from('waitlist').insert([{ email, created_at: new Date() }]);

    // For now, just log it (remove in production)
    console.log("New waitlist signup:", email);

    // Simulate success
    return NextResponse.json(
      { success: true, message: "Successfully subscribed!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again later." },
      { status: 500 }
    );
  }
}

// Optional: Add rate limiting
// You can use packages like 'rate-limiter-flexible' or implement a simple Redis-based limiter


