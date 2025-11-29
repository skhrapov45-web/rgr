import {createContext, useCallback, useRef, useState} from 'react';

export const AsideContext = createContext();

export const AsideProvider = ({ children }) => {
    const [isAsideOpen, setIsAsideOpen] = useState(false);
    const asideTriggerRef = useRef(null);
    const openAside = useCallback(() => setIsAsideOpen(true), []);
    const closeAside = useCallback(() => setIsAsideOpen(false), []);
    const toggleAside = useCallback(() => setIsAsideOpen((prev) => !prev), []);

    return (
        <AsideContext.Provider
            value={{
                isAsideOpen,
                openAside,
                closeAside,
                toggleAside,
                asideTriggerRef,
            }}
        >
            {children}
        </AsideContext.Provider>
    );
};
