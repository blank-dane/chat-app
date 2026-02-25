export default function getChartDataTemplate() {
    const currentHour = new Date().getHours();
    const rangeToday = Array.from({ length: currentHour }, (_, i) => `${currentHour - (i + 1)}`.padStart(2, "0"));
	const rangeYesterday = Array.from({ length: 23 - currentHour}, (_, i) => `${23 - i}`.padStart(2, "0"));
    const hoursSorted = [...rangeToday, `${currentHour}`.padStart(2, "0"), ...rangeYesterday];
    let dataTemplate = {};

    hoursSorted.forEach((h) => dataTemplate[h] = { sent: 0, received: 0 });

    return { dataTemplate, hoursSorted };
};