import { create } from 'zustand';

// Persistence keys
const STORAGE_KEYS = {
    WALLPAPER: 'win95_wallpaper',
    GLASS_MODE: 'win95_glass_mode',
    THEME: 'win95_theme'
};

const useSystemStore = create((set, get) => ({
    // Windows State
    windows: [],
    zTop: 10,
    focusedWindowId: null,

    // Desktop State
    icons: [],
    wallpaper: localStorage.getItem(STORAGE_KEYS.WALLPAPER) || '#008080',
    glassMode: localStorage.getItem(STORAGE_KEYS.GLASS_MODE) === 'true', // Default to false
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'light',

    // ... actions
    setIcons: (icons) => set({ icons }),

    setWallpaper: (wallpaper) => {
        localStorage.setItem(STORAGE_KEYS.WALLPAPER, wallpaper);
        set({ wallpaper });
    },

    setGlassMode: (glassMode) => {
        localStorage.setItem(STORAGE_KEYS.GLASS_MODE, String(glassMode));
        set({ glassMode });
    },

    setTheme: (theme) => {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
        set({ theme });
    },

    openWindow: (icon) => {
        const { windows, zTop, focusedWindowId } = get();
        const existing = windows.find(w => w.id === icon.id);

        if (existing) {
            get().focusWindow(icon.id);
            if (existing.minimized) {
                get().restoreWindow(icon.id);
            }
            return;
        }

        const typeMap = {
            "My Computer": "computer",
            "Projects": "projects",
            "Skills": "skills",
            "Contact": "contact",
            "Dashboard": "dashboard",
            "Recycle Bin": "trash"
        };

        const windowType = icon.type || typeMap[icon.title] || icon.title.toLowerCase();
        const z = zTop + 1;

        const windowSizes = {
            "dashboard": { width: 800, height: 600 },
            "projects": { width: 700, height: 500 },
            "skills": { width: 550, height: 500 },
            "contact": { width: 550, height: 400 },
            "about": { width: 500, height: 400 },
            "computer": { width: 500, height: 400 },
            "trash": { width: 450, height: 350 },
            "miner": { width: 250, height: 300 },
            "find": { width: 500, height: 400 },
            "settings": { width: 450, height: 500 },
            "terminal": { width: 600, height: 400 }
        };

        const size = windowSizes[windowType] || { width: 450, height: 350 };

        const newWindow = {
            id: icon.id,
            title: icon.title,
            x: 100 + (windows.length * 30),
            y: 100 + (windows.length * 30),
            width: size.width,
            height: size.height,
            minimized: false,
            maximized: false,
            z,
            type: windowType,
            folderContents: icon.children || [],
            parentIconId: icon.id
        };

        set({
            windows: [...windows, newWindow],
            zTop: z,
            focusedWindowId: icon.id,
            startMenuOpen: false
        });
    },

    closeWindow: (id) => set(state => ({
        windows: state.windows.filter(w => w.id !== id),
        focusedWindowId: state.focusedWindowId === id ? null : state.focusedWindowId
    })),

    minimizeWindow: (id) => set(state => ({
        windows: state.windows.map(w => w.id === id ? { ...w, minimized: true } : w),
        focusedWindowId: state.focusedWindowId === id ? null : state.focusedWindowId
    })),

    restoreWindow: (id) => {
        const { zTop } = get();
        const z = zTop + 1;
        set(state => ({
            windows: state.windows.map(w => w.id === id ? { ...w, minimized: false, z } : w),
            zTop: z,
            focusedWindowId: id
        }));
    },

    focusWindow: (id) => {
        const { zTop, focusedWindowId } = get();
        if (focusedWindowId === id) return;

        const z = zTop + 1;
        set(state => ({
            windows: state.windows.map(w => w.id === id ? { ...w, z } : w),
            zTop: z,
            focusedWindowId: id
        }));
    },

    updateWindowPos: (id, x, y) => set(state => ({
        windows: state.windows.map(w => w.id === id ? { ...w, x, y } : w)
    })),

    updateWindowSize: (id, width, height) => set(state => ({
        windows: state.windows.map(w => w.id === id ? { ...w, width, height } : w)
    })),

    toggleMaximize: (id) => set(state => ({
        windows: state.windows.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w)
    })),

    setStartMenuOpen: (open) => set({ startMenuOpen: open }),

    // Alert State
    alert: null,
    setAlert: (alert) => set({ alert }),
}));

export default useSystemStore;
