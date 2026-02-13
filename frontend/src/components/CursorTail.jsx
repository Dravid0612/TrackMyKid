import { useEffect, useRef } from 'react';

const CursorTail = () => {
    const cursorRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            if (cursorRef.current) {
                // Add a slight delay for the "tail" feel using basic CSS transition or requestAnimationFrame
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;
            }
        };
        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    return <div ref={cursorRef} className="cursor-tail shadow-[0_0_15px_rgba(251,191,36,0.8)]"></div>;
};

export default CursorTail;