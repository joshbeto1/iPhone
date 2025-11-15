#!/usr/bin/env python3
"""
Script para migrar datos del Excel de Farmacia SaludTotal a Firebase Firestore
"""

import openpyxl
import json
from datetime import datetime

def read_excel_data(file_path):
    """Lee los datos del archivo Excel y los convierte a formato JSON"""
    
    # Cargar el archivo Excel
    workbook = openpyxl.load_workbook(file_path)
    sheet = workbook.active
    
    # Obtener los encabezados
    headers = []
    for cell in sheet[1]:
        if cell.value and not str(cell.value).startswith('__EMPTY'):
            headers.append(cell.value)
    
    # Leer los datos
    productos = []
    for row in sheet.iter_rows(min_row=2, values_only=True):
        if row[0]:  # Si hay ID
            producto = {
                'id': str(row[0]),
                'nombre': row[1] if row[1] else '',
                'categoria': row[2] if row[2] else '',
                'proveedor': row[3] if row[3] else '',
                'precioUnitario': float(row[4]) if row[4] else 0.0,
                'stock': int(row[5]) if row[5] else 0,
                'fechaIngreso': row[6] if row[6] else '',
                'fechaVencimiento': row[7] if row[7] else '',
                'ubicacion': row[8] if row[8] else ''
            }
            productos.append(producto)
    
    return productos

def save_to_json(productos, output_file):
    """Guarda los productos en un archivo JSON"""
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(productos, f, ensure_ascii=False, indent=2)
    print(f"✓ Datos guardados en {output_file}")
    print(f"✓ Total de productos: {len(productos)}")

def generate_firebase_import_script(productos):
    """Genera un script JavaScript para importar datos a Firebase"""
    
    script = """// Script para importar datos a Firebase Firestore
// Ejecutar con Node.js después de configurar Firebase Admin SDK

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const productos = """ + json.dumps(productos, ensure_ascii=False, indent=2) + """;

async function importData() {
  const batch = db.batch();
  
  productos.forEach((producto) => {
    const docRef = db.collection('productos').doc(producto.id);
    batch.set(docRef, producto);
  });
  
  await batch.commit();
  console.log('✓ Datos importados exitosamente a Firebase');
  console.log(`✓ Total de productos: ${productos.length}`);
}

importData()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error al importar datos:', error);
    process.exit(1);
  });
"""
    
    with open('firebase_import.js', 'w', encoding='utf-8') as f:
        f.write(script)
    
    print(f"✓ Script de importación generado: firebase_import.js")

def main():
    excel_file = 'uploads/Farmacia_SaludTotal(1).xlsx'
    json_file = 'productos_farmacia.json'
    
    print("Iniciando migración de datos...")
    print(f"Leyendo archivo: {excel_file}")
    
    # Leer datos del Excel
    productos = read_excel_data(excel_file)
    
    # Guardar en JSON
    save_to_json(productos, json_file)
    
    # Generar script de importación a Firebase
    generate_firebase_import_script(productos)
    
    # Mostrar estadísticas
    print("\n=== Estadísticas ===")
    categorias = set(p['categoria'] for p in productos)
    proveedores = set(p['proveedor'] for p in productos)
    print(f"Categorías únicas: {len(categorias)}")
    print(f"Proveedores únicos: {len(proveedores)}")
    print(f"Stock total: {sum(p['stock'] for p in productos)}")
    print(f"Valor total inventario: ${sum(p['precioUnitario'] * p['stock'] for p in productos):.2f}")
    
    print("\n✓ Migración completada exitosamente!")
    print("\nPróximos pasos:")
    print("1. Configura tu proyecto Firebase")
    print("2. Descarga tu serviceAccountKey.json desde Firebase Console")
    print("3. Instala firebase-admin: npm install firebase-admin")
    print("4. Ejecuta: node firebase_import.js")

if __name__ == '__main__':
    main()
