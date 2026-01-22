from flask import Flask, jsonify, request
from flask_cors import CORS
from lxml import etree

app = Flask(__name__)
CORS(app)  # Permet React de communiquer avec Flask

# Variable simple pour stocker qui est connecté
current_user = None

# Ajoute cette route dans app.py
@app.route('/api/courses/public', methods=['GET'])
def get_courses_public():
    
    tree = etree.parse('data/courses.xml')
    courses = []
    
    for course in tree.xpath('//course'):
        courses.append({

            'id': course.get('id'),
            'title': course.find('title').text,
            'category': course.find('category').text,
            'duration': course.find('duration').text,
            'description': course.find('description').text
           
        })
    
    return jsonify(courses)


# ========== ROUTE 1: LOGIN ==========
@app.route('/api/login', methods=['POST'])
def login():
    global current_user
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    # Charger le fichier XML des étudiants
    tree = etree.parse('data/students.xml')
    
    # XPath pour trouver l'étudiant
    student = tree.xpath(f"//student[email='{email}' and password='{password}']")
    
    if student:
        s = student[0]
        current_user = {
            'id': s.get('id'),
            'name': s.find('name').text,
            'email': s.find('email').text,
            'level': s.find('level').text,
            'bio': s.find('bio').text
        }
        return jsonify({'success': True, 'user': current_user})
    else:
        return jsonify({'success': False, 'message': 'Email ou mot de passe incorrect'}), 401


# ========== ROUTE 2: LOGOUT ==========
@app.route('/api/logout', methods=['POST'])
def logout():
    global current_user
    current_user = None
    return jsonify({'success': True})


# ========== ROUTE 3: LISTE DES COURS ==========
@app.route('/api/courses', methods=['GET'])
def get_courses():
    if not current_user:
        return jsonify({'error': 'Non connecté'}), 401
    
    tree = etree.parse('data/courses.xml')
    courses = []
    
    for course in tree.xpath('//course'):
        courses.append({
            'id': course.get('id'),
            'title': course.find('title').text,
            'category': course.find('category').text,
            'author': course.find('author').text,
            'description': course.find('description').text,
            'duration': course.find('duration').text
        })
    
    return jsonify(courses)


# ========== ROUTE 4: DÉTAILS D'UN COURS ==========
@app.route('/api/course/<course_id>', methods=['GET'])
def get_course(course_id):
    if not current_user:
        return jsonify({'error': 'Non connecté'}), 401
    
    tree = etree.parse('data/courses.xml')
    course = tree.xpath(f"//course[@id='{course_id}']")
    
    if course:
        c = course[0]
        return jsonify({
            'id': c.get('id'),
            'title': c.find('title').text,
            'category': c.find('category').text,
            'author': c.find('author').text,
            'description': c.find('description').text,
            'duration': c.find('duration').text,
            'content': c.find('content').text
        })
    else:
        return jsonify({'error': 'Cours non trouvé'}), 404


# ========== ROUTE 5: RECHERCHE DE COURS ==========
@app.route('/api/search', methods=['GET'])
def search_courses():
    if not current_user:
        return jsonify({'error': 'Non connecté'}), 401
    
    keyword = request.args.get('keyword', '')
    tree = etree.parse('data/courses.xml')
    
    # XPath pour chercher dans title, category ou description
    courses = tree.xpath(f"//course[contains(translate(title, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '{keyword.lower()}') or contains(translate(category, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '{keyword.lower()}')]")
    
    results = []
    for c in courses:
        results.append({
            'id': c.get('id'),
            'title': c.find('title').text,
            'category': c.find('category').text,
            'author': c.find('author').text,
            'description': c.find('description').text
        })
    
    return jsonify(results)


# ========== ROUTE 6: PROFIL ÉTUDIANT ==========
@app.route('/api/profile', methods=['GET'])
def get_profile():
    if not current_user:
        return jsonify({'error': 'Non connecté'}), 401
    
    return jsonify(current_user)


# ========== ROUTE 7: TRANSFORMATION XSLT ==========
@app.route('/api/course-html/<course_id>', methods=['GET'])
def get_course_html(course_id):
    if not current_user:
        return jsonify({'error': 'Non connecté'}), 401
    
    # Charger XML et XSLT
    xml_tree = etree.parse('data/courses.xml')
    xslt_tree = etree.parse('templates/course.xslt')
    
    # Extraire le cours spécifique
    course = xml_tree.xpath(f"//course[@id='{course_id}']")[0]
    
    # Créer un nouveau document XML avec juste ce cours
    root = etree.Element('course')
    for child in course:
        root.append(child)
    
    # Transformer avec XSLT
    transform = etree.XSLT(xslt_tree)
    html = transform(root)
    
    return str(html)


if __name__ == '__main__':
    app.run(debug=True, port=5000)