import useSystemStore from "../store/useSystemStore";
import { AboutContent, ProjectsContent, SkillsContent, ContactContent, DashboardContent, TrashContent, MyComputerContent } from "./WindowContent";
import SettingsWindow from "./SettingsWindow";
import Minesweeper from "./Minesweeper";
import Terminal from "./Terminal";
import "../styles/window.css";

export default function Window({ win, onClose, onMinimize, onFocus }) {
  const {
    updateWindowPos,
    toggleMaximize,
    focusedWindowId,
  } = useSystemStore();

  const isFocused = focusedWindowId === win.id;

  const handleMouseDown = (e) => {
    onFocus();
    if (e.target.className.includes('window-header')) {
      const startX = e.clientX - win.x;
      const startY = e.clientY - win.y;

      const onMouseMove = (moveEvent) => {
        updateWindowPos(win.id, moveEvent.clientX - startX, moveEvent.clientY - startY);
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    }
  };

  const handleTouchStart = (e) => {
    onFocus();
    if (e.target.closest('.window-header')) {
      const touch = e.touches[0];
      const startX = touch.clientX - win.x;
      const startY = touch.clientY - win.y;

      const onTouchMove = (moveEvent) => {
        const touch = moveEvent.touches[0];
        updateWindowPos(win.id, touch.clientX - startX, touch.clientY - startY);
      };

      const onTouchEnd = () => {
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('touchend', onTouchEnd);
      };

      document.addEventListener('touchmove', onTouchMove, { passive: false });
      document.addEventListener('touchend', onTouchEnd);
    }
  };

  const handleResize = (e) => {
    e.stopPropagation();
    const startWidth = win.width;
    const startHeight = win.height;
    const startX = e.clientX;
    const startY = e.clientY;

    const onMouseMove = (moveEvent) => {
      const newWidth = Math.max(200, startWidth + (moveEvent.clientX - startX));
      const newHeight = Math.max(150, startHeight + (moveEvent.clientY - startY));
      useSystemStore.getState().updateWindowSize(win.id, newWidth, newHeight);
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleResizeTouch = (e) => {
    e.stopPropagation();
    const touch = e.touches[0];
    const startWidth = win.width;
    const startHeight = win.height;
    const startX = touch.clientX;
    const startY = touch.clientY;

    const onTouchMove = (moveEvent) => {
      const touch = moveEvent.touches[0];
      const newWidth = Math.max(200, startWidth + (touch.clientX - startX));
      const newHeight = Math.max(150, startHeight + (touch.clientY - startY));
      useSystemStore.getState().updateWindowSize(win.id, newWidth, newHeight);
    };

    const onTouchEnd = () => {
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
    };

    document.addEventListener('touchmove', onTouchMove, { passive: false });
    document.addEventListener('touchend', onTouchEnd);
  };

  return (
    <div
      className={`window-container border-raised ${win.maximized ? "maximized" : ""} ${isFocused ? "focused" : ""}`}
      style={{
        zIndex: win.z,
        position: 'absolute',
        left: win.maximized ? 0 : win.x,
        top: win.maximized ? 0 : win.y,
        width: win.maximized ? "100%" : win.width,
        height: win.maximized ? "calc(100vh - 28px)" : win.height,
        display: win.minimized ? 'none' : 'flex'
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div className={`window-header ${isFocused ? 'active' : 'inactive'}`} onDoubleClick={() => toggleMaximize(win.id)}>
        <div className="window-header-info">
          <img src={
            win.type === "about" ? "https://win98icons.alexmeub.com/icons/png/computer_explorer_cool-0.png" :
              win.type === "projects" ? "https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png" :
                win.type === "skills" ? "https://win98icons.alexmeub.com/icons/png/gears-0.png" :
                  win.type === "miner" ? "https://win98icons.alexmeub.com/icons/png/game_mine-0.png" :
                    "https://win98icons.alexmeub.com/icons/png/directory_closed-5.png"
          } alt="" className="window-icon-small" />
          <span className="window-title-text">{win.title}</span>
        </div>

        <div className="window-controls">
          <button className="btn-win95 control-btn" onClick={(e) => { e.stopPropagation(); onMinimize(); }}>
            _
          </button>
          <button className="btn-win95 control-btn" onClick={(e) => { e.stopPropagation(); toggleMaximize(win.id); }}>
            {win.maximized ? "❐" : "☐"}
          </button>
          <button className="btn-win95 control-btn close-btn" onClick={(e) => { e.stopPropagation(); onClose(); }}>
            ✕
          </button>
        </div>
      </div>

      <div className="window-content border-sunken">
        <div className="window-body-inner">
          {win.type === "computer" && <MyComputerContent />}
          {win.type === "about" && <AboutContent />}
          {win.type === "projects" && <ProjectsContent />}
          {win.type === "skills" && <SkillsContent />}
          {win.type === "contact" && <ContactContent />}
          {win.type === "dashboard" && <DashboardContent />}
          {win.type === "trash" && <TrashContent />}
          {win.type === "settings" && <SettingsWindow />}
          {win.type === "miner" && <Minesweeper />}
          {win.type === "terminal" && <Terminal />}

          {win.folderContents && win.folderContents.length > 0 && win.type === "folder" && (
            <div className="folder-grid">
              {win.folderContents.map(item => (
                <div key={item.id} className="folder-item" onDoubleClick={() => {
                  if (item.url) {
                    window.open(item.url, '_blank');
                  } else {
                    useSystemStore.getState().setAlert({
                      title: "System Error",
                      message: `Cannot open ${item.title}. The location could not be found or is not accessible.`,
                      type: "error"
                    });
                  }
                }}>
                  <img src={
                    item.type === 'exe'
                      ? "https://win98icons.alexmeub.com/icons/png/application_executable-0.png"
                      : item.type === 'drive'
                        ? "https://win98icons.alexmeub.com/icons/png/hard_disk_drive-0.png"
                        : item.type === 'settings'
                          ? "https://win98icons.alexmeub.com/icons/png/settings_gear_cool-0.png"
                          : "https://win98icons.alexmeub.com/icons/png/directory_closed-5.png"
                  } alt="" />
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {!win.maximized && <div className="window-resize-handle" onMouseDown={handleResize} onTouchStart={handleResizeTouch} />}
    </div>
  );
}
