from flask import Blueprint, request, jsonify
import json

kommo_bp = Blueprint('kommo', __name__)

@kommo_bp.route("/kommo/webhook", methods=['POST'])
def kommo_webhook():
    """
    Endpoint para receber eventos de webhook do Kommo.
    """
    try:
        # Tenta ler como JSON
        if request.is_json:
            data = request.get_json()
        else:
            # Tenta ler como form-data
            data = request.form.to_dict()

        print("Webhook do Kommo recebido:")
        print(json.dumps(data, indent=2))

        # TODO: Implementar a lógica de negócios aqui:
        # - Salvar o evento no banco de dados
        # - Acionar regras de automação
        # - Enviar notificações internas (Slack, Email, etc.)

        # Retorno de sucesso esperado pelo Kommo
        return jsonify({"status": "success", "message": "Webhook processado com sucesso"}), 200

    except Exception as e:
        print(f"Erro ao processar webhook do Kommo: {e}")
        # Retorna um erro 500 para que o Kommo possa tentar novamente
        return jsonify({"status": "error", "message": f"Erro interno: {e}"}), 500
