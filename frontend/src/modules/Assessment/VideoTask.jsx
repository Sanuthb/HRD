import { submitVideo } from "../../services/api";
import VideoRecorder from "../../components/VideoRecorder";

export default function VideoTask() {
  const handleSave = async (blob) => {
    const formData = new FormData();
    formData.append("video", blob, "answer.webm");

    await submitVideo(formData, "assessment");
    alert("Video submitted successfully ✅");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Question 1:</h2>
      <p>Explain how you would approach solving a customer bug in production.</p>
      <VideoRecorder onSave={handleSave} />
    </div>
  );
}
