console.log('agenda.js loaded');
async function loadEvents() {
    try {
        const response = await fetch('./data/events.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Could not load events:', error);
        return [];
    }
}
//////////////////////////////////////////////////////////////////////
const today = new Date().toLocaleDateString('en-CA'); // gives "YYYY-MM-DD"
console.log(`Today is: ${today}`);

async function renderEvents() {
    const events = await loadEvents();
    
    //Filter and sort events
    filteredEvents = events.filter(event => event.date >= today);
    filteredEvents.sort((a, b) => a.date.localeCompare(b.date));
    console.log(filteredEvents);
    
    const list = document.querySelector('#agenda-list');
    
    eventKey = {
        card: 'article',
        title: 'h2',
        date: 'p',
        time: 'p',
        location: 'p',
        description: 'p',
        month: 'span',
        day: 'span',
    }
    
    for (const event of filteredEvents) {
        const elements = {}
        
        // Builds each element in eventKey
        for (const [key, tag] of Object.entries(eventKey)) {
            elements[key] = document.createElement(tag);
        }
        
        
        // Populates each element with info from the json.
        elements.card.classList.add('card');
        elements.title.textContent = event.title || 'TBA';
        elements.date.textContent = event.date ? formatDate(event.date) : 'TBA';
        elements.month.textContent = event.date || 'TBA';
        elements.day.textContent = event.date || 'TBA';
        elements.time.textContent = event.time || 'TBA';
        elements.location.textContent = event.location || 'TBA';
        elements.description.textContent = event.description || 'TBA';
        
        elements.card.append(
            elements.title,
            elements.month,
            elements.day,
            elements.date,
            elements.time,
            elements.location,
            elements.description
        );
        list.append(elements.card);
    }
}
//////////////////////////////////////////////////////////////////////
function formatDate(isoDate) {
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
        weekday: 'long', month: 'short', day: 'numeric', year: 'numeric'
    });
}
loadEvents().then(events => console.log(events));
renderEvents();