from app.llm import analyze_with_ai

result = analyze_with_ai(
    message="Your bank account will be blocked today. Click this link and verify your password immediately.",
    url="http://example-login-verify.com"
)

print("\nAI CYBERSECURITY ANALYSIS")
print("-------------------------")

for key, value in result.items():
    print(f"\n{key}: {value}")