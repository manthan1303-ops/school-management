import { useState, useEffect } from 'react';

export function useSidebarCollapse(): boolean {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const mainWrapper = document.querySelector('.main-wrapper');
    
    // Set initial state
    setIsSidebarCollapsed(mainWrapper?.classList.contains('collapsed-sidebar') ?? false);
    
    // Create observer to watch for class changes
    const observer = new MutationObserver(() => {
      setIsSidebarCollapsed(mainWrapper?.classList.contains('collapsed-sidebar') ?? false);
    });
    
    // Start observing if element exists
    if (mainWrapper) {
      observer.observe(mainWrapper, { 
        attributes: true, 
        attributeFilter: ['class'] 
      });
    }
    
    // Cleanup observer on unmount
    return () => observer.disconnect();
  }, []);

  return isSidebarCollapsed;
}