// /api/chat.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages } = req.body;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 500,
        messages: messages,
        system: `Bạn là trợ lý thuyết trình cho bài Đổi Mới 1986–2018. Trả lời ngắn gọn, dễ hiểu, đúng trọng tâm.`
      })
    });

    const data = await response.json();

    return res.status(200).json({
      reply: data.content?.[0]?.text || 'Không có phản hồi'
    });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}