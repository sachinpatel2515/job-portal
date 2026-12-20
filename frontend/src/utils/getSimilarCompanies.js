
import { companies } from "../data/companies.js";

import {
    getCompanyProfile,
} from "./getCompanyProfile.js";

function normalize(value) {
    return String(value ?? "")
        .trim()
        .toLowerCase();
}

function isMatchingValue(first, second) {
    const value = normalize(first);

    return value !== "" && value === normalize(second);
}


function countMatches(first, second) {
    const firstItems = Array.isArray(first)
        ? first
        : [];

    const secondItems = Array.isArray(second)
        ? second
        : [];

    const firstSet = new Set(
        firstItems
            .filter((item) => typeof item === "string")
            .map(normalize)
            .filter(Boolean)
    );

    const secondSet = new Set(
        secondItems
            .filter((item) => typeof item === "string")
            .map(normalize)
            .filter(Boolean)
    );

    return [...firstSet].filter(
        (item) => secondSet.has(item)
    ).length;
}


export function calculateCompanySimilarity(
    currentCompany,
    candidate
) {
    if (!currentCompany || !candidate) {
        return 0;
    }

    let score = 0;

    // Same industry
    if (
        isMatchingValue(
            currentCompany.industry,
            candidate.industry
        )
    ) {
        score += 40;
    }

    // Matching technologies
    score += countMatches(
        currentCompany.technologies,
        candidate.technologies
    ) * 15;

    // Matching specialties
    score += countMatches(
        currentCompany.specialties,
        candidate.specialties
    ) * 10;

    // Same headquarters
    if (
        isMatchingValue(
            currentCompany.headquarters,
            candidate.headquarters
        )
    ) {
        score += 10;
    }

    // Same company size
    if (
        isMatchingValue(
            currentCompany.size,
            candidate.size
        )
    ) {
        score += 5;
    }

    return score;
}

export function getSimilarCompanies(
    identifier,
    limit = 4
) {
    const currentCompany =
        getCompanyProfile(identifier);

    if (
        !currentCompany ||
        !Number.isInteger(limit) ||
        limit <= 0
    ) {
        return [];
    }

    return companies

        // Exclude the current company
        .filter(
            (company) =>
                company.slug !== currentCompany.slug
        )

        // Calculate similarity score
        .map((company) => {
            const profile =
                getCompanyProfile(company.slug);

            return {
                company,
                score: calculateCompanySimilarity(
                    currentCompany,
                    profile
                ),
            };
        })

        // Remove unrelated companies
        .filter((item) => item.score > 0)

        // Highest score first
        .sort(
            (a, b) =>
                b.score - a.score ||
                a.company.name.localeCompare(
                    b.company.name
                )
        )

        // Limit recommendations
        .slice(0, limit)

        // Return company objects
        .map((item) => item.company);
}
