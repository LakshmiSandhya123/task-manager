from flask import Flask, render_template, request, jsonify
import sqlite3
import os

app = Flask(
    __name__,
    template_folder="../front_end/templates",
    static_folder="../front_end/static"
)

# DB connection
def get_db():
    return sqlite3.connect("tasks.db")

# Create table
def create_table():
    conn = get_db()
    conn.execute("""
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT,
        completed INTEGER
    )
    """)
    conn.close()

create_table()

# Home
@app.route('/')
def home():
    return render_template("index_.html")

# GET tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    conn = get_db()
    tasks = conn.execute("SELECT * FROM tasks").fetchall()
    conn.close()

    result = []
    for t in tasks:
        result.append({
            "id": t[0],
            "text": t[1],
            "completed": bool(t[2])
        })
    return jsonify(result)

# ADD task
@app.route('/tasks', methods=['POST'])
def add_task():
    data = request.json
    conn = get_db()
    conn.execute("INSERT INTO tasks (text, completed) VALUES (?, ?)",
                 (data['text'], int(data['completed'])))
    conn.commit()
    conn.close()
    return jsonify({"message": "added"})

# UPDATE task
@app.route('/tasks/<int:id>', methods=['PUT'])
def update_task(id):
    data = request.json
    conn = get_db()
    conn.execute("UPDATE tasks SET text=?, completed=? WHERE id=?",
                 (data['text'], int(data['completed']), id))
    conn.commit()
    conn.close()
    return jsonify({"message": "updated"})

# DELETE task
@app.route('/tasks/<int:id>', methods=['DELETE'])
def delete_task(id):
    conn = get_db()
    conn.execute("DELETE FROM tasks WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "deleted"})

if __name__ == "__main__":
    app.run(debug=True)