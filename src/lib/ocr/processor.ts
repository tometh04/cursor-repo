import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function processDocument(fileUrl: string) {
  // 1. Download file or pass URL to OpenAI Vision
  // 2. Extract JSON
  
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Extract user data from this document as JSON: { first_name, last_name, document_number, document_type, date_of_birth, expiration_date, nationality }" },
            {
              type: "image_url",
              image_url: {
                "url": fileUrl,
              },
            },
          ],
        },
      ],
      max_tokens: 500,
    })

    const content = response.choices[0].message.content
    // Parse JSON from content (might need cleanup if markdown code blocks are present)
    return content
  } catch (error) {
    console.error("OCR Error:", error)
    return null
  }
}
