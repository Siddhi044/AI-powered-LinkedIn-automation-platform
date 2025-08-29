from flask import Flask, request, jsonify
from model.personalizer import personalize_message

app = Flask(__name__)

@app.route('/personalize', methods=['POST'])
def personalize():
    data = request.get_json()
    name = data.get('name')
    job_title = data.get('job_title')
    template = data.get('template')
    message = personalize_message(name, job_title, template)
    return jsonify({'personalized_message': message})

if __name__ == '__main__':
    app.run(port=6000, debug=True)