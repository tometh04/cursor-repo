import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  try {
    const { messages } = await req.json()
    
    // Step 1: Define tools
    const tools = [
      {
        type: "function" as const,
        function: {
          name: "getSalesSummary",
          description: "Get total sales summary for a date range",
          parameters: {
            type: "object",
            properties: {
              from: { type: "string", format: "date", description: "Start date (YYYY-MM-DD)" },
              to: { type: "string", format: "date", description: "End date (YYYY-MM-DD)" },
            },
            required: ["from", "to"],
          },
        },
      },
      {
        type: "function" as const,
        function: {
          name: "getPendingPayments",
          description: "Get list of pending payments",
          parameters: {
             type: "object",
             properties: {},
          }
        }
      }
    ]

    // Step 2: Call LLM to decide tool
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        { role: "system", content: "You are a helpful travel agency assistant. Use the available tools to answer questions about sales, payments, and operations." },
        ...messages
      ],
      tools: tools,
      tool_choice: "auto",
    })

    const toolCall = completion.choices[0].message.tool_calls?.[0]

    if (toolCall) {
      const fnName = toolCall.function.name
      const args = JSON.parse(toolCall.function.arguments)

      // Execute function (mocked logic for now)
      let result = {}
      if (fnName === 'getSalesSummary') {
        // In real app: Query Supabase
        // const { data } = await supabase.from('operations').select('sale_amount_total')...
        result = { total_sales: 45231.89, count: 15, period: args }
      } else if (fnName === 'getPendingPayments') {
        result = { count: 3, total_amount: 12345, overdue: true }
      }

      // Return result to LLM to format answer
      const finalCompletion = await openai.chat.completions.create({
         model: "gpt-4-turbo",
         messages: [
           ...messages,
           completion.choices[0].message,
           {
             role: "tool",
             tool_call_id: toolCall.id,
             content: JSON.stringify(result)
           }
         ]
      })

      return NextResponse.json({ 
        role: 'assistant',
        content: finalCompletion.choices[0].message.content 
      })
    }

    return NextResponse.json({ 
      role: 'assistant',
      content: completion.choices[0].message.content 
    })
  } catch (error: any) {
    console.error('AI Error:', error)
    return new NextResponse(error.message || 'Internal Server Error', { status: 500 })
  }
}
