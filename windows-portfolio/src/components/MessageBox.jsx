import { useEffect } from "react";
import { playSound } from "../utils/audio";
import "../styles/window.css";

export default function MessageBox({ title, message, type = "info", onClose, onConfirm }) {
    useEffect(() => {
        if (type === "error") playSound("ERROR");
    }, [type]);

    const iconUrl = type === "error"
        ? "https://win98icons.alexmeub.com/icons/png/msg_error-0.png"
        : type === "warning"
            ? "https://win98icons.alexmeub.com/icons/png/msg_warning-0.png"
            : "https://win98icons.alexmeub.com/icons/png/msg_information-0.png";

    return (
        <div className="window-container border-raised message-box">
            <div className="window-header active">
                <span className="window-title-text">{title}</span>
                <div className="window-controls">
                    <button className="btn-win95 control-btn close-btn" onClick={onClose}>✕</button>
                </div>
            </div>
            <div className="message-box-body">
                <div className="message-box-content">
                    <img src={iconUrl} alt={type} className="message-box-icon" />
                    <div className="message-box-text">{message}</div>
                </div>
                <div className="message-box-actions">
                    <button className="btn-win95" onClick={onConfirm || onClose}>OK</button>
                </div>
            </div>
        </div>
    );
}
