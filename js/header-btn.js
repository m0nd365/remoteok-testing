export function rednerHeaderBtn(data, container) {
    container.innerHTML = "";

    let headerHtml = "";

    for (let i = 0; i < data.length; i++) {
        const items = data[i];

        let nameHtml = "";
        if (items.name) {
            nameHtml = items.name;
        }

        let classHtml = "";
        if (items.class) {
            classHtml = items.class;
        }

        let linkHtml = "";
        if (items.link) {
            linkHtml = items.link;
        }

        headerHtml += `<a href="${linkHtml}" class="${classHtml}">${nameHtml}</a>`;
    }
    container.innerHTML = headerHtml;
}