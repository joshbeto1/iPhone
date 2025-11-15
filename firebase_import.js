// Script para importar datos a Firebase Firestore
// Ejecutar con Node.js después de configurar Firebase Admin SDK

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const productos = [
  {
    "id": "1",
    "nombre": "Paracetamol 500mg",
    "categoria": "Analgésico",
    "proveedor": "Genfar",
    "precioUnitario": 18.5,
    "stock": 120,
    "fechaIngreso": "2025-02-14",
    "fechaVencimiento": "2027-06-10",
    "ubicacion": "A1"
  },
  {
    "id": "2",
    "nombre": "Ibuprofeno 400mg",
    "categoria": "Antiinflamatorio",
    "proveedor": "MK",
    "precioUnitario": 22.0,
    "stock": 85,
    "fechaIngreso": "2025-03-02",
    "fechaVencimiento": "2027-01-25",
    "ubicacion": "A2"
  },
  {
    "id": "3",
    "nombre": "Amoxicilina 500mg",
    "categoria": "Antibiótico",
    "proveedor": "Bayer",
    "precioUnitario": 37.5,
    "stock": 65,
    "fechaIngreso": "2025-01-18",
    "fechaVencimiento": "2026-09-05",
    "ubicacion": "B3"
  },
  {
    "id": "4",
    "nombre": "Loratadina 10mg",
    "categoria": "Antialérgico",
    "proveedor": "Genomma Lab",
    "precioUnitario": 25.8,
    "stock": 95,
    "fechaIngreso": "2025-02-27",
    "fechaVencimiento": "2026-08-10",
    "ubicacion": "A4"
  },
  {
    "id": "5",
    "nombre": "Omeprazol 20mg",
    "categoria": "Gastrointestinal",
    "proveedor": "Sandoz",
    "precioUnitario": 28.9,
    "stock": 110,
    "fechaIngreso": "2025-03-21",
    "fechaVencimiento": "2027-03-12",
    "ubicacion": "C1"
  },
  {
    "id": "6",
    "nombre": "Metformina 850mg",
    "categoria": "Antidiabético",
    "proveedor": "Sanofi",
    "precioUnitario": 33.4,
    "stock": 70,
    "fechaIngreso": "2025-04-11",
    "fechaVencimiento": "2027-08-29",
    "ubicacion": "C2"
  },
  {
    "id": "7",
    "nombre": "Losartán 50mg",
    "categoria": "Cardiovascular",
    "proveedor": "Medimart",
    "precioUnitario": 42.1,
    "stock": 80,
    "fechaIngreso": "2025-02-05",
    "fechaVencimiento": "2027-05-22",
    "ubicacion": "C3"
  },
  {
    "id": "8",
    "nombre": "Ácido fólico 5mg",
    "categoria": "Suplemento",
    "proveedor": "Farmanor",
    "precioUnitario": 16.75,
    "stock": 140,
    "fechaIngreso": "2025-01-10",
    "fechaVencimiento": "2026-12-01",
    "ubicacion": "D1"
  },
  {
    "id": "9",
    "nombre": "Diclofenaco gel 1%",
    "categoria": "Antiinflamatorio",
    "proveedor": "MK",
    "precioUnitario": 30.2,
    "stock": 60,
    "fechaIngreso": "2025-03-17",
    "fechaVencimiento": "2027-04-15",
    "ubicacion": "A3"
  },
  {
    "id": "10",
    "nombre": "Naproxeno 500mg",
    "categoria": "Analgésico",
    "proveedor": "Genfar",
    "precioUnitario": 21.9,
    "stock": 75,
    "fechaIngreso": "2025-02-23",
    "fechaVencimiento": "2026-10-02",
    "ubicacion": "A5"
  },
  {
    "id": "11",
    "nombre": "Prednisona 5mg",
    "categoria": "Corticoide",
    "proveedor": "Bayer",
    "precioUnitario": 29.6,
    "stock": 55,
    "fechaIngreso": "2025-03-05",
    "fechaVencimiento": "2026-11-08",
    "ubicacion": "B1"
  },
  {
    "id": "12",
    "nombre": "Lorazepam 1mg",
    "categoria": "Ansiolítico",
    "proveedor": "Pfizer",
    "precioUnitario": 47.3,
    "stock": 40,
    "fechaIngreso": "2025-01-22",
    "fechaVencimiento": "2026-09-18",
    "ubicacion": "D2"
  },
  {
    "id": "13",
    "nombre": "Albendazol 200mg",
    "categoria": "Antiparasitario",
    "proveedor": "Mediplus",
    "precioUnitario": 18.9,
    "stock": 130,
    "fechaIngreso": "2025-04-04",
    "fechaVencimiento": "2027-01-09",
    "ubicacion": "B2"
  },
  {
    "id": "14",
    "nombre": "Salbutamol Inhalador",
    "categoria": "Respiratorio",
    "proveedor": "GlaxoSmithKline",
    "precioUnitario": 65.2,
    "stock": 45,
    "fechaIngreso": "2025-02-10",
    "fechaVencimiento": "2026-12-11",
    "ubicacion": "F1"
  },
  {
    "id": "15",
    "nombre": "Amoxicilina + Ácido Clavulánico",
    "categoria": "Antibiótico",
    "proveedor": "Sandoz",
    "precioUnitario": 58.1,
    "stock": 50,
    "fechaIngreso": "2025-03-29",
    "fechaVencimiento": "2026-09-20",
    "ubicacion": "B4"
  },
  {
    "id": "16",
    "nombre": "Ranitidina 150mg",
    "categoria": "Gastrointestinal",
    "proveedor": "Medimart",
    "precioUnitario": 24.6,
    "stock": 100,
    "fechaIngreso": "2025-04-08",
    "fechaVencimiento": "2027-05-14",
    "ubicacion": "C4"
  },
  {
    "id": "17",
    "nombre": "Vitamina C 1g",
    "categoria": "Suplemento",
    "proveedor": "MK",
    "precioUnitario": 19.3,
    "stock": 150,
    "fechaIngreso": "2025-03-12",
    "fechaVencimiento": "2027-03-18",
    "ubicacion": "D3"
  },
  {
    "id": "18",
    "nombre": "Cetirizina 10mg",
    "categoria": "Antialérgico",
    "proveedor": "Bayer",
    "precioUnitario": 27.4,
    "stock": 90,
    "fechaIngreso": "2025-02-19",
    "fechaVencimiento": "2026-07-30",
    "ubicacion": "A6"
  },
  {
    "id": "19",
    "nombre": "Insulina NPH 10ml",
    "categoria": "Antidiabético",
    "proveedor": "Novo Nordisk",
    "precioUnitario": 112.0,
    "stock": 25,
    "fechaIngreso": "2025-03-26",
    "fechaVencimiento": "2026-05-15",
    "ubicacion": "E1"
  },
  {
    "id": "20",
    "nombre": "Clonazepam 2mg",
    "categoria": "Ansiolítico",
    "proveedor": "Roche",
    "precioUnitario": 51.7,
    "stock": 35,
    "fechaIngreso": "2025-01-30",
    "fechaVencimiento": "2026-09-11",
    "ubicacion": "D4"
  },
  {
    "id": "21",
    "nombre": "Atorvastatina 20mg",
    "categoria": "Cardiovascular",
    "proveedor": "Sanofi",
    "precioUnitario": 49.8,
    "stock": 50,
    "fechaIngreso": "2025-02-15",
    "fechaVencimiento": "2027-02-05",
    "ubicacion": "C5"
  },
  {
    "id": "22",
    "nombre": "Omeprazol suspensión 40mg",
    "categoria": "Gastrointestinal",
    "proveedor": "MK",
    "precioUnitario": 34.9,
    "stock": 60,
    "fechaIngreso": "2025-04-10",
    "fechaVencimiento": "2027-06-19",
    "ubicacion": "C6"
  },
  {
    "id": "23",
    "nombre": "Ácido acetilsalicílico 100mg",
    "categoria": "Cardioprotector",
    "proveedor": "Bayer",
    "precioUnitario": 20.5,
    "stock": 120,
    "fechaIngreso": "2025-01-12",
    "fechaVencimiento": "2027-01-04",
    "ubicacion": "C7"
  },
  {
    "id": "24",
    "nombre": "Suero fisiológico 250ml",
    "categoria": "Solución",
    "proveedor": "Genfar",
    "precioUnitario": 14.8,
    "stock": 160,
    "fechaIngreso": "2025-03-01",
    "fechaVencimiento": "2026-12-09",
    "ubicacion": "E2"
  },
  {
    "id": "25",
    "nombre": "Alcohol etílico 70% 500ml",
    "categoria": "Antiséptico",
    "proveedor": "Medimart",
    "precioUnitario": 11.5,
    "stock": 180,
    "fechaIngreso": "2025-02-01",
    "fechaVencimiento": "2027-03-30",
    "ubicacion": "E3"
  },
  {
    "id": "26",
    "nombre": "Algodón 100g",
    "categoria": "Material médico",
    "proveedor": "MK",
    "precioUnitario": 9.7,
    "stock": 200,
    "fechaIngreso": "2025-01-08",
    "fechaVencimiento": "2028-01-08",
    "ubicacion": "E4"
  },
  {
    "id": "27",
    "nombre": "Guantes de látex M",
    "categoria": "Material médico",
    "proveedor": "Farmanor",
    "precioUnitario": 15.8,
    "stock": 95,
    "fechaIngreso": "2025-03-07",
    "fechaVencimiento": "2027-09-10",
    "ubicacion": "E5"
  },
  {
    "id": "28",
    "nombre": "Jeringa 5ml",
    "categoria": "Material médico",
    "proveedor": "Genfar",
    "precioUnitario": 4.2,
    "stock": 210,
    "fechaIngreso": "2025-02-26",
    "fechaVencimiento": "2028-02-26",
    "ubicacion": "E6"
  },
  {
    "id": "29",
    "nombre": "Termómetro digital",
    "categoria": "Instrumento",
    "proveedor": "Omron",
    "precioUnitario": 89.9,
    "stock": 30,
    "fechaIngreso": "2025-04-01",
    "fechaVencimiento": "2029-04-01",
    "ubicacion": "F2"
  },
  {
    "id": "30",
    "nombre": "Mascarilla quirúrgica (x50)",
    "categoria": "Protección",
    "proveedor": "3M",
    "precioUnitario": 56.0,
    "stock": 75,
    "fechaIngreso": "2025-01-25",
    "fechaVencimiento": "2028-01-25",
    "ubicacion": "F3"
  },
  {
    "id": "31",
    "nombre": "Clorfenamina 4mg",
    "categoria": "Antialérgico",
    "proveedor": "Genomma Lab",
    "precioUnitario": 19.6,
    "stock": 70,
    "fechaIngreso": "2025-03-16",
    "fechaVencimiento": "2026-12-30",
    "ubicacion": "A7"
  },
  {
    "id": "32",
    "nombre": "Sulfato ferroso 200mg",
    "categoria": "Suplemento",
    "proveedor": "MK",
    "precioUnitario": 22.4,
    "stock": 85,
    "fechaIngreso": "2025-02-06",
    "fechaVencimiento": "2026-11-14",
    "ubicacion": "D5"
  },
  {
    "id": "33",
    "nombre": "Melatonina 3mg",
    "categoria": "Natural",
    "proveedor": "Farmanor",
    "precioUnitario": 48.7,
    "stock": 50,
    "fechaIngreso": "2025-03-19",
    "fechaVencimiento": "2027-02-02",
    "ubicacion": "D6"
  },
  {
    "id": "34",
    "nombre": "Dexametasona 4mg",
    "categoria": "Corticoide",
    "proveedor": "Bayer",
    "precioUnitario": 36.5,
    "stock": 60,
    "fechaIngreso": "2025-01-09",
    "fechaVencimiento": "2026-10-09",
    "ubicacion": "B5"
  },
  {
    "id": "35",
    "nombre": "Azitromicina 500mg",
    "categoria": "Antibiótico",
    "proveedor": "Sandoz",
    "precioUnitario": 52.9,
    "stock": 45,
    "fechaIngreso": "2025-04-06",
    "fechaVencimiento": "2026-09-25",
    "ubicacion": "B6"
  },
  {
    "id": "36",
    "nombre": "Carbamazepina 200mg",
    "categoria": "Antiepiléptico",
    "proveedor": "Pfizer",
    "precioUnitario": 39.1,
    "stock": 55,
    "fechaIngreso": "2025-02-18",
    "fechaVencimiento": "2027-01-21",
    "ubicacion": "D7"
  },
  {
    "id": "37",
    "nombre": "Enalapril 10mg",
    "categoria": "Cardiovascular",
    "proveedor": "Sanofi",
    "precioUnitario": 33.8,
    "stock": 70,
    "fechaIngreso": "2025-03-23",
    "fechaVencimiento": "2027-02-28",
    "ubicacion": "C8"
  },
  {
    "id": "38",
    "nombre": "Pantoprazol 40mg",
    "categoria": "Gastrointestinal",
    "proveedor": "MK",
    "precioUnitario": 28.4,
    "stock": 65,
    "fechaIngreso": "2025-04-09",
    "fechaVencimiento": "2027-06-03",
    "ubicacion": "C9"
  },
  {
    "id": "39",
    "nombre": "Acetaminofén jarabe 120mg/5ml",
    "categoria": "Infantil",
    "proveedor": "Genfar",
    "precioUnitario": 17.9,
    "stock": 90,
    "fechaIngreso": "2025-02-04",
    "fechaVencimiento": "2026-09-14",
    "ubicacion": "F4"
  },
  {
    "id": "40",
    "nombre": "Suero oral sobres",
    "categoria": "Rehidratante",
    "proveedor": "Medimart",
    "precioUnitario": 13.8,
    "stock": 150,
    "fechaIngreso": "2025-03-10",
    "fechaVencimiento": "2027-01-12",
    "ubicacion": "E7"
  },
  {
    "id": "41",
    "nombre": "Lidocaína gel 2%",
    "categoria": "Anestésico",
    "proveedor": "Bayer",
    "precioUnitario": 41.2,
    "stock": 40,
    "fechaIngreso": "2025-02-22",
    "fechaVencimiento": "2027-03-15",
    "ubicacion": "B7"
  },
  {
    "id": "42",
    "nombre": "Ketorolaco 10mg",
    "categoria": "Analgésico",
    "proveedor": "Sandoz",
    "precioUnitario": 31.7,
    "stock": 55,
    "fechaIngreso": "2025-03-24",
    "fechaVencimiento": "2027-04-09",
    "ubicacion": "A8"
  },
  {
    "id": "43",
    "nombre": "Leche de magnesia 120ml",
    "categoria": "Laxante",
    "proveedor": "Genomma Lab",
    "precioUnitario": 26.1,
    "stock": 75,
    "fechaIngreso": "2025-02-11",
    "fechaVencimiento": "2026-11-25",
    "ubicacion": "C10"
  },
  {
    "id": "44",
    "nombre": "Suplemento Omega 3",
    "categoria": "Suplemento",
    "proveedor": "MK",
    "precioUnitario": 58.2,
    "stock": 65,
    "fechaIngreso": "2025-04-14",
    "fechaVencimiento": "2027-07-02",
    "ubicacion": "D8"
  },
  {
    "id": "45",
    "nombre": "Betametasona crema 0.1%",
    "categoria": "Dermatológico",
    "proveedor": "Genfar",
    "precioUnitario": 29.9,
    "stock": 80,
    "fechaIngreso": "2025-02-13",
    "fechaVencimiento": "2027-05-19",
    "ubicacion": "B8"
  },
  {
    "id": "46",
    "nombre": "Dolo-Neurobion inyectable",
    "categoria": "Analgésico",
    "proveedor": "Merck",
    "precioUnitario": 72.5,
    "stock": 35,
    "fechaIngreso": "2025-01-16",
    "fechaVencimiento": "2026-12-16",
    "ubicacion": "A9"
  },
  {
    "id": "47",
    "nombre": "Captopril 25mg",
    "categoria": "Cardiovascular",
    "proveedor": "Sanofi",
    "precioUnitario": 27.8,
    "stock": 90,
    "fechaIngreso": "2025-03-04",
    "fechaVencimiento": "2027-02-03",
    "ubicacion": "C11"
  },
  {
    "id": "48",
    "nombre": "Suero glucosado 500ml",
    "categoria": "Solución",
    "proveedor": "Genfar",
    "precioUnitario": 16.4,
    "stock": 130,
    "fechaIngreso": "2025-03-25",
    "fechaVencimiento": "2027-03-25",
    "ubicacion": "E8"
  },
  {
    "id": "49",
    "nombre": "Vitamina D3 1000UI",
    "categoria": "Suplemento",
    "proveedor": "MK",
    "precioUnitario": 31.1,
    "stock": 80,
    "fechaIngreso": "2025-02-08",
    "fechaVencimiento": "2027-06-27",
    "ubicacion": "D9"
  },
  {
    "id": "50",
    "nombre": "Hidróxido de aluminio suspensión",
    "categoria": "Antiácido",
    "proveedor": "Bayer",
    "precioUnitario": 27.9,
    "stock": 60,
    "fechaIngreso": "2025-03-28",
    "fechaVencimiento": "2027-05-08",
    "ubicacion": "C12"
  }
];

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
