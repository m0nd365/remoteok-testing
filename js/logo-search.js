export function renderLogoSearch(data, container) {
    container.innerHTML = "";

    container.innerHTML += `<a href="#">👩‍💻 Join Remote OK</a>`;
    container.innerHTML += `<a href="#">👋 Log in</a>`;

    for (let i = 0; i < data.length; i++) {
        const group = data[i];

        container.innerHTML += `<div class="menu-section full-width"></div>`;

        let leftHtml = "";
        for (let j = 0; j < group.linksLeft.length; j++) {
            const link = group.linksLeft[j];
            
            let icon = link.emoji;
            if (link.icon) { 
                icon = `<img src="${link.icon}">`; 
            }

            let badge = "";
            if (link.badge) { 
                badge = `<span class="badge">${link.badge}</span>`; 
            }

            leftHtml += `<a href="#">${icon} ${link.text}${badge}</a>`;
        }

        let rightHtml = "";
        for (let k = 0; k < group.linksRight.length; k++) {
            const link = group.linksRight[k];
            
            let icon = link.emoji;
            if (link.icon) { 
                icon = `<img src="${link.icon}">`; 
            }

            let badge = "";
            if (link.badge) { 
                badge = `<span class="badge">${link.badge}</span>`; 
            }

            rightHtml += `<a href="#">${icon} ${link.text}${badge}</a>`;
        }
        
        container.innerHTML += `
            <div class="menu-column">
                <span class="section-title">${group.sectionTitle}</span>
                ${leftHtml}
            </div>
            <div class="menu-column">
                <span class="section-title">&nbsp;</span>
                ${rightHtml}
            </div>
        `;
    }
}