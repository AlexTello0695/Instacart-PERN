// Traductor: valor de la BD (inglés) → texto que ve el usuario (español)
export const statusLabels: Record<string, string> = {
    Placed: "Realizado",
    Confirmed: "Confirmado",
    Assigned: "Asignado",
    Packed: "Empacado",
    "Out for Delivery": "En ruta",
    Delivered: "Entregado",
    Cancelled: "Cancelado",
};

// Traductor: valor de la BD (inglés) → color del badge (clases de Tailwind)
export const statusColors: Record<string, string> = {
    Placed: "bg-blue-100 text-blue-700",
    Confirmed: "bg-indigo-100 text-indigo-700",
    Assigned: "bg-teal-100 text-teal-700",
    Packed: "bg-purple-100 text-purple-700",
    "Out for Delivery": "bg-app-orange/10 text-app-orange",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
};

// Flujo del pedido en el orden en que ocurre
export const statusFlow = [
    "Placed",
    "Confirmed",
    "Assigned",
    "Packed",
    "Out for Delivery",
    "Delivered",
];