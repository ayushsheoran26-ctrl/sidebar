# Before running the sample:
#    pip install azure-ai-projects>=2.1.0

from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

endpoint = "https://ayushsheoran26-2851-resource.services.ai.azure.com/api/projects/ayushsheoran26-2851"

project_client = AIProjectClient(
    endpoint=endpoint,
    credential=DefaultAzureCredential(),
)

my_agent = "computing-historian"
my_version = "1"

openai_client = project_client.get_openai_client()

# Reference the agent to get a response
def get_agent_response(prompt: str) -> str:
    response = openai_client.responses.create(
        input=[{"role": "user", "content": prompt}],
        extra_body={"agent_reference": {"name": my_agent, "version": my_version, "type": "agent_reference"}},
    )
    return response.output_text


def main():
    print("Interactive agent. Type 'quit' to exit.")
    try:
        while True:
            user_input = input("Enter prompt (or 'quit' to exit): ").strip()
            if user_input.lower() == "quit":
                print("Exiting.")
                break
            if not user_input:
                continue
            try:
                output = get_agent_response(user_input)
                print(f"Response output: {output}")
            except Exception as err:
                print(f"Error getting response: {err}")
    except (KeyboardInterrupt, EOFError):
        print("\nExiting.")


if __name__ == "__main__":
    main()



