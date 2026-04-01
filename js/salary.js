export function renderSalary(data, container) {
    container.innerHTML = "";

    const html = `
        <div style="padding: 15px; min-width: 200px;">
            <div style="font-weight: 700; float: left; margin-bottom: 8px;">
                ${data.label}
            </div>
            
            <div class="salary-value" style="float: right; margin-bottom: 8px;">
                $${data.value}${data.unit}
            </div>
            
            <input type="range" 
                   min="${data.min}" 
                   max="${data.max}" 
                   value="${data.value}" 
                   step="${data.step}"
                   style="width: 100%; cursor: cell; clear: both; display: block;">
        </div>
    `;

    container.innerHTML = html;

    container.oninput = function(event) {
        let slider = event.target;
        let display = container.querySelector('.salary-value');
        display.innerText = "$" + slider.value + "k/year";
    };
}