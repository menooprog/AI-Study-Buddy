import gradio as gr
from transformers import pipeline

# Load the AI model
ai = pipeline(
    "text-generation",
    model="distilgpt2"
)

def study_buddy(topic):

    prompt = f"""
You are an AI Study Buddy.

Explain this topic to a beginner:

Topic: {topic}

Give:
1. A simple explanation
2. 5 key points
3. One easy example
4. 3 quiz questions
5. A short summary

Keep the answer easy to understand.
"""

    result = ai(
        prompt,
        max_new_tokens=250,
        do_sample=True
    )

    return result[0]["generated_text"]


app = gr.Interface(
    fn=study_buddy,
    inputs=gr.Textbox(
        label="Enter a study topic",
        placeholder="Example: Artificial Intelligence"
    ),
    outputs=gr.Textbox(
        label="Your Study Guide"
    ),
    title="🎓 AI Study Buddy",
    description="Enter a topic and let an AI model create a beginner-friendly study guide."
)

app.launch()
