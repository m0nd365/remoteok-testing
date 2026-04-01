export function renderSearchBar(data, container) {
    container.innerHTML = "";

    let itemsHtml = "";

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

        itemsHtml += `<div class="menu-item">${emojiHtml} ${nameHtml}</div>`;
    }

    container.innerHTML = itemsHtml;
}