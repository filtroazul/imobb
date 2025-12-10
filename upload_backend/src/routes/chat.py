from flask import Blueprint, request, jsonify
import os
import requests
import json

chat_bp = Blueprint('chat', __name__)

# URL da API de IA (Exemplo: OpenAI, Gemini, etc.)
# A chave de API deve ser lida de uma variável de ambiente privada
IA_API_KEY = os.environ.get("IA_API_KEY")
IA_ENDPOINT = "https://api.openai.com/v1/chat/completions" # Exemplo

@chat_bp.route("/chat", methods=['POST'])
def chat_ia():
    """
    Proxy para a API de IA.
    Usa IA_API_KEY server-side.
    """
    if not IA_API_KEY:
        return jsonify({"status": "error", "message": "IA_API_KEY não configurada no servidor."}), 500

    try:
        # Recebe o corpo da requisição do frontend
        frontend_payload = request.get_json()

        if not frontend_payload:
            return jsonify({"status": "error", "message": "Corpo da requisição inválido (JSON esperado)."}), 400

        # Monta o payload para a API de IA (adapte conforme a API de IA que você usa)
        ia_payload = {
            "model": "gpt-4.1-mini", # Exemplo de modelo
            "messages": frontend_payload.get("messages", []),
            "temperature": 0.7
        }

        # Faz a requisição para a API de IA
        response = requests.post(
            IA_ENDPOINT,
            headers={
                "Authorization": f"Bearer {IA_API_KEY}",
                "Content-Type": "application/json"
            },
            json=ia_payload
        )

        # Verifica o status da resposta
        if response.status_code != 200:
            print(f"Erro da API de IA: {response.text}")
            return jsonify({"status": "error", "message": "Erro ao se comunicar com a API de IA."}), response.status_code

        # Retorna a resposta da API de IA para o frontend
        return jsonify(response.json()), 200

    except Exception as e:
        print(f"Erro no proxy do chat: {e}")
        return jsonify({"status": "error", "message": f"Erro interno no servidor: {e}"}), 500
