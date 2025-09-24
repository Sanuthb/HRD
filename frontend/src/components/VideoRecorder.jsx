import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import axios from "axios";

const VideoRecorder = () => {
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [capturing, setCapturing] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [videoURL, setVideoURL] = useState("");

  const handleStartCapture = () => {
    setCapturing(true);
    setRecordedChunks([]);
    mediaRecorderRef.current = new MediaRecorder(webcamRef.current.stream, {
      mimeType: "video/webm"
    });
    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        setRecordedChunks((prev) => prev.concat(event.data));
      }
    };
    mediaRecorderRef.current.start();
  };

  const handleStopCapture = () => {
    mediaRecorderRef.current.stop();
    setCapturing(false);
  };

  const handleSave = async () => {
    if (recordedChunks.length) {
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const formData = new FormData();
      formData.append("video", blob, "candidate_video.webm");

      try {
        await axios.post("http://localhost:5000/api/videos/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Video uploaded successfully ✅");
      } catch (err) {
        console.error(err);
        alert("Upload failed ❌");
      }

      setVideoURL(URL.createObjectURL(blob));
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Record Your Interview Answer</h2>
      <Webcam
        audio={true}
        ref={webcamRef}
        videoConstraints={{ width: 640, height: 480 }}
      />
      <div style={{ margin: "10px" }}>
        {capturing ? (
          <button onClick={handleStopCapture}>Stop Recording</button>
        ) : (
          <button onClick={handleStartCapture}>Start Recording</button>
        )}
        <button onClick={handleSave} disabled={!recordedChunks.length}>
          Save & Upload
        </button>
      </div>

      {videoURL && (
        <video controls src={videoURL} style={{ width: "640px", marginTop: "10px" }} />
      )}
    </div>
  );
};

export default VideoRecorder;
