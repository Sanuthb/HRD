from flask import Flask, jsonify, request
from flask_cors import CORS
import whisper
import sounddevice as sd
import numpy as np

app = Flask(__name__)
CORS(app)

model = whisper.load_model("base")

@app.route('/transcribe', methods=['GET'])
def transcribe_audio():
    try:
        duration = int(request.args.get("duration", 5))  # default 5s if not provided
        print(f"🎤 Listening for {duration} seconds...")

        audio = sd.rec(int(duration * 16000), samplerate=16000, channels=1, dtype='float32')
        sd.wait()

        if audio is None or len(audio) == 0:
            return jsonify({"success": False, "error": "No audio captured"}), 500

        audio = np.squeeze(audio)
        result = model.transcribe(audio, fp16=False)
        text = result['text'].strip()

        print("📝 Transcript:", text)
        return jsonify({"success": True, "transcript": text})

    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
