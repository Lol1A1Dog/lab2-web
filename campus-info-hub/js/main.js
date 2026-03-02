let allResources = [];

document.addEventListener('DOMContentLoaded', () => {
    fetch('data/resources.json')
        .then(response => {
            if (!response.ok) {
                throw new Error("Eroare la procesarea fisierului JSON");
            }
            return response.json();
        })
        .then(data => {
            allResources = data;
            renderResources(allResources);
        })
        .catch(error => {
            document.getElementById('resources-container').innerHTML = 
                `<p style="color:red;">Eroare: Nu s-au putut incarca datele. Asigura-te ca folosesti un server local. Detalii: ${error.message}</p>`;
        });
});

function renderResources(resourcesArray) {
    const container = document.getElementById('resources-container');
    container.innerHTML = '';

    if (resourcesArray.length === 0) {
        container.innerHTML = '<p>Nu s-au gasit resurse.</p>';
        return;
    }

    resourcesArray.forEach(resource => {
        const card = document.createElement('div');
        card.className = 'resource-card';

        const tagsHTML = resource.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        card.innerHTML = `
            <h3>${resource.name}</h3>
            <p><strong>Tip:</strong> ${resource.type}</p>
            <p><strong>Locatie:</strong> ${resource.location}</p>
            <p><strong>Program:</strong> ${resource.program}</p>
            <div><strong>Tag-uri:</strong> ${tagsHTML}</div>
        `;

        container.appendChild(card);
    });
}

function filterStudyPlaces() {
    const studyResources = allResources.filter(res => res.type === 'studiu');
    renderResources(studyResources);
}

function showAllResources() {
    renderResources(allResources);
}