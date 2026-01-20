import useSystemStore from "../store/useSystemStore";
import Clock from "./Clock";
import "../styles/taskbar.css";

export default function Taskbar() {
  const { windows, restoreWindow, focusedWindowId, startMenuOpen, setStartMenuOpen } = useSystemStore();

  return (
    <div className="taskbar-container border-raised">
      <div className="taskbar-left">
        <button
          className={`start-button ${startMenuOpen ? "sunken" : "raised"}`}
          onClick={() => setStartMenuOpen(!startMenuOpen)}
        >
          <img src="https://win98icons.alexmeub.com/icons/png/windows-0.png" alt="Win" />
          <span>Start</span>
        </button>

        <div className="taskbar-divider" />

        <div className="taskbar-windows">
          {windows.map(w => {
            const isFocused = focusedWindowId === w.id && !w.minimized;
            return (
              <button
                key={w.id}
                onClick={() => restoreWindow(w.id)}
                className={`taskbar-item ${isFocused ? "sunken" : "raised"} ${w.minimized ? "minimized" : ""}`}
              >
                <img src={
                  w.type === "about" ? "https://win98icons.alexmeub.com/icons/png/computer_explorer_cool-0.png" :
                    w.type === "projects" ? "https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png" :
                      "https://win98icons.alexmeub.com/icons/png/directory_closed-5.png"
                } alt="" />
                <span>{w.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="taskbar-right">
        <div className="system-tray border-sunken">
          <Clock />
        </div>
      </div>
    </div>
  );
}

