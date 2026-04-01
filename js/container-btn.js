export function renderConBtn(data, container) {
    container.innerHTML = "";

    let conHtml = "";

    // FIX: data.length (not lenght)
    for (let i = 0; i < data.length; i++) {
        const conBtn = data[i];

        let nameHtml = "";
        if (conBtn.name) {
            nameHtml = conBtn.name;
        }

        let classHtml = "";
        if (conBtn.class) {
            classHtml = conBtn.class;
        }

        let linkHtml = ""; 
        if (conBtn.link) {
            linkHtml = conBtn.link;
        }

        conHtml += `
            <div class="post-jobs-buttons">
                <a href="${linkHtml}" class="${classHtml}">${nameHtml}</a>
            </div>
        `;
    }

    container.innerHTML = conHtml;

    const hideBtn = container.querySelector('.post-jobs1');
    const promoContainer = document.querySelector('.container');

    if (hideBtn && promoContainer) {
        hideBtn.addEventListener('click', (event) => {
            event.preventDefault(); 
            promoContainer.style.display = 'none';
        });
    }
}