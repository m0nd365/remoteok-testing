// JavaScript render from HTML
import { renderAllCards } from "./jobs-card.js";
import { renderLogoSearch } from "./logo-search.js";
import { renderSearchBar } from "./search-bar.js";
import { renderLocation } from "./location.js";
import { renderSalary } from "./salary.js";
import { renderBenefits } from "./benefits.js";
import { renderSortBy } from "./sort-by.js";
import { renderTags } from "./tag-filters.js";
import { rednerHeaderBtn } from "./header-btn.js";
import { renderConBtn } from "./container-btn.js";

const ad_container = document.querySelector('.jobs-card');
const logoSearch = document.querySelector('.logo-dropdown-bar');
const searchBar = document.querySelector('.dropdown-menu');
const locationContent = document.querySelector('.dropdown-menu-location');
const salaryBreakdown = document.querySelector('.salary-breakdown');
const benefitsBar = document.querySelector('.dropdown-menu-benefits');
const sort_By = document.querySelector('.sort-dropdown-menu');
const tagFilters = document.querySelector('.tag-filters');
const headerBtn = document.querySelector('.top-right-bar');
const containerBtn = document.querySelector('.post-jobs-buttons');

 
async function fetchandbuild(url, container, renderFunction) {
    const res = await fetch(url);
    const data = await res.json();
    renderFunction(data, container);
}

fetchandbuild('data/jobs-card.json', ad_container, renderAllCards);
fetchandbuild('data/search-bar.json', searchBar, renderSearchBar);
fetchandbuild('data/logo-search.json', logoSearch, renderLogoSearch);
fetchandbuild('data/location.json', locationContent, renderLocation);
fetchandbuild('data/salary.json', salaryBreakdown, renderSalary);
fetchandbuild('data/benefits.json', benefitsBar, renderBenefits);
fetchandbuild('data/sort-by.json', sort_By, renderSortBy);
fetchandbuild('data/tag-filters.json', tagFilters, renderTags);
fetchandbuild('data/header-btn.json', headerBtn, rednerHeaderBtn);
fetchandbuild('data/container-btn.json', containerBtn, renderConBtn);

