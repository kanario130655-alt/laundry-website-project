"use strict";

const searchInput = document.querySelector("#faq-search-input");
const headerSearchInput = document.querySelector(".header-search input");
const faqItems = [...document.querySelectorAll(".faq-item")];
const emptyMessage = document.querySelector("#faq-empty");

// Keep both search fields in sync with the query submitted from any page.
const searchTerm = new URLSearchParams(window.location.search).get("q") || "";
searchInput.value = searchTerm;
headerSearchInput.value = searchTerm;

function filterFaq(searchValue) {
  const normalizedSearch = searchValue.trim().toLocaleLowerCase();
  let visibleItems = 0;

  faqItems.forEach((item) => {
    const matches = item.textContent.toLocaleLowerCase().includes(normalizedSearch);
    item.hidden = !matches;
    visibleItems += Number(matches);
  });

  emptyMessage.hidden = visibleItems > 0;
}

// Typing in either search box immediately filters the FAQ list.
[searchInput, headerSearchInput].forEach((input) => {
  input.addEventListener("input", () => {
    const value = input.value;
    searchInput.value = value;
    headerSearchInput.value = value;
    filterFaq(value);
  });
});

filterFaq(searchTerm);
