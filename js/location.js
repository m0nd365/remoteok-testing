export function renderLocation(data, container) {
    container.innerHTML = "";

    let locationHtml = "";

    if (data.regions) {
        locationHtml += `<div class="menu-item"><span style="font-size: 11px; font-weight: bold;">REGIONS</span></div>`;
        
        for (let i = 0; i < data.regions.length; i++) {
            const items = data.regions[i];
            
            let emoji = "";
            if (items.emoji) { 
                emoji = items.emoji; 
            }

            let name = "";
            if (items.name) { 
                name = items.name; 
            }

            let locAtt = "";
            if (items.location) { 
                locAtt = `data-location="${items.location}"`; 
            }

            locationHtml += `<div class="menu-item" ${locAtt}>${emoji} ${name}</div>`;
        }
    }

    if (data.countries) {
        locationHtml += `<div class="menu-item"><span style="font-size: 11px; font-weight: bold;">COUNTRIES</span></div>`;
        
        for (let j = 0; j < data.countries.length; j++) {
            const items = data.countries[j];
            
            let emoji = "";
            if (items.emoji) { 
                emoji = items.emoji; 
            }

            let name = "";
            if (items.name) { 
                name = items.name; 
            }

            let locAttr = "";
            if (items.location) { 
                locAttr = `data-location="${items.location}"`; 
            }

            locationHtml += `<div class="menu-item" ${locAttr}>${emoji} ${name}</div>`;
        }
    }

    container.innerHTML = locationHtml;
}