export const generateICS = (revisionPlan, planStartDate) => {
    let icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//AI Exam Prep Coach//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH'
    ];

    let currentDate = new Date(planStartDate);

    revisionPlan.forEach((topic, index) => {
        const startDate = new Date(currentDate);
        const endDate = new Date(currentDate);
        endDate.setDate(endDate.getDate() + topic.duration_days);

        const formatDate = (date) => {
            return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        };

        icsContent.push('BEGIN:VEVENT');
        icsContent.push(`UID:${Date.now()}-${index}@aiexamprep coach`);
        icsContent.push(`DTSTAMP:${formatDate(new Date())}`);
        icsContent.push(`DTSTART;VALUE=DATE:${startDate.toISOString().split('T')[0].replace(/-/g, '')}`);
        icsContent.push(`DTEND;VALUE=DATE:${endDate.toISOString().split('T')[0].replace(/-/g, '')}`);
        icsContent.push(`SUMMARY:Study: ${topic.title}`);
        icsContent.push(`DESCRIPTION:${topic.description.replace(/\n/g, '\\n')}\\n\\nDeliverables: ${topic.deliverables.join(', ')}`);
        icsContent.push('END:VEVENT');

        currentDate.setDate(currentDate.getDate() + topic.duration_days);
    });

    icsContent.push('END:VCALENDAR');
    return icsContent.join('\r\n');
};

export const downloadICS = (content, filename = 'study-plan.ics') => {
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
