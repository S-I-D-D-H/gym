import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { derivedStats, calcStreak, getPhase } from '../utils/stats';

export function useAppStats() {
    const logs = useSelector((state) => state.logs.entries);

    return useMemo(() => {
        const stats = derivedStats(logs);
        const streak = calcStreak(logs);
        const phase = getPhase(logs);
        return { ...stats, streak, phase, totalDays: logs.length };
    }, [logs]);
}
