export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "platos-amazonicos",
    nombre: "Platos Amazónicos",
    items: [
      {
        nombre: "Chaufa Amazónico",
        descripcion: "Chaufa amazónico con cecina y chorizo.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho con Cecina",
        descripcion: "Tacacho acompañado con cecina. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho con Chorizo",
        descripcion: "Tacacho acompañado con chorizo.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho Mixto",
        descripcion: "Tacacho mixto con cecina y chorizo.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Patacones a lo Puerto Marino",
        descripcion: "Patacones acompañados con pollo frito o bistek.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho con Pollo Frito",
        descripcion: "Tacacho acompañado con pollo frito.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho con Lomo Saltado",
        descripcion: "Tacacho acompañado con lomo saltado.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tacacho a lo Puerto Marino",
        descripcion: "Tacacho especial al estilo de la casa.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "marinos-fritos",
    nombre: "Marinos Fritos",
    items: [
      {
        nombre: "Chicharrón de Pescado",
        descripcion: "Chicharrón de pescado acompañado de yuca frita, plátano frito y ensalada.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Doncella",
        descripcion: "Chicharrón preparado con doncella.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chicharrón Mixto",
        descripcion: "Fritura marina mixta.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Pota",
        descripcion: "Chicharrón preparado con pota.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Jalea de Pescado",
        descripcion: "Jalea marina preparada con pescado frito.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Jalea Real de Mariscos",
        descripcion: "Jalea especial preparada con mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Trucha a lo Puerto Marino",
        descripcion: "Trucha preparada al estilo especial de Puerto Marino.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "combos-marinos",
    nombre: "Combos Marinos",
    items: [
      {
        nombre: "Ceviche de Pescado + Chicharrón",
        descripcion: "Combo marino con ceviche de pescado y chicharrón.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto + Chicharrón Mixto",
        descripcion: "Combo con ceviche mixto y chicharrón mixto.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche de Doncella + Chicharrón",
        descripcion: "Combo con ceviche de doncella y chicharrón.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto + Arroz con Mariscos",
        descripcion: "Combo con ceviche mixto y arroz con mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto + Chaufa de Mariscos",
        descripcion: "Combo con ceviche mixto y chaufa de mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche de Pescado + Chaufa de Mariscos",
        descripcion: "Combo con ceviche de pescado y chaufa de mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chicharrón + Chaufa de Mariscos",
        descripcion: "Combo con chicharrón y chaufa de mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Arroz con Mariscos + Chicharrón",
        descripcion: "Combo con arroz con mariscos y chicharrón.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "trio-marino",
    nombre: "Trío Marino",
    items: [
      {
        nombre: "Ceviche Mixto + Chicharrón + Chaufa de Mariscos",
        descripcion: "Trío marino con ceviche mixto, chicharrón y chaufa de mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche + Jalea + Chaufa de Mariscos",
        descripcion: "Trío marino con ceviche, jalea y chaufa de mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto + Arroz con Mariscos + Chicharrón",
        descripcion: "Trío marino con ceviche mixto, arroz con mariscos y chicharrón.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "ronda-marina",
    nombre: "Ronda Marina",
    items: [
      {
        nombre: "Ronda Marina",
        descripcion: "Ceviche, arroz con mariscos o chaufa de mariscos, chicharrón y jalea. Incluye media jarra de refresco.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "ronda-familiar",
    nombre: "Ronda Familiar",
    items: [
      {
        nombre: "Ronda Familiar",
        descripcion: "Ceviche, arroz con mariscos, chicharrón, chaufa de mariscos y jalea. Incluye una jarra de refresco.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "extras",
    nombre: "Extras",
    items: [
      {
        nombre: "Chaufa de Pollo",
        descripcion: "Plato extra sujeto a disponibilidad. Consultar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Lomo Saltado",
        descripcion: "Plato extra sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chuleta Frita",
        descripcion: "Plato extra sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Pollo",
        descripcion: "Plato extra sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Trucha Frita Entera y Mitad",
        descripcion: "Trucha frita disponible entera o en mitad. Sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tortilla de Verdura",
        descripcion: "Tortilla de verdura sujeta a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Pollo Frito",
        descripcion: "Pollo frito con vaso de refresco.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Saltado de Pollo",
        descripcion: "Plato extra sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Boquichito Frito",
        descripcion: "Boquichito frito sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Tallarín Saltado",
        descripcion: "Tallarín saltado sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Pacotana Frita",
        descripcion: "Pacotana frita sujeta a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Pollo a la Plancha",
        descripcion: "Pollo a la plancha sujeto a disponibilidad.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "porciones",
    nombre: "Porciones",
    items: [
      {
        nombre: "Porciones de Tacacho",
        descripcion: "Porción adicional de tacacho.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porciones de Chifle",
        descripcion: "Porción adicional de chifle.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Maduro Frito",
        descripcion: "Porción de plátano maduro frito.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Yuca Frita",
        descripcion: "Porción de yuca frita.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Plátano Frito",
        descripcion: "Porción de plátano frito.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porción de Arroz",
        descripcion: "Porción adicional de arroz.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porción de Chicharrón",
        descripcion: "Porción adicional de chicharrón.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porción de Chicharrón Mixto",
        descripcion: "Porción adicional de chicharrón mixto.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porción de Chicharrón de Doncella",
        descripcion: "Porción adicional de chicharrón de doncella.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Porción de Papas Fritas con Huevo Frito",
        descripcion: "Porción de papas fritas acompañadas con huevo frito.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "refrescos",
    nombre: "Refrescos",
    items: [
      {
        nombre: "Chicha Morada",
        descripcion: "Refresco tradicional de maíz morado.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Maracuyá",
        descripcion: "Refresco natural de maracuyá.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Camu Camu",
        descripcion: "Refresco natural de camu camu.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Cebada",
        descripcion: "Refresco de cebada.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    items: [
      {
        nombre: "Inca y Coca 296 ml",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación de 296 ml.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Inca y Coca 600 ml",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación de 600 ml.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Inca y Coca Gordita",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación gordita.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Inca y Coca 1L",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación de 1 litro.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Inca y Coca 1 1/2 L",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación de 1 litro y medio.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Inca y Coca 3L",
        descripcion: "Gaseosa Inca Kola o Coca-Cola en presentación de 3 litros.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Cindy",
        descripcion: "Bebida Cindy.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Esporade",
        descripcion: "Bebida hidratante Esporade.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "San Luis",
        descripcion: "Agua San Luis.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Power",
        descripcion: "Bebida Power.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Bio",
        descripcion: "Bebida Bio.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Agua San Carlos",
        descripcion: "Agua San Carlos.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "aperitivo-marino",
    nombre: "Aperitivo Marino",
    items: [
      {
        nombre: "Leche de Tigre",
        descripcion: "Aperitivo marino a base de jugo de ceviche, pescado, limón y ají.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chilcano",
        descripcion: "Caldo marino tradicional.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Leche de Tigre Mixto",
        descripcion: "Leche de tigre con mixtura marina.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Leche de Tigre + Chicharrón",
        descripcion: "Leche de tigre acompañada con chicharrón.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Leche Mixto + Chicharrón",
        descripcion: "Leche mixta acompañada con chicharrón.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "platos-frios",
    nombre: "Platos Fríos",
    items: [
      {
        nombre: "Ceviche a lo Puerto Marino",
        descripcion: "Ceviche especial preparado al estilo de la casa.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche de Pescado",
        descripcion: "Ceviche tradicional preparado con pescado.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche de Doncella",
        descripcion: "Ceviche preparado con doncella.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto",
        descripcion: "Ceviche mixto con camarón, mixtura, langostino, cangrejo, pota, pescado y tentáculo.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "platos-hot",
    nombre: "Platos Hot",
    items: [
      {
        nombre: "Arroz con Mariscos",
        descripcion: "Arroz caliente preparado con mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chaufa de Mariscos",
        descripcion: "Chaufa preparado con mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chaufa de Pescado",
        descripcion: "Chaufa preparado con pescado.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Chaufa Mixto",
        descripcion: "Chaufa mixto con pescado y mariscos.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Parihuela Mixto",
        descripcion: "Parihuela mixta con pescado, pota, cangrejo, mistura y pulpo.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Sudado de Pescado",
        descripcion: "Sudado caliente preparado con pescado.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "cervezas",
    nombre: "Cervezas",
    items: [
      {
        nombre: "Corona",
        descripcion: "Cerveza Corona. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Dorcher",
        descripcion: "Cerveza Dorcher. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Cristal",
        descripcion: "Cerveza Cristal. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "San Juan",
        descripcion: "Cerveza San Juan. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Cusqueña",
        descripcion: "Cerveza Cusqueña. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Mike's",
        descripcion: "Bebida Mike's. Preguntar disponibilidad.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  },
  {
    id: "frozen",
    nombre: "Frozen",
    items: [
      {
        nombre: "Limonada Frozen",
        descripcion: "Bebida frozen de limonada.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Frozen de Fresa",
        descripcion: "Bebida frozen de fresa.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Frozen de Mango",
        descripcion: "Bebida frozen de mango.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Frozen de Piña",
        descripcion: "Bebida frozen de piña.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Frozen de Quito Quito",
        descripcion: "Bebida frozen de quito quito.",
        precio: "S/. --",
        imagen: ""
      },
      {
        nombre: "Frozen de Granada",
        descripcion: "Bebida frozen de granada.",
        precio: "S/. --",
        imagen: ""
      }
    ]
  }
];
