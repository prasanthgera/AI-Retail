import React, { useEffect, useState } from 'react'
import useCamera from '../hooks/useCamera'
import analyzeMood from '../utils/analyzeMood'

export default function MoodScan(){
  const { videoRef, startCamera, stopCamera, capture, isActive, error } = useCamera({ video: { facingMode: 'user', width:640, height:480 }, audio: false })
  const [captured, setCaptured] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [startCamera, stopCamera])

  const handleCapture = async () => {
    const dataUrl = capture()
    if (!dataUrl) return
    setCaptured(dataUrl)

    // send to mock analyzer
    setLoading(true)
    try {
      const res = await analyzeMood(dataUrl)
      setResult(res)
    } catch (e) {
      setResult({ error: 'Analysis failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Mood Scan</h1>

      {error && <div style={{color:'red'}}>Camera error: {String(error.message || error)}</div>}

      <div style={{display:'flex', gap:16, alignItems:'flex-start'}}>
        <div>
          <div style={{width:480, height:360, background:'#000', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <video ref={videoRef} style={{width:480, height:360, objectFit:'cover'}} playsInline muted autoPlay />
          </div>

          <div style={{marginTop:8}}>
            <button onClick={handleCapture} disabled={!isActive || loading} style={{marginRight:8}}>
              {loading ? 'Analyzing...' : 'Capture'}
            </button>
            <button onClick={startCamera} disabled={isActive} style={{marginRight:8}}>Start</button>
            <button onClick={stopCamera} disabled={!isActive}>Stop</button>
          </div>
        </div>

        <div style={{maxWidth:360}}>
          <h3>Captured image</h3>
            {captured ? (
            <img src={captured} alt="captured" style={{width:'100%', border:'1px solid #ddd'}} />
          ) : (
            <div style={{width:320, height:240, background:'#f5f5f5', display:'flex', alignItems:'center', justifyContent:'center'}}>No capture yet</div>
          )}

          {result && !loading && !result.error && (
            <div style={{marginTop:12}}>
              <button onClick={() => {
                // navigate to recommended page with state
                try { window.history.pushState({}, '', '/recommended') } catch(e){}
                // use location-based navigation instead
                const navEvent = new CustomEvent('navigate-to-recommended', { detail: result })
                window.dispatchEvent(navEvent)
              }} style={{padding:'8px 12px', marginTop:10}}>See recommendations</button>
            </div>
          )}

          <div style={{marginTop:12}}>
            <h3>Analysis result</h3>
            {loading && <div>Analyzing image...</div>}
            {!loading && result && (
              <div>
                {result.error ? (
                  <div style={{color:'red'}}>{result.error}</div>
                ) : (
                  <div>
                    <div><strong>Mood:</strong> {result.mood}</div>
                    <div style={{marginTop:6}}><strong>Recommendations:</strong></div>
                    <ul>
                      {result.recommendations.map((r, i) => (<li key={i}>{r}</li>))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
