import { useCamera } from './hooks/useCamera';

export default function App() {
  const { videoRef, status, error, start } = useCamera();

  return (
    <div className="stage">
      <video ref={videoRef} playsInline muted />

      {status === 'active' && <div className="status-badge">camera live — phase 1</div>}

      {status !== 'active' && (
        <div className="overlay">
          <div className="title">Let's get your camera working first.</div>
          <div className="subtitle">
            {status === 'denied' && 'Camera access was blocked. Enable it for this site in your browser settings, then try again.'}
            {status === 'no-camera' && 'No camera was found on this device.'}
            {status === 'error' && `Something went wrong: ${error}`}
            {(status === 'idle' || status === 'requesting') && 'Nothing runs in the background — this only turns on the preview below.'}
          </div>
          <button className="primary" onClick={start} disabled={status === 'requesting'}>
            {status === 'requesting' ? 'Requesting…' : 'Enable Camera'}
          </button>
        </div>
      )}
    </div>
  );
}