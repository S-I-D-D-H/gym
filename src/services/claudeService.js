import { getApiKey } from '../utils/storage';

const API_URL = import.meta.env.VITE_ANTHROPIC_API_URL;
const MODEL = import.meta.env.VITE_ANTHROPIC_MODEL;

export function buildSystemPrompt(logs) {
    const best = {
        pushups: logs.length ? Math.max(...logs.map((l) => l.pushups || 0)) : 0,
        pullups: logs.length ? Math.max(...logs.map((l) => l.pullups || 0)) : 0,
        cardio: logs.length ? Math.max(...logs.map((l) => l.cardio || 0)) : 0,
    };

    const phase = logs.length <= 14 ? 'Foundation (Weeks 1–2)'
        : logs.length <= 28 ? 'Build (Weeks 3–4)'
            : logs.length <= 42 ? 'Intensity (Weeks 5–6)'
                : 'Define (Weeks 7–8)';

    const recentSummary = logs.slice(0, 7).map((l) =>
        `${l.date}: muscles=${l.muscles.join('/')}, pushups=${l.pushups}, pullups=${l.pullups}, ` +
        `cardio=${l.cardio}min, energy=${l.energy}/10, sleep=${l.sleep}h, water=${l.water}L, ` +
        `diet="${(l.diet || '').slice(0, 80)}", cheat=${l.cheat}, notes="${(l.notes || '').slice(0, 60)}"`
    ).join('\n');

    return `You are an elite fitness coach, personal trainer, and nutrition expert. Your athlete is:
- Gujarati male from India, beginner level
- Started in March with: 5 push-ups max, 0 pull-ups, poor cardio, poor diet discipline
- Goal: shredded athletic body with visible six-pack abs by May
- Diet: vegetarian/eggs preferred, Gujarati household foods (dal, roti, paneer, curd, eggs, chana, moong, peanuts)
- Current phase: ${phase}
- Days logged: ${logs.length} | Best push-ups: ${best.pushups} | Best pull-ups: ${best.pullups} | Best cardio: ${best.cardio}min

Recent training logs:
${recentSummary || 'No logs yet.'}

Be direct, motivating, and strict like a real coach. Use **bold** for emphasis. Give specific, actionable advice. Reference their actual data when possible. Suggest Gujarati foods by name. Keep responses focused and practical.`;
}

export async function callClaude(userMsg, systemPrompt) {
    const key = getApiKey();
    if (!key) throw new Error('No API key configured');

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': key,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
            model: MODEL,
            max_tokens: 1000,
            system: systemPrompt,
            messages: [{ role: 'user', content: userMsg }],
        }),
    });

    if (!res.ok) {
        const e = await res.json();
        throw new Error(e.error?.message || `API error ${res.status}`);
    }
    const data = await res.json();
    return data.content?.[0]?.text || 'No response received.';
}
