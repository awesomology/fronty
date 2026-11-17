import { useEffect } from "react";

export function title(title) {
    useEffect(() => {
        document.title = title;
        
        // Optional cleanup: set it back when leaving the page
        return () => {
            document.title = title;
        };
    }, []); 
}