export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false });
  }

  const { token } = req.body;

  const SECRET = process.env.CLOUDFLARE_SECRET_KEY;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: `secret=${SECRET}&response=${token}`
    }
  );

  const data = await response.json();

  if (data.success) {
    return res.status(200).json({ success: true });
  } else {
    return res.status(200).json({ success: false });
  }
}