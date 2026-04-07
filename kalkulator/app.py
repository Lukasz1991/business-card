from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/calculate", methods=["POST"])
def calculate():
    data = request.get_json()
    expression = data.get("expression", "")

    try:
        # Allow only safe characters: digits, operators, spaces, parentheses, dot
        allowed = set("0123456789+-*/.() ")
        if not all(c in allowed for c in expression):
            return jsonify({"error": "Niedozwolone znaki w wyrażeniu"}), 400

        result = eval(expression, {"__builtins__": {}})  # noqa: S307
        return jsonify({"result": result})
    except ZeroDivisionError:
        return jsonify({"error": "Dzielenie przez zero"}), 400
    except Exception:
        return jsonify({"error": "Błędne wyrażenie"}), 400


if __name__ == "__main__":
    app.run(debug=True)
