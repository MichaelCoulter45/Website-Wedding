async function loadEvents() {
    try {
        const response = await fetch('../data/events.json');
        if (!response.ok) throw new Error('HTTP ${response.status}');
        return await response.json();
    } catch (error) {
        console.error('Could not load events:', error);
        return []
    }
}
