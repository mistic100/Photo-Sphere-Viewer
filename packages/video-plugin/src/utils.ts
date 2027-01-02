/**
 * Formats a duration in seconds as "minutes:seconds", rounded to the nearest second
 */
export function formatTime(time: number) {
    // round before splitting, otherwise 59.7 gives 0 minute and 60 seconds
    const total = Math.round(time);
    const seconds = total % 60;
    const minutes = (total - seconds) / 60;
    return `${minutes}:${('0' + seconds).slice(-2)}`;
}
