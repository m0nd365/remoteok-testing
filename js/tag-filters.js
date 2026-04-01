// tags.js
export function renderTags(data, container) {
    container.innerHTML = "";
    let tagsHtml = "";

    for (let i = 0; i < data.length; i++) {
        const items = data[i];
        
        let emojiHtml = "";
        if (items.emoji) {
            emojiHtml = items.emoji;
        }

        let nameHtml = "";
        if (items.name) {
            nameHtml = items.name;
        }

        tagsHtml += `<span class="tag" data-tooltip="Suggested filter, tap to add">${emojiHtml} ${nameHtml}</span>`;
    }

    container.innerHTML = tagsHtml;
}