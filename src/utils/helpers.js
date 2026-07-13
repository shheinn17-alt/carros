export const calculateTotals = (movements) =>
  movements.reduce(
    (acc, movement) => {
      const value = Number(movement.value) || 0;
      if (movement.type === 'income') {
        acc.income += value;
      } else {
        acc.expense += value;
      }
      return acc;
    },
    { income: 0, expense: 0 }
  );

export const getVehicleWithMostProfit = (vehicles) => {
  if (vehicles.length === 0) return null;
  const sorted = [...vehicles].sort((a, b) => {
    const profitA = calculateTotals(a.movements || []).income - calculateTotals(a.movements || []).expense;
    const profitB = calculateTotals(b.movements || []).income - calculateTotals(b.movements || []).expense;
    return profitB - profitA;
  });
  const best = sorted[0];
  const { brand, model } = best;
  return { vehicle: best, label: `${brand} ${model}` };
};

export const calculateDashboard = (vehicles, reminders) => {
  const totalVehicles = vehicles.length;
  const totalIncome = vehicles.reduce((sum, vehicle) => sum + calculateTotals(vehicle.movements || []).income, 0);
  const totalExpense = vehicles.reduce((sum, vehicle) => sum + calculateTotals(vehicle.movements || []).expense, 0);
  const totalProfit = totalIncome - totalExpense;
  const pendingReminders = reminders.filter((reminder) => !reminder.completed).length;
  const vehicleWithMostProfit = getVehicleWithMostProfit(vehicles);
  return {
    totalVehicles,
    totalIncome,
    totalExpense,
    totalProfit,
    pendingReminders,
    vehicleWithMostProfit
  };
};
