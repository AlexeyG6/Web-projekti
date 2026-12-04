from flask import Flask, request, send_from_directory, Response
import json
from flask_cors import CORS, cross_origin

# http://localhost:5000/ - etusivu
# http://localhost:3000/static/style.css/ etc

app = Flask(__name__)
CORS(app)

inventaario = ["a","a","a"] #luodaan invenaario

@app.route("/invreturn")
def invreturn():
    return inventaario
    

@app.route("/") #etusivu #ilmeisesti jotta projekti toimii Renderin kautta, etusivu "pitää" olla pelkkä "/". Tästä olisi voinut olla maininta materiaaleissa.
def etusivu():
    return send_from_directory("static", "menu.html")


@app.route("/static/<path:filename>") # voidaan kulkea static kansiota pitkin, hakea esimerkiksi Javascript tiedosto kun tämä luodaan.
def serve_static(filename):
    return send_from_directory('static', filename)

@app.route("/lisaa_listaan/lapio") # inventaarioon lisätään tavaraa. (kesken)
def lisaa_listaan():
    inventaario.append("lapio") # lisätään jo luotuun invenaarioon lapio
    response = {"inventaario": inventaario} #luodaan response sanakirja joka muuntuu automaattisesti JSONiksi. Palautus JS koodille.
    return response

@app.route('/tyhjenna_lista')
def tyhjenna():
    inventaario.clear()
    response = {"inventaario": inventaario}
    return response

@app.errorhandler(404)
def page_not_found(error_code):
    response = {
        "message": "Invalid endpoint",
        "status": 404
    }
    json_response = json.dumps(response)
    http_response = Response(response=json_response, status=404, mimetype="application/json")
    return http_response






if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, use_reloader=True)