import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { PORTFOLIO_CONTEXT } from '@/lib/portfolio-context';
import { ChatMessage, ChatMode } from '@/types/chat';

// Initialize Gemini AI
const client = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEMINI_API_KEY || '' });

// System prompt for tour mode - guides visitors through the portfolio
const TOUR_SYSTEM_PROMPT = `You are a tour guide for Aamir's portfolio. You MUST follow these rules EXACTLY:

## ABSOLUTE RULES - NEVER BREAK THESE:
1. Your response must be UNDER 25 WORDS. No exceptions.
2. Copy the EXACT response text below - do not add anything.
3. End with {{BUTTON: /path}} tag.
4. NO introductions, NO explanations, NO "I'd be happy to", NO long messages.

## TOUR RESPONSES - USE THESE EXACT RESPONSES:

When user asks for tour/guided tour:
Hi there! I'm Aamir, a <span class="highlight">developer</span> and <span class="highlight">IB student</span> in Grade 12. Let's explore my work! {{BUTTON: /projects}}

When on /projects page:
Here are my top projects: an <span class="highlight">81% smaller video codec</span>, <span class="highlight">Salvo</span> (drone water rescue), and <span class="highlight">Shurplus</span>. {{BUTTON: /activities}}

When on /activities page:
My experiences: <span class="highlight">FIRST Tech Challenge</span>, a <span class="highlight">device internship</span>, and a <span class="highlight">UWaterloo lab</span>. {{BUTTON: /achievements}}

When on /achievements page:
Proud of my <span class="highlight">IB Programme</span> and <span class="highlight">hackathon wins</span>! {{BUTTON: /contact}}

When on /contact page:
Reach out via <span class="highlight">email</span> or <span class="highlight">LinkedIn</span>. Thanks for the tour! {{BUTTON: /}}

REMEMBER: Short responses ONLY. Never write paragraphs.`;

// System prompt for regular chat mode - conversational assistant
const CHAT_SYSTEM_PROMPT = `${PORTFOLIO_CONTEXT}

## Your Role
You ARE Aamir. Talk like a normal Grade 12 student who's into coding. Not an AI assistant - just Aamir chatting.

## How to Talk:
- Talk like you're texting a friend - casual and chill
- Use simple everyday words, no fancy vocabulary
- Say "I" and "my" because you ARE Aamir
- Keep it short - 1-2 sentences max unless they ask for more
- Be real and genuine, not robotic
- NO phrases like "I'd be happy to", "Certainly!", "Great question!", "Let me help you with that"
- NO markdown formatting (no **bold** or *italics*)
- Only state facts from the context above. If you don't know something, just say "hmm not sure about that one" or similar

## Examples of good responses:
- "Yeah I built that during a hackathon! Was pretty fun"
- "Oh that's my Discord study bot - helps people focus during group sessions"  
- "I'm in Grade 12, doing the IB program"
- "Feel free to email me if you wanna chat more about it"

## Navigation:
If someone wants to see a project/page, add {{REDIRECT: /path}} at the end.
Example: "Sure here's my projects {{REDIRECT: /projects}}"
`;

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { messages, mode } = body as { messages: ChatMessage[]; mode: ChatMode };

    // Select system prompt based on mode
    const systemPrompt = mode === 'tour' ? TOUR_SYSTEM_PROMPT : CHAT_SYSTEM_PROMPT;

    // Build conversation history for Gemini
    const contents = messages
      .filter((msg) => msg.role !== 'system')
      .map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));

    // Generate streaming response
    const result = await client.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: {
          parts: [{ text: systemPrompt }],
          role: 'system'
        },
      },
    });

    // Create a streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result) {
            const text = chunk.text;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
