/* Classic Windows 95 Sound Utility */

const SOUNDS = {
    ERROR: '/windows-portfolio/chord.mp3',
    STARTUP: 'https://www.orangefreesounds.com/wp-content/uploads/2014/09/Windows-95-startup-sound.mp3',
    SHUTDOWN: 'https://www.orangefreesounds.com/wp-content/uploads/2014/09/Windows-95-shutdown-sound.mp3',
};

export const playSound = (soundName) => {
    const url = SOUNDS[soundName];
    if (url) {
        const audio = new Audio(url);
        audio.volume = 0.5;
        audio.play().catch(() => {
            // Silently fail if audio cannot be loaded
        });
    }
};
