from sqlalchemy.orm import Session
from database import engine
from models import User, Note

session = Session(bind=engine)

print("===== USUARIOS =====")
users = session.query(User).all()
if users:
    for user in users:
        print(f"ID: {user.id}, Usuario: {user.username}, Email: {user.email}")
else:
    print("No hay usuarios registrados.")

print("\n===== NOTAS =====")
notes = session.query(Note).all()
if notes:
    for note in notes:
        print(f"ID: {note.id}, Texto: {note.text}, Owner ID: {note.owner_id}")
else:
    print("No hay notas registradas.")

session.close()
