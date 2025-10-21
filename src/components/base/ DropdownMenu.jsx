import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const DropdownMenu = ({
                          challenge,
                          isOpen,
                          onClose,
                          onEdit,
                          onRestart,
                          onViewDetails,
                          onDelete,
                          position
                      }) => {
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                onClose();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !challenge) return null;

    const handleAction = (action) => {
        action();
        onClose();
    };

    return createPortal(
        <div
            ref={dropdownRef}
            className="fixed bg-slate-800/95 backdrop-blur-sm border border-white/20 rounded-xl shadow-xl z-[100] min-w-48"
            style={{
                top: position.top,
                left: position.left
            }}
        >
            <div className="p-2">
                <button
                    onClick={() => handleAction(() => onEdit(challenge))}
                    className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2 text-sm whitespace-nowrap"
                >
                    <i className="ri-edit-line"></i>
                    Edit Challenge
                </button>

                {challenge.status === 'completed' && (
                    <button
                        onClick={() => handleAction(() => onRestart(challenge._id))}
                        className="w-full text-left px-3 py-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-colors flex items-center gap-2 text-sm whitespace-nowrap"
                    >
                        <i className="ri-restart-line"></i>
                        Restart Challenge
                    </button>
                )}

                <button
                    onClick={() => handleAction(() => onViewDetails(challenge._id))}
                    className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2 text-sm whitespace-nowrap"
                >
                    <i className="ri-bar-chart-line"></i>
                    View Details
                </button>

                <button
                    onClick={() => handleAction(() => onDelete(challenge))}
                    className="w-full text-left px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors flex items-center gap-2 text-sm whitespace-nowrap"
                >
                    <i className="ri-delete-bin-line"></i>
                    Delete Challenge
                </button>
            </div>
        </div>,
        document.body
    );
};

export default DropdownMenu;