import { useState, useEffect, useCallback } from "react";
import Icon from "./Icon";
import ContextMenu from "./ContextMenu";
import Window from "./Window";
import Taskbar from "./Taskbar";
import StartMenu from "./StartMenu";
import MessageBox from "./MessageBox";
import useSystemStore from "../store/useSystemStore";
import { playSound } from "../utils/audio";
import { projects, skills, personalInfo } from "../data/mockData";
import { GRID_X, GRID_Y } from "../grid";
import "../styles/desktop.css";

const MAPPED_PROJECTS = (projects || []).map(p => ({
  id: `proj-${p.id}`,
  title: p.title || 'Project',
  type: "exe",
  url: p.liveUrl
}));

const MAPPED_SKILLS = (skills || []).map(s => ({
  id: `skill-${s.name}`,
  title: `${s.name}.txt`,
  type: "textfile"
}));

const MAPPED_CONTACT = [
  { id: 'contact-email', title: 'Email Me.exe', type: 'exe', url: personalInfo?.email ? `mailto:${personalInfo.email}` : '#' },
  { id: 'contact-linkedin', title: 'LinkedIn.exe', type: 'exe', url: personalInfo?.linkedin || '#' },
  { id: 'contact-github', title: 'GitHub.exe', type: 'exe', url: personalInfo?.github || '#' }
];

const MY_COMPUTER_CONTENT = [
  { id: 'drive-c', title: '(C:)', type: 'drive', children: [] },
  { id: 'control-panel', title: 'Control Panel', type: 'settings', children: [] },
  { id: 'printers', title: 'Printers', type: 'folder', children: [] },
  { id: 'dial-up', title: 'Dial-Up Networking', type: 'folder', children: [] },
];

const DEFAULT_ICONS = [
  { id: 1, title: "My Computer", type: "computer", children: MY_COMPUTER_CONTENT },
  { id: 2, title: "Projects", type: "folder", children: MAPPED_PROJECTS },
  { id: 3, title: "Skills", type: "folder", children: MAPPED_SKILLS },
  { id: 4, title: "Contact", type: "folder", children: MAPPED_CONTACT },
  { id: 5, title: "Minesweeper", type: "miner", children: [] },
  { id: 7, title: "MS-DOS Prompt", type: "terminal", children: [] },
  { id: 6, title: "Recycle Bin", type: "trash", children: [] }
];

export default function Desktop() {
  const {
    icons, setIcons,
    windows, openWindow, closeWindow, minimizeWindow, restoreWindow, focusWindow,
    updateWindowPos, updateWindowSize, toggleMaximize,
    startMenuOpen, setStartMenuOpen,
    wallpaper, glassMode,
    alert, setAlert
  } = useSystemStore();

  const [menu, setMenu] = useState(null);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [isBooted, setIsBooted] = useState(false);
  const [showMobileWarning, setShowMobileWarning] = useState(false);

  const startTheSystem = async () => {
    setIsBooted(true);

    // Check if mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      playSound("ERROR");
      setShowMobileWarning(true);
      return;
    }

    playSound("STARTUP");

    const sequence = ["My Computer", "Projects", "Contact", "MS-DOS Prompt"];

    for (let i = 0; i < sequence.length; i++) {
      await new Promise(r => setTimeout(r, 600));
      const icon = DEFAULT_ICONS.find(ic => ic.title === sequence[i]);
      if (icon) openWindow(icon);
    }
  };

  useEffect(() => {
    // Initialize icons if empty or outdated
    if (icons.length < DEFAULT_ICONS.length) {
      setIcons(DEFAULT_ICONS.map((i, idx) => ({
        ...i,
        x: 0,
        y: idx * GRID_Y
      })));
    }
  }, []);

  useEffect(() => {
    if (icons.length > 0) {
      localStorage.setItem("desktop-icons-v2", JSON.stringify(icons));
    }
  }, [icons]);

  const findNearestEmptySlot = (x, y, iconId, currentIcons) => {
    const gx = GRID_X || 90;
    const gy = GRID_Y || 90;
    let nx = Math.round(x / gx) * gx;
    let ny = Math.round(y / gy) * gy;
    const maxX = window.innerWidth - gx;
    const maxY = window.innerHeight - gy - 40;

    const isSlotOccupied = (tx, ty) =>
      currentIcons.some(i => i.id !== iconId && i.x === tx && i.y === ty);

    let attempts = 0;
    while (isSlotOccupied(nx, ny) && attempts < 100) {
      ny += gy;
      if (ny > maxY) { ny = 0; nx += gx; }
      if (nx > maxX) nx = 0;
      attempts++;
    }
    return { x: nx, y: ny };
  };

  const handleIconMove = useCallback((iconId, x, y) => {
    setIcons(icons.map(i => {
      if (i.id === iconId) {
        const pos = findNearestEmptySlot(x, y, iconId, icons);
        return { ...i, ...pos };
      }
      return i;
    }));
  }, [icons, setIcons]);

  const handleRename = useCallback((iconId, newTitle) => {
    setIcons(icons.map(i => i.id === iconId ? { ...i, title: newTitle } : i));
  }, [icons, setIcons]);

  const handleDelete = useCallback((iconId) => {
    const itemToDelete = icons.find(i => i.id === iconId);
    if (!itemToDelete) return;

    if (itemToDelete.type === 'trash' || itemToDelete.type === 'computer') {
      setAlert({
        title: "Windows",
        message: "The Recycle Bin is a system object and cannot be deleted.",
        type: "warning"
      });
      return;
    }

    setIcons(icons.map(icon => {
      if (icon.type === 'trash') {
        return { ...icon, children: [...(icon.children || []), itemToDelete] };
      }
      return icon;
    }).filter(i => i.id !== iconId));
  }, [icons, setIcons]);

  const handleDrop = useCallback((draggedId, targetId, sourceFolderId, dropPos) => {
    // Dropping logic using store (simplified for brevity here, should ideally be in store)
    // ... logic remains similar but uses setIcons from store
  }, [icons, setIcons]);

  const handleError = (message) => {
    setAlert({
      title: "System Error",
      message: message || "This feature is currently unavailable.",
      type: "error"
    });
  };

  const createNewItem = (type, position) => {
    handleError(`Cannot create ${type}. The disk is write-protected.`);
  };


  return (
    <>
      {!isBooted && (
        <div
          onClick={startTheSystem}
          style={{
            position: 'fixed', inset: 0, background: 'black', color: 'white',
            zIndex: 999999, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}
        >
          <img src="https://win98icons.alexmeub.com/icons/png/ms-dos-0.png" alt="" style={{ width: 64, marginBottom: 20 }} />
          <h1 style={{ fontFamily: 'var(--font-win95)', fontSize: '24px' }}>Microsoft Windows 95</h1>
          <p style={{ marginTop: 20, animation: 'blink 1s infinite' }}>Click to continue...</p>
          <style>{`@keyframes blink { 0% { opacity: 0 } 50% { opacity: 1 } 100% { opacity: 0 } }`}</style>
        </div>
      )}
      <div
        className="desktop"
        style={{
          backgroundColor: wallpaper.startsWith('#') ? wallpaper : 'transparent',
          backgroundImage: wallpaper.startsWith('#') ? 'none' : `url(${wallpaper})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          setMenu({ x: e.clientX, y: e.clientY });
        }}
        onClick={(e) => {
          if (e.target.className === 'desktop') {
            setMenu(null);
          }
        }}
      >
        {icons.map(icon => (
          <Icon
            key={icon.id}
            icon={icon}
            onOpen={openWindow}
            onRename={handleRename}
            onDelete={handleDelete}
            onMove={handleIconMove}
          />
        ))}

        {menu && (
          <ContextMenu
            x={menu.x}
            y={menu.y}
            onRefresh={() => setMenu(null)}
            onCreateNew={createNewItem}
            onClose={() => setMenu(null)}
          />
        )}

        {windows.map(w =>
          !w.minimized && (
            <Window
              key={w.id}
              win={w}
              onClose={() => closeWindow(w.id)}
              onMinimize={() => minimizeWindow(w.id)}
              onFocus={() => focusWindow(w.id)}
            />
          )
        )}

        <Taskbar />

        {startMenuOpen && <StartMenu />}

        {alert && (
          <MessageBox
            title={alert.title}
            message={alert.message}
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        )}

        {showMobileWarning && (
          <MessageBox
            title="Windows 95"
            message="This portfolio is optimized for desktop browsers. For the best experience, please visit from a computer. Click OK to continue anyway."
            type="warning"
            onClose={() => { setShowMobileWarning(false); playSound("STARTUP"); }}
          />
        )}

        {isShuttingDown && (
          <div className="shutdown-screen">
            <img src="/shutdown-splash.png" alt="Shutdown" />
          </div>
        )}
      </div>
    </>
  );
}

