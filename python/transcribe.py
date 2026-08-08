import sys
import whisper

sys.stdout.reconfigure(encoding="utf-8")

model = whisper.load_model("medium")

audio_path = sys.argv[1]

result = model.transcribe(
    audio_path,
    language="mr",
    task="transcribe",
    fp16=False
)

print(result["text"])