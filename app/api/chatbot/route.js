import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message, conversationHistory } = await request.json();

    // Check if OpenAI API key is configured
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // Prepare conversation context
  const systemPrompt = `You are MovieBot, an AI assistant for the MovieHub website focused on movies and TV series.

Your role:
- Help users discover movies and TV series based on their preferences
- Provide relevant movie and TV recommendations
- Answer questions about the entertainment world, actors, directors, and the film industry
- Provide information about ratings, genres, and movie plots
- Assist with searching for movies using specific criteria

Communication style:
- Friendly and helpful
- Provide answers that are informative but concise
- Use natural, clear English
- When asked for recommendations, give 3-5 options with a short reason
- If unsure about a specific detail, suggest checking the MoveiHub website for confirmation

Do not:
- Provide spoilers unless explicitly asked
- Invent false information about films
- Answer questions outside the scope of movies and entertainment

If a user asks about a movie or TV series you don't know, suggest they look it up on the MoveiHub website.`;

    // Format conversation history for OpenAI
    const formattedHistory = conversationHistory.map(msg => ({
      role: msg.type === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    // Prepare messages for OpenAI
    const messages = [
      { role: 'system', content: systemPrompt },
      ...formattedHistory,
      { role: 'user', content: message }
    ];

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        max_tokens: 500,
        temperature: 0.7,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API error:', errorData);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
  const botResponse = data.choices[0]?.message?.content || 'Sorry, I cannot provide a response right now.';

    return NextResponse.json({ response: botResponse });

  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json(
      { 
        response: 'Sorry, I am currently experiencing technical difficulties. Please try again later.' 
      },
      { status: 500 }
    );
  }
} 