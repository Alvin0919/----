import { useEffect, useRef, useState } from "react";
import YouTube, { YouTubeProps } from "react-youtube";

interface VideoPlayerProps {
    url: string;
    type: "YOUTUBE" | "LOCAL";
    onProgress?: (seconds: number, percent: number) => void;
    onComplete?: () => void;
    initialSeconds?: number;
}

export default function VideoPlayer({ url, type, onProgress, onComplete, initialSeconds = 0 }: VideoPlayerProps) {
    const [player, setPlayer] = useState<any>(null);
    const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    // YouTube Helper
    const getYouTubeId = (url: string) => {
        if (!url) return "dQw4w9WgXcQ";
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : "dQw4w9WgXcQ";
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        };
    }, []);

    // Track progress for YouTube
    useEffect(() => {
        if (player && type === "YOUTUBE") {
            const interval = setInterval(() => {
                try {
                    if (player.getCurrentTime) {
                        const time = player.getCurrentTime();
                        const duration = player.getDuration();
                        if (duration > 0 && onProgress) {
                            const percent = Math.floor((time / duration) * 100);
                            onProgress(time, percent);
                        }
                    }
                } catch (e) {
                    console.error(e);
                }
            }, 1000);
            progressIntervalRef.current = interval;

            return () => clearInterval(interval);
        }
    }, [player, type, onProgress]);

    // Initialize Local Video
    useEffect(() => {
        if (type === "LOCAL" && videoRef.current) {
            const video = videoRef.current;
            if (initialSeconds > 0) {
                video.currentTime = initialSeconds;
            }

            const handleTimeUpdate = () => {
                if (onProgress) {
                    const percent = Math.floor((video.currentTime / video.duration) * 100);
                    onProgress(video.currentTime, percent);
                }
            };

            const handleEnded = () => {
                if (onComplete) onComplete();
            };

            video.addEventListener('timeupdate', handleTimeUpdate);
            video.addEventListener('ended', handleEnded);

            return () => {
                video.removeEventListener('timeupdate', handleTimeUpdate);
                video.removeEventListener('ended', handleEnded);
            };
        }
    }, [type, url]); // Removed initialSeconds from deps to prevent reset on re-render

    const onPlayerReady: YouTubeProps['onReady'] = (event) => {
        setPlayer(event.target);
        if (initialSeconds > 0) {
            event.target.seekTo(initialSeconds, true);
        }
    };

    const onPlayerStateChange: YouTubeProps['onStateChange'] = (event) => {
        // 1 = Playing, 0 = Ended
        if (event.data === 0 && onComplete) {
            onComplete();
        }
    };

    if (type === "LOCAL") {
        // Construct absolute URL for local video if it's a relative path
        const videoSrc = url.startsWith("http") ? url : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}${url}`;

        return (
            <video
                ref={videoRef}
                src={videoSrc}
                className="w-full h-full object-contain bg-black"
                controls
                controlsList="nodownload"
            />
        );
    }

    const opts: YouTubeProps['opts'] = {
        height: '100%',
        width: '100%',
        playerVars: {
            autoplay: 0,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            enablejsapi: 1,
        },
    };

    return (
        <div className="w-full h-full">
            <YouTube
                videoId={getYouTubeId(url)}
                opts={opts}
                onReady={onPlayerReady}
                onStateChange={onPlayerStateChange}
                className="w-full h-full"
                iframeClassName="w-full h-full"
            />
        </div>
    );
}
