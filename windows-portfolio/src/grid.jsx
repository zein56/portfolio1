// Responsive grid sizes based on screen width
const getGridSize = () => {
    if (typeof window === 'undefined') return { x: 90, y: 90 };

    const width = window.innerWidth;

    if (width <= 480) {
        return { x: 70, y: 80 }; // Small mobile
    } else if (width <= 768) {
        return { x: 80, y: 85 }; // Tablet/large mobile
    } else {
        return { x: 90, y: 90 }; // Desktop
    }
};

const gridSize = getGridSize();

export const GRID_X = gridSize.x;
export const GRID_Y = gridSize.y;

// Responsive taskbar height
export const TASKBAR_HEIGHT = typeof window !== 'undefined' && window.innerWidth <= 480 ? 50 :
    typeof window !== 'undefined' && window.innerWidth <= 768 ? 44 : 28;

// Update grid on window resize
if (typeof window !== 'undefined') {
    window.addEventListener('resize', () => {
        const newSize = getGridSize();
        // Note: This will require a re-render in components using these values
    });
}