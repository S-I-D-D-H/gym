export function calcStreak(logs) {
    if (!logs.length) return 0;
    const dates = new Set(logs.map((l) => l.date));
    let streak = 0;
    let cur = new Date();
    for (let i = 0; i < 90; i++) {
        const d = cur.toISOString().split('T')[0];
        if (dates.has(d)) {
            streak++;
            cur.setDate(cur.getDate() - 1);
        } else if (i === 0) {
            cur.setDate(cur.getDate() - 1);
        } else {
            break;
        }
    }
    return streak;
}

export function getPhase(logs) {
    const d = logs.length;
    if (d <= 14) return { name: 'Foundation', weeks: 'Weeks 1–2 · Learn form & build base', icon: '🏗️' };
    if (d <= 28) return { name: 'Build', weeks: 'Weeks 3–4 · Add weight & volume', icon: '💪' };
    if (d <= 42) return { name: 'Intensity', weeks: 'Weeks 5–6 · Heavier & harder', icon: '🔥' };
    return { name: 'Define', weeks: 'Weeks 7–8 · Cut & reveal', icon: '⚡' };
}

export function formatDate(d) {
    return new Date(d + 'T12:00:00').toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export function todayString() {
    return new Date().toISOString().split('T')[0];
}

export function derivedStats(logs) {
    if (!logs.length) {
        return { bestPU: 0, bestPull: 0, bestCardio: 0, bestPlank: 0, latestWt: null, firstWt: null };
    }
    const bestPU = Math.max(...logs.map((l) => l.pushups || 0));
    const bestPull = Math.max(...logs.map((l) => l.pullups || 0));
    const bestCardio = Math.max(...logs.map((l) => l.cardio || 0));
    const bestPlank = Math.max(...logs.map((l) => l.plank || 0));
    const latestWt = logs.find((l) => l.weight)?.weight || null;
    const firstWt = [...logs].reverse().find((l) => l.weight)?.weight || null;
    return { bestPU, bestPull, bestCardio, bestPlank, latestWt, firstWt };
}
