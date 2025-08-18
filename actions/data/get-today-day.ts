export async function getTodaySales() {
  try {
    // Simular datos de ventas del día actual
    const mockData = {
      total_sales: Math.floor(Math.random() * 5000000) + 500000, // Entre 500K y 5.5M
      total_orders: Math.floor(Math.random() * 500) + 50, // Entre 50 y 550 órdenes
    };
    
    return mockData;
  } catch (error) {
    console.error('Error fetching today sales:', error);
    return null;
  }
} 