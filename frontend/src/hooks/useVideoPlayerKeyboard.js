import { useEffect } from 'react';

/**
 * Hook to handle global keyboard shortcuts for the video player.
 * Reducing cognitive complexity in the main component.
 */
export function useVideoPlayerKeyboard({
    setShowSettingsPanel,
    togglePlay,
    setSpeed,
    showToast,
    skipVideo,
    skipAmount,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    toggleFullscreen,
    speed,
}) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            const active = document.activeElement;
            const tag = active?.tagName;

            // Ignore if user is typing in an input
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active?.isContentEditable) {
                return;
            }

            switch (e.key) {
                // F5: Settings
                case 'F5':
                    e.preventDefault();
                    setShowSettingsPanel(prev => !prev);
                    break;

                // Space: Play/Pause
                case ' ':
                    e.preventDefault();
                    togglePlay();
                    break;

                // Z: Reset Speed
                case 'z':
                case 'Z':
                    e.preventDefault();
                    setSpeed(1);
                    showToast('speed', '1x');
                    break;

                // Arrow Right/Left: Skip
                case 'ArrowRight': {
                    e.preventDefault();
                    const rightAmount = e.shiftKey ? 30 : skipAmount;
                    skipVideo(rightAmount);
                    break;
                }

                case 'ArrowLeft': {
                    e.preventDefault();
                    const leftAmount = e.shiftKey ? 30 : skipAmount;
                    skipVideo(-leftAmount);
                    break;
                }

                // Arrow Up/Down: Volume
                case 'ArrowUp': {
                    e.preventDefault();
                    const volUp = Math.max(0, Math.min(1, volume + 0.1));
                    setVolume(volUp);
                    showToast('volume', Math.round(volUp * 100));
                    break;
                }

                case 'ArrowDown': {
                    e.preventDefault();
                    const volDown = Math.max(0, Math.min(1, volume - 0.1));
                    setVolume(volDown);
                    showToast('volume', Math.round(volDown * 100));
                    break;
                }

                // F: Fullscreen
                case 'f':
                case 'F':
                    e.preventDefault();
                    toggleFullscreen();
                    break;

                // M: Mute
                case 'm':
                case 'M': {
                    e.preventDefault();
                    const nextMuted = !isMuted;
                    setIsMuted(nextMuted);
                    showToast('volume', nextMuted ? 0 : Math.round(volume * 100));
                    break;
                }

                // C: Speed Up
                case 'c':
                case 'C': {
                    e.preventDefault();
                    const faster = Math.min(speed + 0.25, 4);
                    setSpeed(faster);
                    showToast('speed', faster + 'x');
                    break;
                }

                // X: Speed Down
                case 'x':
                case 'X': {
                    e.preventDefault();
                    const slower = Math.max(speed - 0.25, 0.25);
                    setSpeed(slower);
                    showToast('speed', slower + 'x');
                    break;
                }

                default:
                    break;
            }
        };

        globalThis.addEventListener('keydown', handleKeyDown);

        return () => {
            globalThis.removeEventListener('keydown', handleKeyDown);
        };
    }, [
        setShowSettingsPanel,
        togglePlay,
        setSpeed,
        showToast,
        skipVideo,
        skipAmount,
        volume,
        setVolume,
        isMuted,
        setIsMuted,
        toggleFullscreen,
        speed
    ]);
}
