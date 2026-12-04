import json
import os
from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder=".", static_url_path="")


RUTA_DB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "db.json")


def leer_db():
    with open(RUTA_DB, "r", encoding="utf-8") as archivo:
        return json.load(archivo)


def guardar_db(datos):
    with open(RUTA_DB, "w", encoding="utf-8") as archivo:
        json.dump(datos, archivo, ensure_ascii=False, indent=2)



@app.after_request
def habilitar_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.route("/")
def inicio():
    return send_from_directory(".", "index.html")



@app.route("/charlas", methods=["GET"])
def obtener_charlas():
    db = leer_db()
    return jsonify(db.get("charlas", []))



@app.route("/inscripciones", methods=["GET"])
def obtener_inscripciones():
    db = leer_db()
    return jsonify(db.get("inscripciones", []))



@app.route("/inscripciones", methods=["POST", "OPTIONS"])
def crear_inscripcion():
    if request.method == "OPTIONS":
        return ("", 204)

    nueva_inscripcion = request.get_json()
    if not nueva_inscripcion:
        return jsonify({"error": "No se recibieron datos válidos"}), 400

    db = leer_db()
    inscripciones = db.get("inscripciones", [])

    nueva_inscripcion["id"] = len(inscripciones) + 1
    inscripciones.append(nueva_inscripcion)
    db["inscripciones"] = inscripciones

    guardar_db(db)
    return jsonify(nueva_inscripcion), 201


if __name__ == "__main__":
    app.run(debug=True, port=5000)