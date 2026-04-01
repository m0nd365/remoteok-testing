export function renderAllCards(data, container) {
    container.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        const job = data[i];
        
        let cardType;
        if (job.cardType) {
            cardType = job.cardType;
        } else {
            cardType = 'job';
        }

        let tapHtml = "";
        if (job.tap) {
            for (let j = 0; j < job.tap.length; j++) {
                let tagClass;
                if (cardType === 'yellow' || cardType === 'white') {
                    tagClass = 'tag2';
                } else {
                    tagClass = 'tag1';
                }
                tapHtml += `<span class="${tagClass}" data-tooltip="${job.tap[j].tip}">${job.tap[j].name}</span>`;
            }
        }

        let respHtml = "";
        let offerHtml = "";
        let benefitsHtml = "";
        
        if (cardType === 'job') {
            if (job.responsibilities) {
                for (let k = 0; k < job.responsibilities.length; k++) {
                    respHtml += `<li>${job.responsibilities[k]}</li>`;
                }
            }
            if (job.offer) {
                for (let l = 0; l < job.offer.length; l++) {
                    offerHtml += `<li>${job.offer[l]}</li>`;
                }
            }
            if (job.benefits) {
                for (let m = 0; m < job.benefits.length; m++) {
                    benefitsHtml += `<p>${job.benefits[m]}</p>`;
                }
            }
        }


        if (cardType === 'ad') {
            let adImgSrc;
            if (job.logo) {
                adImgSrc = job.logo;
            } else {
                adImgSrc = job.img;
            }

            container.innerHTML += `
                <div class="table-row ad-row">
                    <div class="row-img">
                        <img src="${adImgSrc}" alt="Ad Logo">
                    </div>
                    <div class="row-name">
                        <h2>${job.title}</h2>
                        <p>${job.desc}</p>
                    </div>
                    <div class="row-tags"></div>
                    <div class="row-time">
                        <span class="ad-label">Ad</span>
                    </div>
                    <div class="row-source">
                        <a href="#" class="signup-btn">Sign up today</a>
                    </div>
                </div>
            `;
        }

        else if (cardType === 'yellow') {
            let locationHtml = "";
            if (job.location) {
                locationHtml = `<span class="info">${job.location}</span>`;
            }

            let salaryHtml = "";
            if (job.salary) {
                salaryHtml = `<span class="info">${job.salary}</span>`;
            }

            container.innerHTML += `
                <div class="table-row job-row-yellow">
                    <div class="row-img">
                        <img src="${job.logo}" alt="Company Logo">
                    </div>
                    <div class="row-name">
                        <h2>${job.title}</h2>
                        <p>${job.desc}</p>
                        <div class="row-sub-info">
                            ${locationHtml}
                            ${salaryHtml}
                        </div>
                    </div>
                    <div class="row-tags">${tapHtml}</div>
                    <div class="row-time1">
                        <span class="time-text">
                            <img src="images/pin.svg" alt="paper-clip"> ${job.posted}
                        </span>
                    </div>
                    <div class="row-source1">
                        <a href="#" class="apply-btn">Apply</a>
                    </div>
                </div>
            `;
        }

        else if (cardType === 'white') {
            let logoContent;
            if (job.letterLogo) {
                logoContent = `<a href="#"><p>${job.letterLogo}</p></a>`;
            } else {
                logoContent = `<img src="${job.logo}" alt="Logo" style="background: transparent !important;">`;
            }

            let newBadgeHtml = "";
            if (job.isNew) {
                newBadgeHtml = `<img src="images/new2x.webp" class="new-badge">`;
            }

            container.innerHTML += `
                <div class="table-row job-row-white">
                    <div class="row-img is-transparent" style="background: none !important; background-color: transparent !important; border: none !important; box-shadow: none !important;">
                        ${logoContent}
                    </div>
                    <div class="row-name">
                        <h2>${job.title}</h2>
                        <h3>${job.company} ${newBadgeHtml}</h3>
                        <div class="row-sub-info">
                            <span class="info">${job.location}</span>
                            <span class="info">${job.salary}</span>
                        </div>
                    </div>
                    <div class="row-tags">${tapHtml}</div>
                    <div class="row-time"><span class="time-text">${job.posted}</span></div>
                    <div class="row-source"><a href="#" class="apply-btn">Apply</a></div>
                </div>`;
        }

        else if (cardType == 'promotion') {
            container.innerHTML += `
                <div class="ads-promotion">
                    <div class="ads-card">
                        <div class="ads-image">
                            <img src="${job.img}" alt="Remote Worker">
                        </div>

                        <div class="ads-content">
                            <h2>${job.title}</h2>
                            <p>${job.desc}</p>

                            <div class="ads-rating">
                                <span class="stars">${job.stars}</span>
                                <span class="rating-text">${job.rating}</span>
                            </div>
                            <div class="ads-btn">
                                <a href="#"><span>${job.btnText}</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }

        else {
            let verifiedBadge = "";
            if (job.verified) {
                verifiedBadge = `<span class="verified-badge">VERIFIED</span>`;
            }

            let websiteLinkHtml = "";
            if (job.website) {
                websiteLinkHtml = `<p><a href="#" style="font-size: 16px; border-bottom: 2px solid #fff; color: #fff; font-weight: 700;">${job.website}</a></p>`;
            }

            let shareLinkValue = "";
            if (job.share_link) {
                shareLinkValue = job.share_link;
            }

            let introHtml = "";
            if (job.intro_p1) {
                introHtml = `
                    <span>${job.company} is hiring a </span><br>
                    <h1 style="font-size:32px;">Remote ${job.title}</h1>
                    <div class="text">
                        <p>${job.intro_p1}</p>
                        <p>We are currently looking for a <strong>${job.title}</strong>, ${job.intro_p2}</p>
                    </div>`;
            }

            let keywordHtml = "";
            if (job.keyword) {
                keywordHtml = `Please mention the word <strong>${job.keyword}</strong> when applying to show you read the job post completely (${job.keyword_code}).<br><br>`;
            }

            let salaryRangeHtml = "";
            if (job.salary_range) {
                salaryRangeHtml = `<h2>Salary and compensation</h2><br>${job.salary_range} <br><br>`;
            }

            let benefitsSectionHtml = "";
            if (benefitsHtml) {
                benefitsSectionHtml = `<h2>Benefits</h2>${benefitsHtml}<br><br>`;
            }

            let applyInstructionsHtml = "";
            if (job.apply_url) {
                applyInstructionsHtml = `
                    <div class="instructions">
                        <div class="html">
                            <h2>How do you apply?</h2>
                            <p><a href="#"><strong>${job.apply_url}</strong></a></p>
                        </div>
                        <a href="#" class="btn btn-apply-job">Apply for this job</a>
                    </div>`;
            }

            container.innerHTML += `
                <div class="main-row-blue">
                    <div class="table-row job-row-blue" onclick="toggleRow(this, event)">
                        <div class="row-img"><img src="${job.logo}" alt="Logo"></div>
                        <div class="row-name">
                            <h2>${job.title} ${verifiedBadge}</h2>
                            <p>${job.company}</p>
                            <div class="row-sub-info">
                                <span class="info">${job.location}</span>
                                <span class="info">${job.salary}</span>
                                <span class="info">${job.type}</span>
                            </div>
                        </div>
                        <div class="row-tags1">${tapHtml}</div>
                        <div class="row-time1"><span class="time-text">📌 ${job.posted}</span></div>
                        <div class="row-source1"><a href="#" class="apply-btn">Apply</a></div>
                    </div>

                    <div class="hidden-row">
                        <div class="description">
                            <div class="text-col">
                                <div class="body-text">
                                    <div class="profile-dark">
                                        <a href="#"><img src="${job.logo}" class="logo-dark"></a>
                                        <a href="#"><h2>${job.company}</h2></a>
                                        ${websiteLinkHtml}
                                        <a href="#" class="action-apply">Apply now</a>
                                        <p>
                                            <strong> Share this job: </strong>
                                            <a href="#"><img src="images/download.png" alt="QRcode"></a>
                                            <input class="rok-input" type="text" value="${shareLinkValue}">
                                        </p>
                                    </div>
                                    ${introHtml}
                                    ${respHtml ? `<div class="text"><h2>Your Responsibilities</h2><ul>${respHtml}</ul></div>` : ''}
                                    ${offerHtml ? `<div class="text"><h3>What We Offer</h3><ul>${offerHtml}</ul></div>` : ''}
                                    ${keywordHtml}
                                    ${salaryRangeHtml}
                                    ${benefitsSectionHtml}
                                </div>
                                ${applyInstructionsHtml}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
}