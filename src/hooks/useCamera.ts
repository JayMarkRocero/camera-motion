import { useRef, useState, useCallback } from 'react';

export type CameraStatus = 'idle' | 'requesting' | 'active' | 'denied' | 'no-camera' | 'error';

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<CameraStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(async () => {
    setStatus('requesting');
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus('active');
    } catch (e) {
      const err = e as DOMException;
      if (err.name === 'NotAllowedError') setStatus('denied');
      else if (err.name === 'NotFoundError') setStatus('no-camera');
      else setStatus('error');
      setError(err.message ?? String(e));
    }
  }, []);

  return { videoRef, status, error, start };
}