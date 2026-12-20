
const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

// Match any selected value within a filter group
const matchesSelected = (selected, value) => {

  return (
    selected.length === 0 ||
    selected.some(
      (item) => normalize(item) === normalize(value)
    )
  );

};

export function filterCompanies(
  companies,
  {
    keyword = "",
    location = "",
    industry = [],
    city = [],
    size = [],
  } = {}
) {

  const searchKeyword = normalize(keyword);

  const searchLocation = normalize(location);

  const searchWords = searchKeyword
    .split(/\s+/)
    .filter(Boolean);

  return companies.filter((company) => {

    // Combine searchable company information
    const searchText = normalize(
      [
        company.name,
        company.industry,
        company.description,
      ].join(" ")
    );

    // Keyword matching
    const matchesKeyword = searchWords.every(
      (word) => searchText.includes(word)
    );

    // Headquarters search
    const matchesLocation = normalize(
      company.headquarters
    ).includes(searchLocation);

    // Industry filter
    const matchesIndustry = matchesSelected(
      industry,
      company.industry
    );

    // Location filter
    const matchesCity = matchesSelected(
      city,
      company.headquarters
    );

    // Employee size filter
    const matchesSize = matchesSelected(
      size,
      company.size
    );

    // All filter groups must match
    return (
      matchesKeyword &&
      matchesLocation &&
      matchesIndustry &&
      matchesCity &&
      matchesSize
    );

  });

}
