import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const targetId = hash.slice(1);
            let retryTimer;

            const scrollToTarget = () => {
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    return true;
                }
                return false;
            };

            const rafId = requestAnimationFrame(() => {
                if (!scrollToTarget()) {
                    retryTimer = setTimeout(scrollToTarget, 100);
                }
            });

            return () => {
                cancelAnimationFrame(rafId);
                if (retryTimer) clearTimeout(retryTimer);
            };
        }

        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
}

export default ScrollToTop;

