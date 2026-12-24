import { useEffect } from "react";

/**
 * Sets the browser tab title for the current page.
 * 
 * The `title` modifier automatically appends " | FUNCTION" as a suffix unless `addExtra` is false.
 * 
 * @param {string} title - The title of the current page (e.g., "Transfer").
 * @param {boolean} [addExtra=true] - Whether to append the " | FUNCTION" suffix.
 * @returns {void}
 * 
 * @example
 * // In a component:
 * useTitle("Dashboard");
 * // Document title becomes: "Dashboard | FUNCTION"
 * 
 * @example
 * // Without suffix:
 * useTitle("Gordon's Ledger", false);
 * // Document title becomes: "Gordon's Ledger"
 */

export function useTitle(title, addExtra=true) {
    useEffect(() => {
        document.title = addExtra ? `${title} | Gordon's Ledger` : title;

        return () => {
            document.title = addExtra ? `${title} | Gordon's Ledger` : title;
        };
    }, []);
}