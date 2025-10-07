from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///notas.db")

with engine.connect() as conn:
    conn.execute(text("ALTER TABLE notes ADD COLUMN attachment TEXT"))
    conn.commit()

print("Columna 'attachment' agregada con éxito.")
