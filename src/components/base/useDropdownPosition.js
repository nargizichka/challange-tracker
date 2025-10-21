import { useState, useCallback } from 'react';

export const useDropdownPosition = () => {
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
    const [activeDropdown, setActiveDropdown] = useState(null);

    const calculatePosition = useCallback((buttonElement) => {
        if (!buttonElement) return { top: 0, left: 0 };

        const rect = buttonElement.getBoundingClientRect();
        return {
            top: rect.bottom + window.scrollY,
            left: rect.right - 192 // min-w-48 = 192px
        };
    }, []);

    const openDropdown = useCallback((challengeId, buttonElement) => {
        const position = calculatePosition(buttonElement);
        setDropdownPosition(position);
        setActiveDropdown(challengeId);
    }, [calculatePosition]);

    const closeDropdown = useCallback(() => {
        setActiveDropdown(null);
    }, []);

    return {
        dropdownPosition,
        activeDropdown,
        openDropdown,
        closeDropdown
    };
};